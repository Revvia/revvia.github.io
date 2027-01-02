import re
import unittest
from pathlib import Path

import pretend_controller as pretend

RECORDED = (Path(__file__).resolve().parent.parent / "test/recorded-can.ts").read_text()


def recorded(name):
    text = re.search(rf"{name} = fromHex\(\s*[`'](.*?)[`']", RECORDED, re.S)[1]

    return pretend.frames_of(bytes.fromhex(text))


class ControllerTest(unittest.TestCase):
    def setUp(self):
        self.said = []
        self.controller = pretend.Controller(self.said.append)
        self.now = 100.0

    def send(self, frames):
        answers = []

        for frame in frames:
            self.now += 0.001
            answers.extend(self.controller.hear(frame, self.now))

        return answers

    def read(self):
        return self.send([bytes.fromhex("0a55aaaa00000000")])

    def written(self):
        frames = recorded("READ_ANSWER")
        settings = bytearray(b"".join(frames)[12:131])
        settings[30] = 9
        crc = pretend.crc16(settings).to_bytes(2, "little")
        head = bytes.fromhex("0755aaaa00aa0000375a0000")

        return pretend.frames_of(head + settings + crc + bytes(3))

    def test_reads_like_the_real_one(self):
        # The last byte of the first frame is left over from something else.
        self.assertEqual(self.read()[1:], recorded("READ_ANSWER")[1:])

    def test_live_values(self):
        answer = self.send(recorded("LIVE_REQUEST"))
        self.assertEqual(b"".join(answer)[:4], bytes.fromhex("0955aaaa"))
        self.assertEqual(b"".join(answer)[7:9], bytes.fromhex("02f5"))
        self.assertEqual(len(b"".join(answer)), 24)

    def test_live_values_use_the_calibration_in_the_request(self):
        first, second = recorded("LIVE_REQUEST")
        answer = self.send([first, second[:3] + bytes(5)])
        self.assertEqual(b"".join(answer)[7:9], bytes(2))

    def test_write(self):
        answer = self.send(self.written())
        self.assertEqual(answer, recorded("WRITE_ANSWER"))
        self.assertEqual(self.said, ["WRITE: byte 30 from 08 to 09"])
        self.assertEqual(b"".join(self.read())[42], 9)
        self.send([bytes.fromhex("0255aaaa00aa0000")])
        self.assertEqual(self.read(), [])
        self.now += 2
        self.assertEqual(b"".join(self.read())[42], 9)

    def test_wrong_checksum_is_refused(self):
        frames = self.written()
        frames[5] = bytes(8)
        self.assertEqual(self.send(frames)[0][0], 0xAA)
        self.stays_mixed_until_a_restart(frames[5])

    def stays_mixed_until_a_restart(self, received):
        self.assertEqual(self.read()[5], received)
        self.send([bytes.fromhex("0255aaaa00aa0000")])
        self.now += 2
        self.assertEqual(self.read()[1:], recorded("READ_ANSWER")[1:])

    def test_missing_frame_is_not_answered(self):
        frames = self.written()
        self.assertNotEqual(frames[5], recorded("READ_ANSWER")[5])
        self.assertEqual(self.send(frames[:-1]), [])
        self.now += 0.6
        self.stays_mixed_until_a_restart(frames[5])

    def test_live_values_while_settings_are_mixed(self):
        # Only the calibration matters here. In a mix, it can be 0.
        self.controller.shown = bytes(119)
        self.send([bytes.fromhex("0955aaaa00aa0000"), bytes.fromhex("0000000000000000")])
        self.assertIn("WRONG CALIBRATION", " ".join(self.said))

    def test_dangerous_requests_are_shown(self):
        self.send([bytes.fromhex("0155aaaa00000000")])
        self.send([bytes.fromhex("0955aaaa00550000"), bytes.fromhex("000a550000000000")])
        self.assertEqual(
            {"DANGEROUS", "STORES"},
            {x.split()[1] for x in self.said if x.startswith("!!!")} - {"WRONG"},
        )

    def test_remote_control(self):
        # Recorded on 2026-12-28
        answer = self.send(
            [bytes.fromhex("0955aaaa00551240"), bytes.fromhex("020aaa05d20051ff")]
        )
        self.assertEqual(len(answer), 3)
        self.assertEqual(self.said[0], "REMOTE CONTROL: throttle 4672, bits 02")
        self.assertFalse(any("!!!" in x for x in self.said))
        self.send([bytes.fromhex("0955aaaa00540000"), bytes(8)])
        self.assertIn("!!! UNKNOWN", " ".join(self.said))

    def test_a_wrong_live_request_is_shown(self):
        first, second = recorded("LIVE_REQUEST")
        self.send([first, second])
        self.assertFalse(any("!!!" in x for x in self.said))
        self.send([first, second[:7] + b"\0"])
        self.assertIn("WRONG CHECKSUM", "".join(self.said))
        # The next message is taken as the rest of this one, but not after half a second.
        self.send([first, first])
        self.assertIn("WRONG CALIBRATION", "".join(self.said))
        self.send([first])
        self.now += 0.6
        self.assertEqual(len(self.read()), 17)

    def test_port_pd15_selects_the_channel_from_the_next_restart(self):
        self.assertEqual(self.controller.request, 0x3FF)
        self.controller.stored = pretend.with_channel(self.controller.stored, "C")
        self.assertEqual(self.controller.request, 0x3FF)
        self.send([bytes.fromhex("0255aaaa00aa0000")])
        self.assertEqual(self.controller.request, 0x3FB)
        self.assertEqual(self.said[-1].split()[-1], "C")

    def test_starts_on_the_channel_of_its_settings(self):
        for name, request in [("A", 0x3FF), ("B", 0x3FD), ("H", 0x3F1)]:
            settings = pretend.with_channel(pretend.SETTINGS, name)
            self.assertEqual(pretend.Controller(print, settings).request, request)

        # Every other function of the port leaves it on A.
        for function in [0x00, 0x77, 0x80]:
            settings = pretend.SETTINGS[:99] + bytes([function]) + pretend.SETTINGS[100:]
            self.assertEqual(pretend.Controller(print, settings).request, 0x3FF)

    def test_parse(self):
        self.assertEqual(pretend.parse(b"t3ff20102"), (0x3FF, b"\x01\x02"))
        self.assertEqual(pretend.parse(b"T1026102220102"), (None, b""))

        for damaged in [b"", b"t3f", b"t3ff201", b"t3ff2010", b"t3ff9", b"#", b"tzzz0"]:
            self.assertIsNone(pretend.parse(damaged), damaged)


