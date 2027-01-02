# How the blue adapter behaves

The blue adapter is Votol's USB adapter for CAN bus, translucent blue with a band of black tape, see [the picture](connecting.md#usb-to-can-adapter). It isn't just a cable: it has a program of its own that translates between two protocols, checks and changes values, and can store a firmware file. This page is for people who use it, and for those who write software for it.

> **Warning: never send `CLERR` through this adapter to a vehicle.** It doesn't clear faults. It makes the adapter send its stored firmware file to the controller, and the vehicle may not run afterwards. See [`CLERR`](#clerr-doesnt-clear-faults).

Each claim says where it is from:

| Mark          | Meaning                                                                                                           |
| ------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Bench**     | Seen with a real blue adapter on a desk, while a program played the controller. It proves nothing about real ones |
| **Vehicle**   | Seen in recordings of both sides at the same time, USB and CAN bus, on one vehicle with an EM controller          |
| **Code**      | Read in the code of a Votol program, or of controller firmware (versions 30 and 94 if nothing else is said)       |
| **Not known** | Nobody has seen it, or it is only a guess                                                                         |

All tests were done in December 2026 with one adapter. Others may have a different program inside.

## For users

- **Don't press "CLR DTC" or "offline"** in Votol's Windows program with this adapter. With the box for CAN ticked, that button sends `CLERR` (code). Other programs may use the same command to clear faults. Revvia doesn't send it.
- **The version says nothing about your controller.** 2.32 and 1.13 come from the adapter (bench, vehicle).
- **Two beeps after writing** mean that the controller confirmed it, **three** that it refused or didn't answer (bench). A confirmation only means that the message arrived undamaged. The controller sends it before it stores anything (code), so read the settings again after a restart.
- **When it behaves strangely,** unplug it from USB and plug it in again. That sets it back (bench), except for the stored firmware file and the [channel](#channels-a-to-h), which stay. You can try "Restart the Adapter" on the Connection page of Revvia first.
- **After an update of the firmware,** two quick beeps and a green light mean that it worked (vehicle, bench), three beeps and a light that blinks red that it failed (bench). While it sends the file, it ticks and blinks green.

## `CLERR` doesn't clear faults

The adapter keeps the last firmware file that was sent to it, also without power (bench). `CLERR` sends that file to the controller. In its Chinese texts, Votol's program calls this an "offline download" (code).

| What happens                                                                                                                                                                                                                                         | Source    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| The adapter sends `06 55 aa aa` on the CAN bus, and then the file                                                                                                                                                                                    | Bench     |
| Without an answer, it sends `06 55 aa aa` three times, 2 to 3 seconds apart, and then stops                                                                                                                                                          | Bench     |
| Without a stored file, nothing comes on the CAN bus                                                                                                                                                                                                  | Bench     |
| The adapter says nothing on the USB side, whatever happens                                                                                                                                                                                           | Bench     |
| When the motor is nearly standing still, a controller answers `06`, waits 1 second, turns the motor output off, marks itself for an update and starts its boot program                                                                               | Code      |
| In the boot program of a 260S, which versions 30 and 94 probably share: it waits for a file, also after switching off and on. The old program is erased when the file comes, and the vehicle doesn't run until a complete, undamaged one has arrived | Code      |
| A real controller with version 94 did the same when it got the file after `BLOOD`: it answered `06`, restarted, asked for the file and [ran again](firmware.md#how-it-works)                                                                         | Vehicle   |
| If a real controller still waits for a file after an update that was cut off                                                                                                                                                                         | Not known |

Nothing tells you if a file is stored, or which one. A used adapter may have the firmware of somebody else's controller in it, and it doesn't check if the file fits yours.

**If it was sent by accident:** nobody has tested what is best. By the code of the 260S, an update that was cut off can be repeated, but a complete file for the wrong controller can make it unusable. So if you know that the stored file is the right one, leave everything connected for at least two minutes. If not, unplug the adapter from USB at once. Either way, the vehicle may not run until the right file was installed completely.

To restart a controller, software has to use `RESET`. It was recorded twice with this adapter on a version 94: the controller was silent for about 0.7 seconds, and then started again (vehicle). Only send it when the vehicle stands still: versions 30 and 94 ignore it otherwise, and [others](writing.md#restarting-the-controller) cut the drive at once.

## What becomes of each command

Commands are messages of 24 bytes on the USB side, at 115200 baud, see [Messages](writing.md#messages). On the CAN bus, the adapter uses 250 kbit/s, and on channel A it sends with the ID `3FF` and listens to `3FE` (bench, vehicle).

| Command      | What the adapter does                                                                                                                                                     | Source         |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `LDGET`      | Asks the controller for the settings with `0a 55 aa aa`, gets 17 frames, confirms them with `55 55 aa aa`, and gives them out as 7 pages, number 7 first                  | Bench, vehicle |
| `SHOW`       | Passes it on as 2 frames, gets 3 frames, and makes the live data from them. It passes on remote control unchanged, and doesn't repeat it                                  | Bench, vehicle |
| `P`, 7 pages | Collects the pages, then writes 17 frames that start with `07 55 aa aa`                                                                                                   | Bench, vehicle |
| `RESET`      | Sends `02 55 aa aa`. It says nothing on the USB side, also when the controller confirms. The controller restarts                                                          | Bench, vehicle |
| `RESTT`      | Restarts only the adapter. Nothing comes on the CAN bus                                                                                                                   | Bench          |
| `CLERR`      | Sends the stored firmware file, see [above](#clerr-doesnt-clear-faults)                                                                                                   | Bench          |
| `BLOOD`      | Takes a new firmware file, stores it and sends it, see [below](#blood-and-the-stored-firmware-file)                                                                       | Bench, vehicle |
| `RSFSE`      | Nothing: no answer, nothing on the CAN bus, and no difference afterwards. Votol's program calls it a factory setting, but no controller firmware that was read acts on it | Bench, code    |
| `STFSE`      | Belongs to `RSFSE`. It wasn't tried, so it could be that `RSFSE` only does something after it                                                                             | Not known      |

`CLESR`, `SWTCE`, `SWTCD`, `SWTUR`, `SWVER`, `VER`, `VERSN`, `INFO`, `HELLO`, `IDENT` and `REBOT` did nothing (bench). There is also `BLOTD` in Votol's program. It may be for the firmware of the adapter itself (not known), so don't send it.

So without a controller, the adapter only answers `RESTT`, `BLOOD` and, with `NE`, a write. Settings and live data always come from the controller, but not every byte in them does.

### `RESTT` looks like a restart of the controller

About 0.9 seconds after `RESTT`, the adapter says `c0 14 0d fe ef 55 aa` and zeros. About 2 seconds later comes a text that starts with `AT+PIN` (bench). It probably sets up a Bluetooth module.

- Some programs take `c0 14 0d fe ef` for "the controller has restarted". From this adapter, it doesn't prove that.
- The text has a Bluetooth PIN in it. Remove it before you share a log. Revvia replaces it with stars.
- Revvia sends nothing for 3.5 seconds after `RESTT`, and then reads the settings again.

## Reading settings

The adapter fills in some bytes, whatever the controller sent. The numbers are the bytes of the 119 settings, from 0. All of this was seen on the bench and in the vehicle.

| Byte     | What the software gets                                                                                                                                 |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 0        | Always `14` (20, shown as EM-100S), the model, also when the controller has another number, such as 0 or 46. See [Writing settings](#writing-settings) |
| 13 to 16 | The voltage and current calibration. It comes from the controller, but from the bytes 115, 114, 113 and 112 of its settings on the CAN bus             |
| 49, 50   | Always `e8 71` (232 and 113), so software version 2.32 and hardware version 1.13. The controller had zeros there                                       |
| 67       | Always `03`                                                                                                                                            |
| 84       | The weak flux calibration, from byte 67 on the CAN bus. See [Two layouts](writing.md#two-layouts)                                                      |
| 101      | `20`: the adapter itself uses channel A and 250 kbit/s. On [another channel](#channels-a-to-h), it has that one (bench)                                |
| 112-118  | Leftovers without a meaning                                                                                                                            |

Numbers of two bytes have the high byte first on the USB side, and the low byte first on the CAN bus.

**It answers only when everything is right** (bench): all 17 frames in the right order, with the right start and CRC. Otherwise it says nothing on the USB side. A pause of 300 ms between frames is fine, 3 seconds are not. After an answer that was cut off, the next question can also stay without an answer, so ask twice.

## Writing settings

- **Order and pauses:** send the pages from 1 to 7. Pauses of 20 to 200 ms between them worked each time, 10 ms only sometimes, and none never. When page 1 or 4 was missing or the order was wrong, nothing was written, and the adapter said nothing (bench).
- **Page 7 can be replaced by an old one.** The adapter writes about 0.2 seconds after page 6, also when page 7 didn't come. Then it uses the last page 7 that it read or wrote, and still reports success (bench). Reading the settings again shows that.
- **The answer:** `PN` when the controller confirms with `55`, and `NE` when it says something else or nothing for about 2.2 seconds (bench). `PN` was also seen in the vehicle.
- **The calibration in the bytes 13 to 16 isn't taken from your pages.** The adapter sends the one that it read last (bench). After `RESTT` or unplugging it, read the settings before you write any.
- **The model, the version and the bytes 84 and 101 aren't passed on** (bench). For the model it writes a number of its own, 46 in one test with a vehicle. The weak flux calibration is taken from byte 67.

## Values that it changes

It limits some values without saying so (bench). So a value that comes back different doesn't have to be the controller's doing.

| Bytes                  | Setting                                                  | What the adapter does                                                              | When             |
| ---------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------- |
| 2, 3                   | Overvoltage                                              | At most 2000 (200.0 V)                                                             | Reading, writing |
| 7, 8                   | Bus current limit                                        | At most 1000                                                                       | Reading, writing |
| 9, 10                  | Phase current maximum                                    | At most 12450                                                                      | Reading, writing |
| 17, 18                 | Current limit in sport mode                              | At most 1000                                                                       | Reading, writing |
| 19 to 21, 45, 58 to 60 | Speed and current of the gears, reverse, over modulation | Above 100 becomes 100, but from about 200 on it becomes the value minus 200        | Reading, writing |
| 22, 23                 | Flux weakening                                           | Above 5000 becomes 5000, but `8000` to `ffff` stay                                 | Reading, writing |
| 29                     | Speed limit                                              | 128 stays, 255 becomes 55. Others weren't tried                                    | Reading, writing |
| 82, 83                 | Port PC15                                                | The first hexadecimal digit always becomes 5                                       | Reading, writing |
| 34, 35                 | Hall shift angle                                         | Only the rest after dividing by 360 is left                                        | Reading          |
| 28, 46, 51             | Switches                                                 | 46 loses the bits 0 to 2, and 51 the bits 5 and 7. What it does to 28 is not known | Reading          |
| 4 to 6, 11, 12         | Undervoltage                                             | Changed only together with other strange values                                    | Reading          |

**Number 6 as the voltage confuses it.** That is the choice in the lower half of byte 1, not 6 volts. After reading or writing settings with it, the messages of the adapter start with other bytes, such as `0a 02 aa aa` instead of `0a 55 aa aa` (bench), and a controller ignores those (code). Only `RESTT` or unplugging it helps.

## Live data

- One `SHOW` every 100 ms works. At every 50 ms, the second frame of some is missing, the one with gear and reverse (bench). See [remote control](remote-control.md).
- An answer takes about 0.1 seconds (bench).
- When the port is closed, the adapter sends nothing more (bench).
- Other messages on the CAN bus don't disturb it, and it doesn't pass them on (bench, vehicle). To see them, you need [another adapter](capturing.md).

## `BLOOD` and the stored firmware file

**Wrong firmware can make a controller unusable, and nothing in the adapter protects you from that.** Revvia can [upload a file that you have](firmware.md), and that page also has what a real controller answers.

1. After `BLOOD`, the adapter takes a file with the YMODEM protocol and stores it. The controller isn't involved yet. The first message about the new file already deletes the old one.
2. When it has the file, it says `D` (`44`).
3. Then it sends the file to the controller by itself, in the way that `CLERR` does.

All of this was seen on the bench, and the three steps also on a vehicle:

- **`D` only means that the adapter has the file,** not the controller.
- **It never tells the software how the second part ended.** A controller that refuses, stops answering or isn't there looks the same as a success. Only its [beeps and light](#for-users) tell the user. Software can only ask the controller afterwards, and the version [doesn't help](#reading-settings), because the adapter makes it.
- **It checks one CRC-32 in the file,** at the bytes 57336 to 57339, over everything before them. When it is wrong, `D` comes anyway, and nothing is sent to the controller. It doesn't check the CRC of the single blocks, or for which controller the file is.
- **It may not send a refused block again.** In one test, it always went on with the next one, so one damaged block would ruin the update. In a later one, it sent the block again, and the update was complete. The reason isn't known.
- **The controller can't stop it.** While it sends, the adapter ignores `LDGET` and `BLOOD`. With a controller that answered everything, sending took about 6 seconds.
- Before the file starts, `18 18` cancels. After that, the adapter gives up by itself after about 3 seconds without data. Cancelling with `18 18` in the middle of the file worked too, and it took a new file without unplugging it.

## Channels A to H

A controller can be moved to another CAN channel with the function of port PD15. Then it uses other IDs. In version 94, channel A is `3FF` to the controller and `3FE` from it, and each further channel is 2 lower, down to `3F1` and `3F0` for H. Version 30 always uses A (code).

The last two letters of `SHOW` select the channel and the speed. The adapter obeys the channel letters and `Y` (bench). The other speeds are from Votol's program (code).

| Letter | Meaning                                                                           |
| ------ | --------------------------------------------------------------------------------- |
| Third  | The channel: `O` is A, `P` is B, up to `V` for H                                  |
| Fourth | The speed: `W` is 1 Mbit/s, `X` 500, `Y` 250 and `Z` 125 kbit/s, `A` is automatic |

- With `Y`, it used the right IDs on all eight channels, and reading the settings worked (bench).
- **Never send another speed than `Y` to a vehicle with 250 kbit/s.** After `W` with the channels B to H, nothing readable came at 250 kbit/s (bench). A wrong speed can disturb the bus.
- **It keeps the channel, also without power** (bench, vehicle). Then a controller on channel A doesn't answer, and unplugging the adapter doesn't help.
- The normal `SHOW` doesn't change the channel, although its letters would mean channel A and 1 Mbit/s. `SHOY` brings the adapter back to channel A (bench). Revvia doesn't send it.
- **Don't change the channel of your controller.** Revvia doesn't change the channel of the adapter, so it wouldn't get an answer any more.

## Electrical

- USB ID `1a86:55d8`. It is a serial port for the computer.
- The adapter that was tested has 236 ohm between CAN H and CAN L, measured without power. So it isn't the 120 ohm resistor that a CAN bus needs at its ends. Others may be different.
