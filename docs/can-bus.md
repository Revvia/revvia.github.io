# A Votol controller on the CAN bus

What Revvia says to a Votol controller through Revvia CAN Bridge or a CANable, and what it answers. The blue adapter does this by itself. `src/controller/votol-can.ts` makes the messages, and `votol-talk.ts` decides when they are sent. Numbers are hexadecimal unless they are lengths, places or bit rates.

This was recorded on a Sondors Metacycle in December 2026, while the usual blue adapter read, wrote and restarted its controller. `test/recorded-can.ts` has some of these messages, and the tests compare every byte.

The controller uses 250 kbit/s. Revvia asks with the standard ID `3FF`, and the controller answers with `3FE`. All frames have 8 bytes. They have no numbers, so a lost one is only noticed by the checksum or by the time.

| To the controller                      | Frames | Answer                               |
| -------------------------------------- | ------ | ------------------------------------ |
| `0A 55 AA AA 00 00 00 00`: read        | 1      | 17 frames with the settings          |
| `09 55 AA AA 00 AA 00 00`: live values | 2      | 3 frames                             |
| `07 55 AA AA 00 AA 00 00`: write       | 17     | 1 frame: `55` accepted, `AA` refused |
| `02 55 AA AA 00 AA 00 00`: restart     | 1      | `02 55`                              |

**Other first bytes are dangerous.** `06` starts a firmware update. `01` turns off the throttle until the next restart. In the request for live values, `55` as the sixth byte is remote control and can turn the motor, and `55` as the eleventh stores the calibration. Revvia never makes any of them for this adapter. It also refuses settings that have `55 AA AA` where a command would have it, in case the controller misses the first frame.

**An unfinished message is dangerous, too.** After the first frame of `07` or `09`, the controller takes everything on `3FF` as the rest of it, for half a second. When it missed the second frame of `09`, it would use the next message as its calibration, and measure a wrong voltage and current. So Revvia is quiet for 0.8 seconds after one of these failed, and after connecting.

The blue adapter also sends `55 55 AA AA` and 4 more bytes after it got the settings. The controller ignores that, and Revvia doesn't send it.

Revvia only lets the adapter send after it heard at least 50 frames with few errors, because sending at a wrong bit rate would disturb the bus. So it can't be used with a controller that never sends anything by itself.

All frames of a message go to the adapter in one command, so that Bluetooth doesn't delay them in the middle. The adapter sends what it has, also when the connection ends meanwhile.

## The settings

A block has 136 bytes: `07 55 AA AA`, 4 bytes without a meaning, `37 5A 00 00`, 119 bytes of settings, their CRC-16/XMODEM with the low byte first, and 3 zeros.