def block(number, data):
    crc = pretend.crc16(data).to_bytes(2, "little")
    size = {128: 1, 1024: 2}[len(data)]

    return pretend.frames_of(
        (bytes([size, number & 0xFF, ~number & 0xFF]) + data + crc).ljust((len(data) + 12) // 8 * 8, b"\0")
    )


class FirmwareTest(unittest.TestCase):
    START = [bytes.fromhex("0655aaaa00000000")]
    STOP = [b"\x18" + bytes(7)] * 2

    def setUp(self):
        self.said = []
        self.controller = pretend.Controller(self.said.append)
        self.now = 100.0
        program = bytes(i * 7 & 0xFF for i in range(57336))
        self.file = program + pretend.crc32(program).to_bytes(4, "little")

    def parts(self, size=0xE000):
        header = b"\xaa" + size.to_bytes(4, "little") + bytes(123)
        padded = self.file.ljust(0xE000, b"\xff")
        blocks = [padded[i : i + 1024] for i in range(0, len(padded), 1024)]

        return [
            block(0, header),
            *(block(i, x) for i, x in enumerate(blocks, 1)),
            [b"\x04" + bytes(7)],
            block(0, bytes(128)),
        ]

    def send(self, frames):
        """Returns the first byte of every answer."""
        answers = b""

        for frame in frames:
            self.now += 0.001
            answers += b"".join(x[:1] for x in self.controller.hear(frame, self.now))

        return answers

    def wait(self, seconds):
        answers = b""

        for _ in range(round(seconds * 100)):
            self.now += 0.01
            answers += b"".join(x[:1] for x in self.controller.tick(self.now))

        return answers

    def start(self):
        self.assertEqual(self.send(self.START), b"\x06")
        self.assertEqual(self.wait(1.3), b"")
        self.assertEqual(self.wait(1), b"C")

    def upload(self):
        return b"".join(self.send(part) for part in self.parts())

    def runs(self):
        self.now += 2

        return self.send([bytes.fromhex("0a55aaaa00000000")]) == b"".join(
            x[:1] for x in recorded("READ_ANSWER")
        )

    def test_takes_a_file(self):
        self.start()
        self.assertEqual(self.upload(), b"\x06" * 59 + b"D")
        self.assertIn("FIRMWARE: the whole file is right", self.said[-1])
        self.assertTrue(self.runs())

    def test_checksum_like_the_hardware(self):
        # The result of an STM32 for this word, which is in many public examples
        self.assertEqual(pretend.crc32(bytes.fromhex("78563412")), 0xDF8A8A2B)
        self.assertEqual(pretend.crc32(self.file), 0)

    def test_waits_for_ever(self):
        self.start()
        self.assertEqual(self.wait(7.4), b"C" * 10)
        self.assertFalse(self.runs())

    def test_a_wrong_file_is_refused(self):
        self.file = self.file[:100] + b"\x01" + self.file[101:]
        self.start()
        self.assertEqual(self.upload(), b"\x06" * 59 + b"E")
        self.assertFalse(self.runs())

    def test_a_damaged_block_is_asked_for_again(self):
        self.start()
        header, first, *_ = self.parts()
        self.send(header)
        self.assertEqual(self.send([*first[:5], bytes(8), *first[6:]]), b"C")
        self.assertEqual(self.send(first[:5] + first[6:]), b"")
        self.assertEqual(self.wait(0.8), b"C")
        self.assertEqual(self.send(first), b"\x06")
        self.assertEqual(self.send(first), b"\x15")

    def test_gives_up_after_6_mistakes(self):
        self.start()
        self.send(self.parts()[0])
        self.assertEqual(self.wait(6 * 0.75), b"CCCCC\x18\x18E")
        self.assertEqual(self.upload()[-1:], b"D")

    def test_starts_over_when_cancelled(self):
        self.start()
        self.send(self.parts()[0])
        self.assertEqual(self.send(self.STOP), b"\x06E")
        self.assertEqual(self.upload()[-1:], b"D")

    def test_refuses_a_wrong_size(self):
        self.start()
        self.assertEqual(self.send(self.parts(0xE001)[0]), b"\x18\x18E")


class VersionTest(unittest.TestCase):
    def test_takes_no_frame_for_it(self):
        version = b"16e7497-dirty github.com/normaldotcom/canable2.git\r"

        for before in (b"", b"\r", b"t7ef80001020304050607\r"):
            self.assertTrue(pretend.VERSION.search(before + version))

        self.assertFalse(pretend.VERSION.search(b"t7ef80001020304050607\r\r" * 2))
        self.assertFalse(pretend.VERSION.search(version[:-1]))


if __name__ == "__main__":
    unittest.main()
