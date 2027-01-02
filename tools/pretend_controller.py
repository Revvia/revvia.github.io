#!/usr/bin/env python3
"""Plays a Votol controller on a desk, to try reading and writing without a vehicle.

usage: tools/pretend_controller.py [--port /dev/ttyACM0] [--channel C]

Needs a CANable 2 with its serial (slcan) firmware or Revvia CAN Bridge, on Linux or macOS.
Connect its H and L with those of the other adapter, the one to try, and nothing else.
NEVER USE THIS ON A VEHICLE. It listens first, and stops when anything is there. End it with
Ctrl+C.

It has the settings of a Sondors Metacycle that were recorded on 2026-12-31. It keeps
what is written, checks the checksum like the real one, and shows every request. Like
version 94, it uses the CAN channel that port PD15 selects, from the next restart. It also takes
firmware, and only checks it. Nothing is installed.
"""

import argparse
import contextlib
import glob
import os
import re
import select
import struct
import sys
import termios
import time
import tty

# On channel A. Each channel after it has 2 less. The answer has the ID below it.
REQUEST = 0x3FF
CHANNELS = "ABCDEFGH"
REQUESTS = {REQUEST - 2 * i: name for i, name in enumerate(CHANNELS)}
# The function of port PD15. In its lower 7 bits, 7f is channel A, and 78 is H.
PORT = 99
CHANNEL_A = 0x7F
MARK = bytes.fromhex("55aaaa")
SETTINGS = bytes.fromhex(
    "00025c033a020a7800e826260200000000fa00506464b80be02e7017042508781e0a7800"
    "8cafb469005424d4240a701023000004cc0ce803b004515a142c01881328000a00c000c0"
    "80c80bc025c011c300c000580000c00fc08ac009c210c107c200c092cb003ac70fdf52ff"
    "000000005100d205000000"
)
# What the controller ignores when it is written
IGNORED = [0, 13, 14, 15, 16, 49, 50, 84, 101, *range(112, 119)]
# After this long without the next frame, it forgets what was begun.
UNFINISHED = 0.5
# After a restart for new firmware, and how long the boot program waits for each frame
BOOTING = 1.33
PATIENCE = 0.74
# The firmware is this long, with its CRC-32 at the end. A whole number of blocks is sent.
PROGRAM = 57340
# What the boot program understands and answers
SMALL_BLOCK, BIG_BLOCK, END, TAKEN, WRONG_BLOCK, CANCEL = 0x01, 0x02, 0x04, 0x06, 0x15, 0x18
ASK, DONE, FAILED = 0x43, 0x44, 0x45
# Without any frame after a restart. Until it drives again, it takes about 4 seconds.
RESTARTING = 1.8


def crc16(data):
    """CRC-16/XMODEM"""
    crc = 0

    for byte in data:
        crc ^= byte << 8

        for _ in range(8):
            crc = (crc << 1) ^ 0x1021 if crc & 0x8000 else crc << 1
            crc &= 0xFFFF

    return crc


def crc32(data):
    """As the hardware of the STM32 calculates it, word by word. 0 with a right one at the end"""
    crc = 0xFFFFFFFF

    for (word,) in struct.iter_unpack("<I", data):
        crc ^= word

        for _ in range(32):
            crc = (crc << 1) ^ 0x04C11DB7 if crc & 0x80000000 else crc << 1
            crc &= 0xFFFFFFFF

    return crc


def frames_of(message):
    return [message[i : i + 8] for i in range(0, len(message), 8)]