The settings are almost the ones of [the serial protocol](https://metacyclopedia.github.io/serial-protocol/), in the same order, but pairs of bytes are the other way around here. These are all values with 16 bits, and also **the ports,** whose function comes first here. The pairs begin at 2, 4, 7, 9, 11, 17, 22, 24, 26, 34, 39, 41, 43, 52, 54, 56, 61, 63, 65, every second one from 68 to 82 and from 85 to 99, 108 and 110, counting from 0. The rest is different:

| Bytes                                 |                                                                                                                                                                        |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 67                                    | The weak flux calibration. Over serial it is at 84. **What serial has at 67 is something else, and must not be copied to 67 here.**                                    |
| 112, 113                              | The calibration of the current. Over serial it is at 15 and 16.                                                                                                        |
| 114, 115                              | The calibration of the voltage. Over serial it is at 13 and 14.                                                                                                        |
| 0                                     | The model. Usually 0. After [the blue adapter](blue-adapter.md#writing-settings) wrote settings, it can be a number of that adapter, such as 46. So Revvia ignores it. |
| 13 to 16, 49, 50, 84, 101, 116 to 118 | 0 when read, and ignored when written                                                                                                                                  |

The controller ignores 112 to 115 in a write, but gives them back until it is restarted. So Revvia always writes the calibration that it read before.

- `55` after a write only says that the checksum was right. The controller stores the settings after that, and reading gives back what was written, stored or not, until it is restarted.
- When a frame of a write is missing, it doesn't answer and stores nothing. But it collects a write in the memory that it reads from. So until a restart, reading gives the new settings that arrived, together with the old ones. The same is true when it answers `AA`.

## Live values

The second frame of the request is the kind, the weak flux calibration, `AA`, the calibration of the voltage and of the current with the high byte first, and a checksum. **The controller uses this calibration at once.** With zeros, it measures 0 V. So Revvia only uses the one that it read from the same controller on the same connection.

The checksum is `DC`, combined by XOR with the 11 bytes after the first `AA AA`.

The answer has `09 55 AA AA` and 3 bytes without a meaning, then these 17, with the high byte first:

| Offset | Size |                                                                              |
| ------ | ---- | ---------------------------------------------------------------------------- |
| 0      | 2    | Voltage in 0.1 V, or the first value of the axes, no known unit              |
| 2      | 2    | Current in 0.1 A with a sign, or the second value of the axes, no known unit |
| 4      | 1    | Unknown                                                                      |
| 5      | 4    | Faults, a bit for each                                                       |
| 9      | 2    | Speed in rpm, with a sign                                                    |
| 11     | 1    | Temperature of the controller in °C, plus 50                                 |
| 12     | 1    | Temperature of the motor in °C, plus 50                                      |
| 13     | 2    | Unknown                                                                      |
| 15     | 1    | Gear in the lowest 2 bits, and other states                                  |
| 16     | 1    | Status                                                                       |

## What it sends by itself

The controller also sends its live values all the time, with extended IDs such as `10261022`. Revvia doesn't show these as the speed, because **the speed in them isn't always the one of the motor.** `10261022` has it in the bytes 2 and 3, and `100955A0` in 4 and 5, counting from 0. This comes from the programs:

- **Firmware 30:** always the rpm of the motor.
- **Firmware 94:** it depends on the port with the function "One-wire display". With variant U, it is the rpm. Without such a port, or with variant F, it is calculated for a motor with 16 pole pairs as rpm divided by about 1.19. Variant D does the same, but when the setting "Speedometer correction" isn't 0, it uses that instead.

A recording on a Sondors Metacycle with variant F fits: the live values had 1.19 times the rpm of these messages.

No message in firmware 94 or 30 sets the size of the wheel or the unit of the speed. The display decides that, see [below](#the-display).

Byte 1 of `10261022` has the gear and some switches. The table is from the program of firmware 94, and everything but low and high was also seen on a Sondors Metacycle:

| Bits | Meaning                                             |
| ---- | --------------------------------------------------- |
| `c0` | Gear: `00` low, `40` mid, `80` high, `c0` sport     |
| `30` | `00` park, `30` forward, `10` reverse, `20` neutral |
| `08` | The side stand is down                              |
| `04` | Cruise control is on                                |
| `02` | Brake                                               |
| `01` | Locked                                              |

**On another channel, these IDs move too.** In firmware 94, the function of port PD15 selects the [channel](blue-adapter.md#channels-a-to-h). Each channel after A takes 2 off `3FF` and `3FE`, and 16 (hexadecimal `10`) off the four IDs that the controller sends by itself. Channel B was tried on a Sondors Metacycle:

| Channel | Request and answer | By itself                                      |
| ------- | ------------------ | ---------------------------------------------- |
| A       | `3FF`, `3FE`       | `10261022`, `10261023`, `100855A0`, `100955A0` |
| B       | `3FD`, `3FC`       | `10261012`, `10261013`, `10085590`, `10095590` |

Reading, writing and restarting worked there as on channel A. The display no longer showed "P".

## The display

The display of the Sondors Metacycle sends the extended ID `1026105A` once a second. Bytes 0 and 1 are the odometer in km, with the low byte first, and byte 5 is the speed that it shows, in mph when it is set to mph. The message pauses while the settings of the display are open.

The wheel circumference and the choice of mph or km/h stay in the display. Changing them there changed nothing on the CAN bus.

## The battery

On the Sondors Metacycle, something sends the extended ID `10261051` every 0.1 seconds, even while the vehicle charges and the controller is silent. So it is probably the battery. Its byte 4, counting from 0, is a whole number that fell from 66 to 62 during a day of use while the resting voltage fell too, and rose while charging. The bars of the vehicle's display follow it. So Revvia shows it as the battery level in %. What the other bytes mean is mostly unknown.

**A silent CAN bus doesn't mean that the battery is disconnected.** That battery stops sending about 15 seconds after the last message of the controller or the charger. Turning the vehicle on or plugging in the charger wakes it. After it was disconnected and connected again, it stayed silent until the button of a battery activator was pressed or the charger was plugged in.

Revvia only uses a message with 8 bytes and a value up to 100, and shows nothing when the last one is older than 3 seconds. Another vehicle may use this ID for something else. Revvia never calculates a level from the voltage.

## Trying it on a desk

`tools/pretend_controller.py` plays this controller through a CANable 2 with its serial (slcan) firmware, or through Revvia CAN Bridge over USB, to try the other one. It says what it hears, and warns about messages that must never come. It needs Linux or macOS with Python, and a small bus: H to H, L to L, and 120 ohms at each end. **Nothing else may be on it, and never a vehicle.**

1. Start it: `python3 tools/pretend_controller.py`
2. Connect with Revvia through the other adapter. It shows the settings and live values.
3. Change one setting and write it. The program shows exactly this change, and Revvia says that it was stored.
4. Restart the controller when Revvia offers it. The setting is still there.
5. Begin a write, and disconnect at once. The write is complete, or nothing is stored.

## The blue Votol adapter at the same time

This is only needed to record what the Votol software does. Use a **passive splitter**: one plug, two sockets, nothing else inside. A USB hub doesn't work, because these wires don't carry USB here. Many splitters carry data to only one socket, so check it before, with nothing plugged in:

- All four contacts of the plug are connected straight through to the same contacts in **both** sockets. The two in the middle matter most: they are CAN.
- No contact is connected to another one.

The splitter's plug goes only into the vehicle. Leave the red and the black wire of the blue adapter insulated, as always.
