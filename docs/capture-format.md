# Format of CAN Recordings

The Capture page of Revvia saves what an adapter heard on the CAN bus of a vehicle as a text file. This describes the file for people and for programs, including AI models, that try to find out what the messages mean.

Every line is one of these:

- **A frame**, exactly like `candump -L` of can-utils writes it: `(seconds since 1970) can0 ID#DATA`
- **A remark**, which starts with `#`. The first lines describe the recording. The others are events, and they stand between the frames in the order of time.

## Example

```text
# Revvia CAN recording, format 1
# description: https://github.com/Revvia/revvia.github.io/blob/master/docs/capture-format.md
# app: Revvia 2026-12-26 (1a2b3c4)
# source: Bluetooth adapter, firmware 1.0.0, features 0x3
# bit rate: 250 kbit/s
# listen-only: yes, confirmed by the adapter
# ID filter: off
# started: 2026-12-26T18:50:00.000Z
# ended: 2026-12-26T18:52:10.000Z
# frames: 4
# missing: 12 counted, 0 times an unknown number, 0 interruptions, 0 damaged messages, 0 times in the background
# marks: 2
# live data: 1
# gps: 1
# clock 1: time = adapter * 1.000021000 + 1798311000.120000, accuracy about 0.009000 s
# (1798311000.000000) source Bluetooth adapter, firmware 1.0.0, features 0x3
# (1798311000.000000) controller live
(1798311000.250113) can0 123#0102030405060708
(1798311000.260240) can0 18FF1234#00FF
# (1798311003.900000) gps latitude=12.3456789 longitude=98.7654321 elevation=120.5 accuracy=4.5 speed=11.25
# (1798311004.050000) live connection=1 voltage=80.1 current=12.3 rpm=2400 controllerTemp=31 motorTemp=40 gear=1 flags=0 status=3 faults=0
# (1798311004.120000) mark 1 Press the front brake
(1798311004.131002) can0 123#0112030405060708
# (1798311005.001000) lost 12 frames
(1798311005.001320) can0 7E8#R4
# (1798311006.300000) sent 02 4c 44 47 45 54 00 00 00 00 00 00 00 00 00 00 00 00 00 00
# (1798311009.000000) mark-undone 2
```

The IDs and data in it are made up. They are not from a vehicle.

## Frames

| Part                  | Meaning                                                                          |
| --------------------- | -------------------------------------------------------------------------------- |
| `(1798311000.250113)` | Seconds since 1970 (UTC), with 6 decimals. See "Clocks" about how exact this is. |
| `can0`                | Always the same.                                                                 |
| `123`                 | ID with 3 hexadecimal digits: a standard frame (11 bits).                        |
| `18FF1234`            | ID with 8 hexadecimal digits: an extended frame (29 bits).                       |
| `#0102…`              | 0 to 8 bytes in hexadecimal, in the order in which they were on the bus.         |
| `#R4`                 | A remote frame that asks for 4 bytes. It has no data.                            |
| `_9` at the end       | The length code, when it was above 8. There are still 8 bytes.                   |

With `listen-only: yes`, the adapter was told to only listen, so it should never send anything, not even an acknowledgement. The homemade adapter reads this back from its hardware, also over USB, and Revvia does not record without that. A USB adapter with candleLight software has to offer the mode and is always started with it, but it has no way to confirm it. A USB adapter that is a serial port says in which mode it started, or Revvia does not record. That is what its software says, and nobody asks the hardware.

With `listen-only: no`, the adapter was a CANable 2 with its first software (its version is in the `source` line, such as `b158aa7`), which can not only listen. That is assumed for all its versions and copies. The user agreed to that, once for each bit rate. It acknowledged the frames of others like any other device on the bus. So a device whose frames nobody else acknowledges looks normal in this recording, although it would repeat its frames or report errors without the adapter. At a wrong bit rate, or when its clock is not exact enough, the adapter also sends error frames, which destroy the frames of others. It can not report that. A recording without any frames may mean this.

In all cases, Revvia never sends frames with the adapter. So all frames come from other devices, unless the software of a USB adapter is faulty. Nothing in a frame tells which device sent it.

## The First Lines