class BootProgram:
    """Takes a firmware file like the boot program of a controller with CAN bus.

    This follows what was read in the program of a very similar controller, and a recorded
    update. It leaves out 41 and 61, which cancel an update, and begins at 06 55 already. Never
    make it accept something because Revvia sends it.
    """

    def __init__(self, say, now):
        self.say = say
        self.answers = []
        self.is_done = False
        # Each "yield" waits for the next frame, or for None when it takes too long.
        self.steps = self.run()
        next(self.steps)
        self.wait_until = now + PATIENCE

    def go_on(self, frame, now):
        """Goes on with a frame, or without one. Returns the answers."""
        if frame is None and now < self.wait_until:
            return []

        self.wait_until = now + PATIENCE

        try:
            self.steps.send(frame)
        except StopIteration:
            self.is_done = True

        answers, self.answers = self.answers, []

        return answers

    def answer(self, code):
        # The rest is what was in its memory.
        self.answers.append(bytes([code]) + bytes.fromhex("0000002b040008"))

    def run(self):
        while True:
            file = yield from self.receive()

            if file and not crc32(file[:PROGRAM]):
                self.say(f"FIRMWARE: the whole file is right, {crc32(file[: PROGRAM - 4]):08x}")
                self.answer(DONE)
                return

            self.say("  firmware: no right file, so it waits for one again")
            self.answer(FAILED)

    def item(self):
        """Returns what came, and for a block its number and its data. None is a mistake."""
        first = yield

        if not first or first[0] not in (SMALL_BLOCK, BIG_BLOCK, END, CANCEL):
            return None, 0, b""

        if first[0] == END:
            return END, 0, b""

        if first[0] == CANCEL:
            second = yield
            return CANCEL if second and second[0] == CANCEL else None, 0, b""

        size = 128 if first[0] == SMALL_BLOCK else 1024
        block = first

        while len(block) < size + 5:
            frame = yield

            if frame is None:
                return None, 0, b""

            block += frame

        data = block[3 : size + 3]
        is_right = block[1] ^ block[2] == 0xFF and crc16(data) == int.from_bytes(
            block[size + 3 : size + 5], "little"
        )

        return first[0] if is_right else None, block[1], data

    def receive(self):
        """Returns the file, or nothing when it was given up."""
        file = None
        size = expected = mistakes = 0

        while True:
            kind, number, data = yield from self.item()

            if kind is None:
                mistakes += file is not None

                if mistakes > 5:
                    self.say("  firmware: too many mistakes")
                    self.answer(CANCEL)
                    self.answer(CANCEL)
                    return b""

                if mistakes:
                    self.say("  firmware: a mistake, or nothing came")

                self.answer(ASK)
                continue

            mistakes = 0

            if kind == CANCEL:
                self.say("  firmware: cancelled")
                self.answer(TAKEN)
                return b""

            if kind == END:
                self.answer(TAKEN)
                expected = 0
                continue

            if number != expected & 0xFF:
                self.say(f"  firmware: block {number} instead of {expected}")
                self.answer(WRONG_BLOCK)
                continue

            if expected == 0 and not data[0]:
                self.answer(TAKEN)
                return file

            if expected == 0:
                size = int.from_bytes(data[1:5], "little")

                if not 0x800 <= size <= 0xE000:
                    self.say(f"  firmware: wrong size {size}")
                    self.answer(CANCEL)
                    self.answer(CANCEL)
                    return b""

                self.say("!!! A real controller erases its firmware now")
                file = b""
            elif len(file) < size:
                file += data

            self.answer(TAKEN)
            expected += 1


def with_channel(settings, channel):
    function = CHANNEL_A - CHANNELS.index(channel)

    return settings[:PORT] + bytes([settings[PORT] & 0x80 | function]) + settings[PORT + 1 :]


