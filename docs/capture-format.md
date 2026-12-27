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
# source: Bluetooth adapter, firmware 1.0.0
# bit rate: 250 kbit/s
# listen-only: yes
# ID filter: off
# started: 2026-12-26T18:50:00.000Z
# ended: 2026-12-26T18:52:10.000Z
# frames: 4
# missing: 12 counted, 0 times an unknown number, 0 interruptions, 0 damaged messages, 0 times in the background
# marks: 2
# clock 1: time = adapter * 1.000021000 + 1798311000.120000, accuracy about 0.009000 s
# (1798311000.000000) source Bluetooth adapter, firmware 1.0.0
# (1798311000.000000) controller live
(1798311000.250113) can0 123#0102030405060708
(1798311000.260240) can0 18FF1234#00FF
# (1798311004.120000) mark 1 Brake
(1798311004.131002) can0 123#0112030405060708
# (1798311005.001000) lost 12 frames
(1798311005.001320) can0 7E8#R4
# (1798311006.300000) sent 02 4c 44 47 45 54 00 00 00 00 00 00 00 00 00 00 00 00 00 00
# (1798311009.000000) mark 2 undone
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

Recordings are made in listen-only mode, so the adapter never sends anything, not even an acknowledgement. All frames come from other devices. Nothing in a frame tells which device sent it.

## The First Lines

| Name               | Meaning                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------- |
| `app`              | Version of Revvia                                                                                       |
| `source`           | The kind of adapter, and what is special about it                                                       |
| `bit rate`         | Speed of the bus                                                                                        |
| `listen-only`      | Always `yes`. Revvia does not record otherwise.                                                         |
| `ID filter`        | Always `off`: no ID was left out.                                                                       |
| `started`, `ended` | In UTC. With `cut off`, the page was closed or crashed, and up to a few seconds at the end are missing. |
| `frames`           | Number of frames in this file                                                                           |
| `missing`          | What can be the reason for gaps, see below                                                              |
| `marks`            | Number of marks, with the undone ones                                                                   |
| `clock`            | How the times were calculated, see "Clocks"                                                             |

## Events

An event is `# (time) kind text`. The kinds are:

| Kind                         | Meaning                                                                                                                                         |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `mark 3 text`                | The user pressed the button for a mark in this moment. The text is a note that the user wrote, maybe later, in any language. It can be missing. |
| `mark 3 undone text`         | The user says that this mark was a mistake. Ignore it. The other marks keep their numbers.                                                      |
| `sent 02 4c 44…`             | Revvia sent this to the controller over its own cable or Bluetooth adapter. These are the bytes of the serial protocol, see below.              |
| `received c0 14…`            | Revvia got this from the controller in the same way.                                                                                            |
| `controller live`            | The state of the connection to the controller changed: `notConnected`, `connecting`, `reading`, `live`, `paused`, and others.                   |
| `lost 12 frames`             | This many frames are missing at this place. The number can be unknown.                                                                          |
| `damaged`                    | A message of the adapter could not be read. Frames can be missing.                                                                              |
| `errors 5 errors on the bus` | Frames that the adapter could not read. If there are many and no frames, the bit rate is wrong.                                                 |
| `interrupted`, `resumed`     | The adapter was disconnected, and came back. What it still had in its memory is in the file.                                                    |
| `background`, `foreground`   | The page was hidden, and shown again. Browsers slow hidden pages down, so frames can be missing.                                                |
| `clock text`                 | Another clock begins, see below.                                                                                                                |
| `source text`                | The recording began, or ended because of a problem.                                                                                             |

Marks that begin with "Start:" and "End:" are from the guided steps of the page:

- **Quiet minute:** only the adapter is connected, and nobody touches anything. Whatever is there is sent without being asked.
- **Brake, mode and battery:** the marks in between say what was done.
- **Read settings:** Revvia asks the controller for its settings (`LDGET`).
- **Live data:** Revvia asks for live data several times per second (`SHOW`).
- **Another program:** something else used the bus, such as a firmware upload.

The texts are in the language of the app.

## Messages of the Controller

`sent` and `received` have what Revvia and the controller said to each other. The meaning of the bytes is in the [documentation of the serial protocol](https://metacyclopedia.github.io/serial-protocol/). A cable for CAN bus turns them into CAN frames and back. So the same bytes should be in frames shortly after a `sent` and shortly before a `received`, maybe split into several frames, and maybe with other bytes around them. This is how to find the IDs that carry settings and live data. In `sent`, the first two bytes (`c9 14`) and the last two (checksum and `0d`) of the message are left out. `received` has all bytes as they arrived, so one line can be a part of a message or more than one. Revvia only ever sends `LDGET` and `SHOW`.

These times are from the app and not from the bus. They are later or earlier than the frames by some milliseconds with a cable, and by up to some hundred with Bluetooth.

## Clocks

Frames get their time from the clock of the adapter when it has one, so the distance between two frames is exact to less than a millisecond. Marks and other events get theirs from the clock of the phone or computer, in milliseconds.

To put both in one order, Revvia estimates how the clocks belong together, and writes the result for each clock:

```text
# clock 1: time = adapter * 1.000021000 + 1798311000.120000, accuracy about 0.009000 s
```

`adapter` is the time on the adapter's clock in seconds. All frames in the file are converted already. To get the time of the adapter back, turn the formula around. `accuracy` says how far off the frames can be from the events, and is the same for all of a clock's frames. When it is unknown, frames can only be later than they really were, usually by less than 0.1 seconds.

A press of a button is later than what the user saw or did, often by 0.2 to 0.5 seconds. Look for changes from about 2 seconds before a mark to 1 second after it.

There is another clock after a `clock` event, because the adapter started again, or the clock of the phone or computer was set. Times before and after it do not fit together as well, and can even go back a bit.

## Missing Frames

The line `missing` has all reasons for gaps:

- `counted`: frames that are certainly missing. The homemade adapter numbers its frames, so this is reliable there.
- `times an unknown number`: the adapter said that it lost some, or it started again.
- `interruptions`, `damaged messages`, `times in the background`: frames can be missing, but do not have to be.

USB adapters with candleLight software do not report every loss. Zeros mean less there. If a message that comes regularly is missing once, it may have been lost.

## Using It with Other Programs

`canplayer` skips the remarks. For programs that do not, such as python-can, remove them first:

```bash
grep -v '^#' revvia-can-recording-2026-12-26T18-50-00.txt > recording.log
```

Never play a recording back on the bus of a vehicle. It can contain commands, such as those of a firmware upload.

## Privacy

The file has no names, serial numbers, or location of its own. It does have the date, everything that the vehicle sent on the bus, which may include numbers that identify it, the settings of the controller when it was connected, and the user's notes. When a firmware upload was recorded, the firmware can be in it.