| Name               | Meaning                                                                                                                                                                                           |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app`              | Version of Revvia                                                                                                                                                                                 |
| `source`           | The kind of adapter, and what is special about it. For `features`, see below                                                                                                                      |
| `bit rate`         | Speed of the bus                                                                                                                                                                                  |
| `listen-only`      | `yes` and then how sure that is, or `no`, see above.                                                                                                                                              |
| `ID filter`        | Always `off`: no ID was left out.                                                                                                                                                                 |
| `started`, `ended` | In UTC. With `cut off`, the end is missing, because the page was closed or crashed or nothing more could be stored. That is usually a few seconds, but it can be about a minute on a slow device. |
| `frames`           | Number of frames in this file                                                                                                                                                                     |
| `incomplete`       | Only there when the browser could not read all frames that it had stored. It says how many there were.                                                                                            |
| `missing`          | What can be the reason for gaps, see below                                                                                                                                                        |
| `marks`            | Number of marks, with the undone ones                                                                                                                                                             |
| `live data`        | Number of `live` events. Without this line, there are none.                                                                                                                                       |
| `gps`              | Number of `gps` events, and if positions were left out. Without this line, there are none.                                                                                                        |
| `clock`            | How the times were calculated, see "Clocks"                                                                                                                                                       |

`features` in the `source` line is what the homemade adapter said that it can do when the recording began. It is a hexadecimal number with a bit for each feature: `0x1` finds the bit rate by itself, `0x2` can send the frames in its memory, `0x4` has software that can send on the CAN bus. So `0x3` is the first two. Other bits are from newer adapters. Without `features`, the adapter did not say it, so they are unknown.

## Events

An event is `# (time) kind text`. The kinds are:

| Kind                         | Meaning                                                                                                                                                                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `mark 3 text`                | The user pressed the button for a mark in this moment. The text is a note that the user wrote, maybe later, in any language. It can be missing, and it can have any words.                                                           |
| `mark-undone 3 text`         | The user says that this mark was a mistake. Ignore it. The other marks keep their numbers.                                                                                                                                           |
| `sent 02 4c 44…`             | Revvia sent this to the controller over its own USB or Bluetooth adapter. These are the bytes of the serial protocol, see below.                                                                                                     |
| `received c0 14…`            | Revvia got this from the controller in the same way.                                                                                                                                                                                 |
| `controller live`            | The state of the connection to the controller changed: `notConnected`, `connecting`, `reading`, `live`, `paused`, `writing`, and others.                                                                                             |
| `live voltage=80.1 …`        | Live data of the controller, see "Live Data and Positions".                                                                                                                                                                          |
| `gps latitude=12.3 …`        | A position from the GPS, see the same.                                                                                                                                                                                               |
| `lost 12 frames`             | This many frames are missing at this place. The number can be unknown. With `in several places before this`, there were too many losses to write each one down.                                                                      |
| `damaged 2 messages`         | So many messages of the adapter could not be read in the seconds before this. Frames can be missing.                                                                                                                                 |
| `errors 5 errors on the bus` | Frames that the adapter could not read. If there are many and no frames, the bit rate is wrong.                                                                                                                                      |
| `interrupted`, `resumed`     | The adapter was disconnected or another program stopped it, and it came back. What it still had in its memory is in the file, and `lost` says what it did not have any more. Without `resumed`, it did not come back before the end. |
| `background`, `foreground`   | The page was hidden, and shown again. Browsers slow hidden pages down, so frames can be missing.                                                                                                                                     |
| `clock 2 text`               | The clock with this number begins, see below.                                                                                                                                                                                        |
| `source text`                | The recording began, or ended because of a problem. Then the file can end too early.                                                                                                                                                 |

The text of a mark can come from a script: a list of lines on the page that the user goes through, one for each press of the button. Then the mark says what the user did right after reading it, such as "Press the front brake" and "Release the front brake". Those of the built-in scripts are always in English. Older files can have marks that begin with "Start:" and "End:", from guided steps that the page had then.

New kinds can be added. Skip the ones that you don't know.

## Live Data and Positions