class Controller:
    """Understands the frames that are sent to a controller, and answers them."""

    def __init__(self, say=print, settings=SETTINGS):
        self.say = say
        self.stored = settings
        # What reading gives, until the next restart
        self.shown = settings
        self.select_channel()
        self.block = None
        # The first frame of a request for live values, until the second one comes
        self.live_start = None
        self.last = 0.0
        self.off_until = 0.0
        self.boot = None

    def tick(self, now):
        """Returns what it sends by itself. Call this again and again."""
        if not self.boot or now < self.off_until:
            return []

        return self.update(None, now)

    def update(self, frame, now):
        answers = self.boot.go_on(frame, now)

        if self.boot.is_done:
            self.boot = None
            self.shown = self.stored
            self.off_until = now + RESTARTING

        return answers

    def select_channel(self):
        below = CHANNEL_A - (self.stored[PORT] & 0x7F)
        self.request = REQUEST - 2 * (below if below < len(CHANNELS) else 0)

    def hear(self, data, now):
        """Returns the answers to a frame with the ID for requests."""
        if now < self.off_until:
            return []

        if self.boot:
            return self.update(data, now)

        if self.block is not None and now - self.last > UNFINISHED:
            self.say("  a write was not finished, so nothing is stored")
            self.mix(self.block[4:123])
            self.block = None

        is_late = now - self.last > UNFINISHED
        self.last = now

        if self.block is not None:
            return self.take_block(data)

        if self.live_start is not None:
            start, self.live_start = self.live_start, None

            if not is_late:
                return self.live(start, data)

            self.say("  a request for live values was not finished")

        if data[1:4] != MARK:
            self.say(f"  unknown: {data.hex()}")
        elif data[0] == 0x0A:
            self.say("read settings")
            crc = crc16(self.shown).to_bytes(2, "little")
            head = bytes.fromhex("0755aaaa00000000375a0000")
            return frames_of(head + self.shown + crc + bytes(3))
        elif data[0] == 0x09:
            self.live_start = data
        elif data[0] == 0x07:
            self.block = b""
        elif data[0] == 0x02:
            self.say("restart")
            self.shown = self.stored
            self.select_channel()
            self.say(f"  it starts on channel {REQUESTS[self.request]}")
            self.off_until = now + RESTARTING
            return [bytes.fromhex("0255333200000900")]
        elif data[0] == 0x06:
            self.say("!!! FIRMWARE UPDATE: it waits for a file, until it has a right one")
            self.off_until = now + BOOTING
            self.boot = BootProgram(self.say, self.off_until)
            return [bytes.fromhex("0655333200000900")]
        else:
            self.say(f"!!! DANGEROUS on a real controller: {data.hex()}")

        return []

    def live(self, start, data):
        checksum = 0xDC

        for byte in start[4:] + data[:7]:
            checksum ^= byte

        if checksum != data[7]:
            self.say(f"!!! WRONG CHECKSUM of a request for live values: {data.hex()}")

        if data[2] == 0x55:
            self.say(f"!!! STORES THE CALIBRATION: {data.hex()}")

        if start[5] == 0x55:
            throttle = int.from_bytes(start[6:8], "big")
            self.say(f"REMOTE CONTROL: throttle {throttle}, bits {data[0]:02x}")
        elif start[4:] != bytes.fromhex("00aa0000"):
            self.say(f"!!! UNKNOWN request for live values: {start.hex()}")

        voltage = int.from_bytes(data[3:5], "big")
        current = int.from_bytes(data[5:7], "big")
        self.say(f"live values, kind {data[0]:02x}, calibration {voltage} {current}")
        # A write never changes it, also when reading gives a mix.
        right = int.from_bytes(self.stored[114:116], "little")

        if voltage != right:
            self.say(f"!!! WRONG CALIBRATION, the right one is {right}")

        # The real one also measures with the calibration in the request.
        measured = round(757 * voltage / right)

        return frames_of(
            bytes.fromhex("0955aaaa000000")
            + measured.to_bytes(2, "big")
            + bytes.fromhex("000000000000000000333200000900")
        )

    def mix(self, received):
        """Reading gives what arrived of a failed write, until the next restart."""
        self.shown = received + self.shown[len(received) :]

    def take_block(self, data):
        if not self.block and data[:2] != b"\x37\x5a":
            self.block = None
            self.say("  refused: the settings don't begin right")
            return [b"\xaa" + bytes(7)]

        self.block += data

        if len(self.block) < 128:
            return []

        block, self.block = self.block, None
        settings = block[4:123]

        if crc16(settings) != int.from_bytes(block[123:125], "little"):
            self.say("  refused: wrong checksum")
            self.mix(settings)
            return [b"\xaa" + bytes(7)]

        self.shown = settings
        old = self.stored
        self.stored = bytes(
            old[i] if i in IGNORED else value for i, value in enumerate(settings)
        )
        changes = [
            f"byte {i} from {old[i]:02x} to {value:02x}"
            for i, value in enumerate(self.stored)
            if value != old[i]
        ]
        self.say("WRITE: " + (", ".join(changes) or "the same settings"))

        return [bytes.fromhex("5500333200000900")]


# Frames also have such digits, but not at the beginning.
# Of the CANable 2, or of Revvia CAN Bridge
VERSION = re.compile(rb"(^|[\r\x07])([0-9a-f]{7}[^\r]*|V[0-9]{4})\r")


