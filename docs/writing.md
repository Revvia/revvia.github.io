# Writing settings to the controller

What is known about the messages that write settings, and what Revvia does with it. "Documented" is from the [protocol page](https://metacyclopedia.github.io/serial-protocol/), manuals or pages of Metacyclopedia. "Seen" is from reading the machine code of the original programs: EM_V3-40, V3-50, EMsport and the ones for Dongwei and Votol Vino, 14 in total. They all write in the same way. "Assumed" means that no source says it.

Nobody has written settings to a real controller with Revvia when this was written.

## Messages

Settings are 119 bytes, in 7 pages of 17 bytes. They are at the same places as in the answer to `LDGET`, except one, see [below](#two-layouts).

| Bytes | Request `P`              | Answer               |
| ----- | ------------------------ | -------------------- |
| 0-1   | `c9 14`                  | `c0 14`              |
| 2     | `02`                     | `0d`                 |
| 3     | `50` ("P")               | `50` ("P")           |
| 4     | Page, 1 to 7             | `4e` ("N")           |
| 5-21  | 17 bytes of settings     | Probably live data   |
| 22    | XOR of the bytes 0 to 21 | XOR of bytes 0 to 21 |
| 23    | `0d`                     | `0d`                 |

- There is one answer after all 7 pages, not one for each. Documented, and seen in recordings of two people.
- The answer has the same layout as the one to `SHOW`: the known ones make sense that way. So a fault in it is used, but the absence of one proves nothing.
- It is not known if page 7 alone is enough for the answer. So it doesn't prove that all pages arrived.
- The original programs also accept `0d 45 31` and `0d 45 32` ("E1", "E2") as live data. Their meaning is unknown, and Revvia ignores them.
- What a controller answers when it refuses or can't store something: not known.

## Two layouts

The calibration for flux weakening ("weak flux", 弱磁系数值) is read from one place and written to another. This was seen in all programs, and found twice, independently. The addresses are from EM_V3-40.

| Byte    | When reading                                                                                                                              | When writing                                                                      |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| 67      | Unknown. It is copied, but never shown or used. A Metacycle has 3 there                                                                   | The calibration, from the input field 1012 (`45033d` to `450391`)                 |
| 84      | The calibration. It goes to the input field 1012 (`4519f7`, `445791`, `44a37f`), and into every `SHOW` (`445080`)                         | As it was read. After the user changed the field, this is still the **old** value |
| 101     | CAN bus settings: bits 0-3 are the channel, A to H. Bits 4-5 are the speed: 1M, 500k, 250k, 125k. Bit 7 is automatic (`451b57`, `4456be`) | As it was read                                                                    |
| 112-118 | Leftovers from the memory of the controller                                                                                               | As they were read                                                                 |

The protocol page has the calibration at byte 67, and says that `SHOW` has byte 33. Both are only right by chance, because the values are often the same.

In Revvia, all settings are in the layout for reading: on the screen, in files, in backups and when comparing. `toWriteLayout()` in `src/controller/write-layout.ts` is the only conversion, and only `WriteOrder` calls it, for every kind of write. It does the same as the original software, also with the old value at 84. When the old one isn't known, both get the new one.

- **Compared after a write:** the calibration has to be back at byte 84, with the new value.
- **Not compared:** byte 67 and 112 to 118. What byte 67 is after a write isn't known, so the problem report has what it was, what was sent, and what it is.
- **Files:** Revvia writes what was read, or would be read. The original software saves what it would write, so byte 67 has the calibration, and byte 84 has it too, unless the user changed it before saving. When it opens a file, it takes byte 84 and ignores 67 (`447290`, `450ab0`). Revvia does the same with every file. So for a file that was saved by the original software after changing this value, both use the old one.

## What the original software does

All of this was seen in the programs.

1. It refuses when nothing was read before, when the motor turns, or during a firmware update. On the tab for live data, it does nothing and says nothing.
2. It stops asking for live data.
3. It waits 100 ms before each page, and sends pages 1 to 7. It doesn't wait for answers in between.
4. It waits a moment for the answer. Without one, it sends all pages a second time.
5. It says that writing was successful, **also when there was no answer**. It doesn't read the settings back. So nobody can know from its message that something was stored.

It changes a few things that nobody asked for, because it fills the pages from its input fields:

- The highest 4 bits of the first byte of every port are always `c`. That is a mistake in the program, not a value.
- Bits 0 to 2 of byte 46 and bit 7 of byte 51 are always 0. EMsport and V3-sport-9 also invert bit 7 of byte 46 with every write.
- A model that it doesn't know becomes 5 (EM-30S).
- Bytes 52 and 53 are rounded to a whole percentage.

It writes with any fault. For a wrong CAN ID, it has an option "CAN" with a channel and a speed. With that, it looks for the controller there. So this can be a way back when Revvia gets no answer.

The controller has to be restarted after writing. Documented.

## What Revvia does differently

- It reads twice right before writing, and refuses when these are different, or not what the user saw.
- It sends all bytes and bits that have no known meaning as they were read. One port of a Metacycle (PC15) has `5` in its highest bits, and the original software writes `c`.
- It sends the pages only once. If that isn't enough, the user can write again after reading.
- It reads back, and only that decides if something was stored. The answer is extra information.
- It refuses with the faults 5, 8, 9 and 23, unless the user confirms them by name. No source asks for that. It is Revvia's own choice, because the controller says then that it, its memory or the motor can't be trusted.
- Other tabs send nothing during a write. Two tabs can share a Bluetooth adapter, and a request in the middle of a page would destroy it.
- It never sends `RESET`. The user turns the vehicle off and on.

## Assumptions

| Assumption                                                                           | Where it matters                                                                        |
| ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| When the controller stores is not known: after each page, or after the last one      | After an interrupted write, the app says that the controller may have all, some or none |
| `LDGET` may return what is in use, and not what is stored permanently                | The app asks to turn the vehicle off and on, and to compare again                       |
| The controller uses byte 67 of a write for the calibration that it returns at 84     | `toWriteLayout()`. If not, comparing after a change of it finds that                    |
| The bytes 112 to 118 are leftovers without a meaning                                 | `NOT_COMPARED` in `write-order.ts`                                                      |
| The controller accepts pages 100 ms apart also through Bluetooth or a slow CAN cable | `timing` of `WriteService`                                                              |
| 3 seconds are enough for the answer                                                  | `timing` of `WriteService`. Without it, the app says that it wasn't confirmed           |
| Fault bit 9 means that storing failed. It is documented as "EEPROM writing"          | `MEMORY_FAULT` in `write-order.ts`. With it, or when it isn't known, nothing is green   |
| Some seconds without an answer were probably a restart                               | `gone` in the `timing` of `WriteService`. The app says it, and asks if that was so      |

Some controllers don't accept every setting, such as the battery current. Then the value stays the same, and the app lists it.

## After a write

`WriteJournal` stores what was there, what was sent, and the last comparison. `writeVerdict()` in `src/controller/write-verdict.ts` works out from only that what the app says. So it is the same after a reload, and there is no other place that can say something else.

| Verdict     | When                                                                                    | Until when it is shown                 |
| ----------- | --------------------------------------------------------------------------------------- | -------------------------------------- |
| `unknown`   | Something was sent, and nothing was read back                                           | Compared, closed, or solved by a write |
| `partly`    | Something is different                                                                  | The same                               |
| `other`     | Settings are different that were not written, some time later. Maybe another controller | The same                               |
| `memory`    | Everything is as sent, but the controller reports a memory fault                        | The same                               |
| `unchecked` | Everything is as sent, but the controller didn't say if it has a memory fault           | Compared after a restart, or closed    |
| `stored`    | Everything is as sent                                                                   | Compared after a restart, or closed    |
| `old`       | Everything is as before the write                                                       | Compared after a restart, or closed    |
| `kept`      | `stored`, and the same after the controller was gone for some seconds                   | Closed. Other pages don't mention it   |
| `learned`   | Self-learning was on, and only what it finds out is different                           | The port is set back                   |

Only `stored` and `kept` are green, and not while self-learning is on or right after something failed.

When the controller doesn't take a value, the user can keep what it has instead. From then on that is what is compared, and the page always names these settings.

## Without reading first

A wrong CAN ID can keep the controller from answering. For that, the user can send all settings of a file, or the last known ones, without reading. This also replaces the calibration, the CAN bus settings and everything without a known meaning, and there is no backup.

This is only for a controller that says nothing. It is offered while the controller is connected and doesn't answer, and not on the next connection. Right before sending, Revvia tries to read three times, and asks for live data. When anything arrives, whatever it is, nothing is sent. Then the settings can be read, and the normal way stores them as a backup. When the live data says that the motor turns, that is the reason that is shown.

## The first write

What a careful first write to a real controller looks like. Steps 1 and 2 don't need Revvia to write.

1. Read the settings with Revvia and save them as a file, on two devices. Open the original software, read, and compare "weak flux" on its advanced panel with "Weak flux coefficient" in Revvia. Both have to be the same number.
2. If possible, change one harmless setting with the original software, while a recording or a serial monitor runs. Read before it, after it, and after a restart. This shows if byte 67 of the write comes back as byte 84, and what byte 67 is then.
3. Lift the driven wheel, and keep the original software ready with the saved file. Change one harmless setting with Revvia, such as the soft start, and write it.
4. Whatever the page says, save the problem report. Then turn the vehicle off for 10 seconds, turn it on, and compare.
5. Compare the files from before and after, all 119 numbers. Only the changed setting, maybe line 68 (byte 67), and the last 7 lines may be different. Lines 85 (byte 84) and 102 (byte 101) must be the same.
6. Test the brakes and the throttle with the wheel off the ground. Write the old value back, and compare again.
7. Only after that, change a second setting, and later the calibration. If all of this worked, remove `write.untested` from the language file and the page.
