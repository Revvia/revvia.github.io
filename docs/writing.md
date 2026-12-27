# Writing settings to the controller

What is known about the messages that write settings, and what Revvia does with it. "Documented" is from the [protocol page](https://metacyclopedia.github.io/serial-protocol/), manuals or pages of Metacyclopedia. "Seen" is from reading the machine code of the original programs: EM_V3-40, V3-50, EMsport and the ones for Dongwei and Votol Vino, 14 in total. They all write in the same way. "Assumed" means that no source says it.

Nobody has written settings to a real controller with Revvia when this was written.

## Messages

Settings are 119 bytes, in 7 pages of 17 bytes. They are the same bytes that `LDGET` returns.

| Bytes | Request `P`              | Answer               |
| ----- | ------------------------ | -------------------- |
| 0-1   | `c9 14`                  | `c0 14`              |
| 2     | `02`                     | `0d`                 |
| 3     | `50` ("P")               | `50` ("P")           |
| 4     | Page, 1 to 7             | `4e` ("N")           |
| 5-21  | 17 bytes of settings     | Unknown              |
| 22    | XOR of the bytes 0 to 21 | XOR of bytes 0 to 21 |
| 23    | `0d`                     | `0d`                 |

- There is one answer after all 7 pages, not one for each. Documented, and seen in recordings of two people.
- What a controller answers when it refuses or can't store something: not known.

## What the original software does

All of this was seen in the programs.

1. It refuses when nothing was read before, when the motor turns, or during a firmware update.
2. It stops asking for live data.
3. It waits 100 ms before each page, and sends pages 1 to 7. It doesn't wait for answers in between.
4. It waits a moment for the answer. Without one, it sends all pages a second time.
5. It says that writing was successful, **also when there was no answer**. It doesn't read the settings back. So nobody can know from its message that something was stored.

It sends 0 for the bytes 84, 101 and 112 to 118. For the highest 4 bits of the first byte of every port, it sends whatever is in its memory.

The controller has to be restarted after writing. Documented.

## What Revvia does differently

- It reads twice right before writing, and refuses when these are different, or not what the user saw.
- It sends all bytes and bits that have no known meaning as they were read.
- It sends the pages only once. If that isn't enough, the user can write again after reading.
- It reads back, and only that decides if something was stored. The answer is extra information.
- It never sends `RESET`. The user turns the vehicle off and on.

## Assumptions

| Assumption                                                                           | Where it matters                                                                        |
| ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| When the controller stores is not known: after each page, or after the last one      | After an interrupted write, the app says that the controller may have all, some or none |
| `LDGET` may return what is in use, and not what is stored permanently                | The app asks to turn the vehicle off and on, and to compare again                       |
| The bytes 84, 101 and 112 to 118 are leftovers without a meaning                     | `LEFTOVERS` in `write-order.ts`. They are not compared                                  |
| The controller accepts pages 100 ms apart also through Bluetooth or a slow CAN cable | `timing` of `WriteService`                                                              |
| 3 seconds are enough for the answer                                                  | `timing` of `WriteService`. Without it, the app says that it wasn't confirmed           |
| Fault bit 9 means that storing failed. It is documented as "EEPROM writing"          | `MEMORY_FAULT` in `write-order.ts`. The app then never says that everything was stored  |

Some controllers don't accept every setting, such as the battery current. Then the value stays the same, and the app lists it.

## Without reading first

A wrong CAN ID can keep the controller from answering. For that, the user can send all settings of a file, or the last known ones, without reading. This also replaces the calibration and everything without a known meaning, and there is no new backup.