class Canable:
    def __init__(self, port):
        # Nothing here may wait forever, because the adapter sometimes hangs.
        self.file = os.open(port, os.O_RDWR | os.O_NOCTTY | os.O_NONBLOCK)
        termios.tcflush(self.file, termios.TCIOFLUSH)
        tty.setraw(self.file, termios.TCSANOW)
        self.text = b""

    def write(self, text):
        data = text.encode()

        while data:
            if not select.select([], [self.file], [], 1)[1]:
                raise TimeoutError

            data = data[os.write(self.file, data) :]

    def open(self, bitrate="S5"):
        # The first line ends whatever another program left there. What comes before the
        # version is from before, too.
        self.write("?" * 160 + "\rC\rV\r")
        text = b""

        while not VERSION.search(text):
            if not select.select([self.file], [], [], 1)[0]:
                raise TimeoutError

            text += os.read(self.file, 4096)

        self.write(f"{bitrate}\rA1\rO\r")

    def close(self):
        self.write("C\r")

    def send(self, frame_id, data):
        self.write(f"t{frame_id:03x}{len(data)}{data.hex()}\r")

    def lines(self, seconds):
        """Returns what arrived, without waiting for more. Errors of commands are left out."""
        if not select.select([self.file], [], [], seconds)[0]:
            return []

        *lines, self.text = (
            (self.text + os.read(self.file, 4096)).replace(b"\x07", b"").split(b"\r")
        )

        return lines

    def read(self, seconds):
        """Returns the frames, as ID and data. 29-bit IDs are None."""
        return [frame for frame in map(parse, self.lines(seconds)) if frame]


def parse(line):
    """Returns None for what is no frame, or a damaged one."""
    if line.startswith((b"T", b"r", b"R")):
        return None, b""

    match = re.fullmatch(rb"t([0-9a-fA-F]{3})([0-8])((?:[0-9a-fA-F]{2})*)", line)

    if not match or len(match[3]) != 2 * int(match[2]):
        return None

    return int(match[1], 16), bytes.fromhex(match[3].decode())


def find_port():
    ports = [
        *glob.glob("/dev/serial/by-id/*CANable*"),
        *glob.glob("/dev/serial/by-id/*Revvia_CAN_Bridge*"),
        *glob.glob("/dev/tty.usbmodem*"),
    ]

    if len(ports) != 1:
        sys.exit(f"Found {len(ports)} possible adapters. Name one with --port.")

    return ports[0]


def expect_empty_bus(canable):
    listen_until = time.monotonic() + 2

    while time.monotonic() < listen_until:
        heard = canable.read(0.1)

        if heard:
            sys.exit(
                f"Something is on this bus already: {heard[0]}. This is only for a desk with "
                "nothing else on it, so it stops here."
            )


class Player:
    """Connects the controller with the bus. Call step() again and again."""

    def __init__(self, canable, controller):
        self.canable = canable
        self.controller = controller
        self.asked_at = None
        self.next_at = 0.0
        self.alone = 0

    def step(self, seconds):
        for frame_id, data in self.canable.read(seconds):
            now = time.monotonic()

            if frame_id not in REQUESTS or len(data) != 8:
                self.controller.say(f"!!! NOT FOR A CONTROLLER: {frame_id} {data.hex()}")
                continue

            self.asked_at = now
            self.alone = 0

            if frame_id != self.controller.request:
                self.controller.say(f"channel {REQUESTS[frame_id]}: {data.hex()}, not for this one")
                continue

            # A restart can change the channel, but not where it is answered.
            for answer in self.controller.hear(data, now):
                self.canable.send(frame_id - 1, answer)

        now = time.monotonic()

        for answer in self.controller.tick(now):
            self.canable.send(ANSWER, answer)

        # Then it sends nothing else.
        if self.controller.boot:
            return

        is_asked = self.asked_at is not None and now - self.asked_at < 10

        # While the adapter only listens, nobody confirms frames. Then the first one is
        # repeated all the time, and the others only wait.
        if now >= self.next_at and now >= self.controller.off_until:
            if self.alone == 20:
                # Also throws away the frames that nobody confirmed
                self.canable.open()
                self.alone = 0

            self.alone += 0 if is_asked else 1
            self.next_at = now + (0.05 if is_asked else 0.2)
            self.canable.send(0x100, bytes(8))


def play(canable, controller):
    expect_empty_bus(canable)
    print("Nothing else is here. Playing a controller. End with Ctrl+C.")
    player = Player(canable, controller)

    while True:
        player.step(0.01)


def main():
    parser = argparse.ArgumentParser(description="Plays a Votol controller on a desk")
    parser.add_argument("--port")
    parser.add_argument("--channel", choices=CHANNELS, help="instead of A")
    options = parser.parse_args()
    settings = with_channel(SETTINGS, options.channel) if options.channel else SETTINGS
    canable = Canable(options.port or find_port())

    try:
        canable.open()
        play(canable, Controller(lambda text: print(text, flush=True), settings))
    except KeyboardInterrupt:
        pass
    except OSError:
        sys.exit("The adapter is gone or hangs. Unplug it from the computer, and plug it in again.")
    finally:
        with contextlib.suppress(OSError):
            canable.close()


if __name__ == "__main__":
    main()