`live` and `gps` have names and values, in the form `name=value` with a space in between. A value that was not known is left out. The names and units are those of the columns in [ride files](ride-format.md#rows-of-controller).

- **`live`** is what the controller said about itself over its own adapter, about 4 times per second. It is there whenever that adapter was connected. The same bytes are in the `received` lines, so this only saves the work of decoding them.
- **`gps`** is from the phone or computer, about once per second. It is only there when the user turned it on for the recording, or while Revvia recorded a ride with GPS. `elevation` is above sea level. `calculated=1` means that the phone gave no speed, so that Revvia calculated it from two positions.

All of this is in one file, with the times of the same clock as the marks.

When the user saves the file without positions, the `gps` lines have only `accuracy`, `speed` and `calculated`, and the line `gps` at the beginning says that positions and elevations were left out. `heading`, the direction of moving in degrees, is left out with them.

## Messages of the Controller

`sent` and `received` have what Revvia and the controller said to each other. The meaning of the bytes is in the [documentation of the serial protocol](https://metacyclopedia.github.io/serial-protocol/), and what is known about the frames in the one of the [CAN bus](https://metacyclopedia.github.io/can-bus/). A USB adapter for CAN bus turns them into CAN frames and back. So the same bytes should be in frames shortly after a `sent` and shortly before a `received`, maybe split into several frames, and maybe with other bytes around them. This is how to find the IDs that carry settings and live data. In `sent`, the first two bytes (`c9 14`) and the last two (checksum and `0d`) of the message are left out. `received` has all bytes as they arrived, so one line can be a part of a message or more than one. Revvia sends `LDGET` and `SHOW`. Only when the user writes settings, it also sends `P` (`02 50`), one message for each of the 7 pages, with their number in the next byte. Those change the controller, and [writing.md](writing.md) describes them. `controller writing` is before them.

These times are from the app and not from the bus. They are later or earlier than the frames by some milliseconds with a USB adapter, and by up to some hundred with Bluetooth.

## Clocks

Frames get their time from the clock of the adapter when it has one, so the distance between two frames is usually exact to less than a millisecond. The homemade adapter takes the time when its software gets a frame. After a busy moment, several frames can have almost the same time, although they were not that close on the bus. Only their order is always right, so do not trust a single distance when you measure periods or how fast something answers. Some USB adapters have no clock, and those that are serial ports never send a time. Then the `source` line says `times from when frames arrived`, and distances can be wrong by many milliseconds. All frames that the browser gets together have exactly the same time, but they are in the right order. The formula below changes nothing then, and the accuracy is unknown. Marks and other events get theirs from the clock of the phone or computer, in milliseconds.

To put both in one order, Revvia estimates how the clocks belong together, and writes the result for each clock:

```text
# clock 1: time = adapter * 1.000021000 + 1798311000.120000, accuracy about 0.009000 s
```

`adapter` is the time on the adapter's clock in seconds. All frames in the file are converted already. To get the time of the adapter back, turn the formula around. `accuracy` says how far off the frames can be from the events, and is the same for all of a clock's frames. It is larger in recordings of less than a minute, because the speed of the adapter's clock is not known yet. It is an estimate as well: when the connection was slow or interrupted, single frames were up to about 40 milliseconds further off in tests. When it is unknown, frames can only be later than they really were, usually by less than 0.1 seconds. Frames that waited while the phone or computer slept can be later by that whole time.

A press of a button is later than what the user saw or did, often by 0.2 to 0.5 seconds. Look for changes from about 2 seconds before a mark to 1 second after it.

The adapter can start again, and the clock of the phone or computer can be set, or it can sleep. Then another clock begins:

- The event `clock 2 text` says which one, with the number from the first lines, and the text says why. All frames after it have this clock, until the next `clock` event. The frames before the first `clock` event have clock 1.
- The event is right before the first frame of its clock and has the time of that frame. Only when no frame came after it, it has the time when Revvia noticed. So it can be before an `interrupted` that has the same reason, and frames that the adapter kept until Revvia was connected again are after it.
- Two events can have the same number. Then no frame came in between.
- Times before and after it do not fit together as well, and can even go back a bit.

Revvia notices nearly every start of the adapter. When it starts twice within about 2 seconds, the second one can be missed. Then times can be wrong by about a second, and a few frames can be there twice, next to a `clock` event. When the clock of the phone or computer is set, Revvia can take that for a start of the adapter. The text says so when it is not sure.

## Missing Frames

The line `missing` has all reasons for gaps:

- `counted`: frames that are certainly missing. The homemade adapter numbers its frames, so this is reliable there.
- `times an unknown number`: the adapter said that it lost some, it started again or may have, or another program closed the bus or cleared the memory. If another program cleared the memory before the recording, there can also be one at the first frame or at the end although nothing is missing.
- `interruptions`, `damaged messages`, `times in the background`: frames can be missing, but do not have to be.

When the recording is stopped, Revvia first gets what the homemade adapter still has in its memory, for at most 10 seconds. What does not come is in a `lost` event at the end, unless the adapter was disconnected then. In that case there is only an `interrupted` without `resumed`, and everything after it can be missing.

USB adapters do not report every loss. Zeros mean less there. Those that are serial ports only say that something was lost, not how much, and the `lost` event can be up to some seconds later than the gap. The first CANable 2 software, in any version, never says anything about losses or errors. When it was too slow, there can also be `damaged` messages. Frames of CAN FD do not fit into this format. If there are any, they are counted as damaged messages. If a message that comes regularly is missing once, it may have been lost.

## Using It with Other Programs

Remove the remarks first. python-can does not skip them, and some versions of `canplayer` stop at a long one, such as a mark with a long note.

```bash
grep -v '^#' revvia-can-recording-2026-12-26T18-50-00.txt > recording.log
```

Never play a recording back on the bus of a vehicle. It can contain commands, such as those of a firmware upload.

## Privacy

The file has no names or serial numbers of its own. When its first lines have `gps` without "left out", it has positions, which can show where the user lives. The user is told that and can save the file without them. The name of a file with positions ends with `-with-positions`. Even then, the speeds can sometimes be matched with a map. Revvia never uploads a recording. It does have the date, everything that the vehicle sent on the bus, which may include numbers that identify it, the settings of the controller when it was connected, and the user's notes. When a firmware upload was recorded, the firmware can be in it.
