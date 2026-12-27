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
- **Files:** Revvia writes what was read, or would be read. The original software saves what it would write, so byte 67 has the calibration, and byte 84 has it too, unless the user changed it before saving. When it opens a file, it takes byte 84 and ignores 67 (`447290`, `450ab0`). Revvia does the same with every file. So for a file that was saved by the original software after changing this value, both use the old one. Files that Revvia itself saved before it could write have the shown "Weak flux coefficient" at byte 67. If somebody changed it there, that change is ignored as well.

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
- Other tabs send nothing during a write. Two tabs can share a Bluetooth adapter, and a request in the middle of a page would destroy it. This needs Web Locks. In a browser without them, the page says that it can't stop the other tabs.
- It never sends `RESET`. The user turns the vehicle off and on.

## Assumptions

| Assumption                                                                                                                                                                                                                                                                                                   | Where it matters                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| When the controller stores is not known: after each page, or after the last one                                                                                                                                                                                                                              | After an interrupted write, the app says that the controller may have all, some or none                                                    |
| `LDGET` may return what is in use, and not what is stored permanently                                                                                                                                                                                                                                        | The app asks to turn the vehicle off and on, and to compare again                                                                          |
| The controller uses byte 67 of a write for the calibration that it returns at 84                                                                                                                                                                                                                             | `toWriteLayout()`. If not, comparing after a change of it finds that                                                                       |
| The bytes 112 to 118 are leftovers without a meaning                                                                                                                                                                                                                                                         | `NOT_COMPARED` in `write-order.ts`                                                                                                         |
| The controller accepts pages 100 ms apart also through Bluetooth or a slow CAN cable                                                                                                                                                                                                                         | `timing` of `WriteService`                                                                                                                 |
| 3 seconds are enough for the answer                                                                                                                                                                                                                                                                          | `timing` of `WriteService`. Without it, the app says that it wasn't confirmed                                                              |
| Fault bit 9 after a write may only mean that a restart is needed. The official list says "EEROM write". One author notes "(after paramwrite) -> Need RESET" in [VotolAIO](https://github.com/Ming2k8-Coder/VotolAIO), without saying where that is from. It is in none of the three known answers to a write | `MEMORY_FAULT` in `write-order.ts`, and `faultStays` in the record. Nothing is green with it, and it only counts as failed after a restart |
| Byte 101 has the CAN bus settings only in controllers that use them. An EM-100S has `71` there, which is probably left over from another page                                                                                                                                                                | `canText()`. The app says "probably", and sends it back as it was read                                                                     |
| Some seconds without an answer were probably a restart                                                                                                                                                                                                                                                       | `off` in the `timing` of `Presence`. The app says so, and shows the time                                                                   |

Some controllers don't accept every setting, such as the battery current. Then the value stays the same, and the app lists it.

## What is known about a controller

`src/controller/write-state.ts` has one record for each controller that was written to, not one for each write:

- **`wanted`** is what it should have. It starts with what was read before the first write. A write changes only what it was to change. A file also changes what it has in common with the controller, because the user wants the whole file. Then there are the user, who can keep what the controller has, and self-learning.
- **`now`** is what was read last. `fault` is what the controller said about its memory by then, and `faultStays` if it still said so after a restart. `isUnread` means that something was sent since then.
- **`base`** is what was read last while nothing was wrong, before the last write. It is always something that was really read. When the controller has exactly that again, nothing of the write is left, and `base` counts again.

`writeVerdict()` compares these, and nothing else decides what the app says. One comparison that finds everything right solves everything at once.

| Verdict     | When                                                                             | What is left to do                  |
| ----------- | -------------------------------------------------------------------------------- | ----------------------------------- |
| `unknown`   | Something was sent, and nothing was read back                                    | Compare                             |
| `partly`    | Something is not as it should be                                                 | Write it again, go back, or keep it |
| `memory`    | Everything is as it should be, but the controller reports fault 9                | Compare after a restart             |
| `failed`    | The same, and it was there after a restart                                       | Have it repaired                    |
| `unchecked` | Everything is as it should be, but the controller didn't say if it has the fault | Compare after a restart             |
| `stored`    | Everything is as it should be                                                    | The same                            |
| `old`       | Everything is as it was before the write                                         | The same                            |
| `kept`      | `stored`, and the same after a restart                                           | Nothing                             |
| `learned`   | Self-learning was on, and changed something at a restart                         | Set the port back                   |

The rules:

1. **Nothing is said that is better than what is known.** Only `stored` and `kept` are green, and only when everything that was to be written is what was read back. After the user kept what the controller has, or left out a part of a backup, the title says that instead. Nothing is green while self-learning is on, next to something that failed, or when it could not be stored on this device.
2. **`unknown`, `partly`, `memory` and `failed` stay open** until a comparison finds everything right, or the user keeps what the controller has. A fault can't be kept. Another write doesn't hide them. Closing the message only ends the reminders. The page asks about a closed one again before the next write, because it could be the same controller.
3. **A restart** is a silence of at least 7 seconds on a connection that stays open, seen by a page that is visible and awake, without a single byte (a controller that sends damaged answers isn't off; and it is only asked about every 6 seconds, so a shorter time can be a single lost answer), or the user says that there was one. A connection that ended, for any reason, a phone that slept and a hidden page are none. Then the task to compare stays. `src/controller/presence.ts` decides this.
4. **Which controller it is:** they have no number of their own, and two of the same kind look the same. It is certainly the same one as long as it goes on answering. After that, the page asks before it compares or writes, as long as anything is open or left to do for a controller that it knows. The answer is only for this connection. Without anything left to do, it counts as the same when it still has all the same settings. When it has others, writing treats it as a new one, and comparing asks. As long as the controller of a problem isn't the connected one, the page offers nothing to write for it.
5. **Going back is complete.** Settings that were read from this controller, and what it should have, are written with everything that is different: also the calibration, the CAN bus settings, and data without a known meaning. Dangerous parts are in the list and have to be confirmed. When the user leaves out the calibration or the CAN bus settings, the result says so and isn't green. A file from elsewhere, also a backup of another controller, leaves these out unless the user wants them, and never writes data without a known meaning after reading.
6. **An own backup** is only what was read from this controller. What was only sent isn't one. It can be written again completely, but data without a known meaning only when this controller had the same before.
7. **There is always a way out.** The model number is never written after reading. When it is different after a write, such as after the original software changed an unknown one to 5, everything else can still be written back, and the user can keep the number that the controller has. Settings of another model are otherwise refused, except right after a write without reading, which may have been the wrong file.
8. **Self-learning** only happens at a start. So a value only counts as found by it when it was as it should be in the reading before a restart, and is something new after it. A value that the controller refused or didn't keep stays a problem. So does one that changed when no restart was seen or confirmed, or when nothing was read between the write and the restart. The user can keep it.
9. **Closing and keeping** are only about what that tab shows. When the record has changed since, such as by a write in another tab, nothing happens, and the page shows what is known now. A write opens its record again, also when it breaks off.
10. **Storing:** the record is in `localStorage` before the first byte is sent, and otherwise nothing is sent. When a later change of it doesn't fit, old problems stay there, and an old success is removed, because it isn't known any more. The page says so.
11. **What can't be read is kept.** One damaged entry stays in the list as it is. When all of it can't be read, such as from a newer version of Revvia, nothing is stored over it, so nothing can be written. The page says so, and the user can put it aside. That moves it to another place, and deletes nothing.
12. **Fault 9 after a write** may be normal until the restart, or a real fault of the memory. Nobody can tell before the restart. So it is a warning, and the next step is to restart and to compare. Only when it is still there after that does the page say that storing failed.

## Without reading first

A wrong CAN ID can keep the controller from answering. For that, the user can send all settings of a file, or the last known ones, without reading. This also replaces the calibration, the CAN bus settings and the model number, and there is no backup.

The list only shows changes when it is known what the controller had: it was read during this connection, or the user said that it is the same one, and nothing was sent since. Otherwise the page says that it isn't known what changes, and shows all settings. Then every setting that can be dangerous has a warning, because each of them may be new.

Bits without a known meaning are sent as they were in the last known settings, and the page says so, unless this controller had the ones of the opened settings before. When nothing is known about it, everything of the file is sent, and the user has to confirm that. `approveBlindWrite()` in `write-order.ts` makes no order for anything else, whatever the page shows.

This is only for a controller that says nothing. It is offered while the controller is connected and doesn't answer. On the next connection it has to be chosen again. Right before sending, Revvia tries to read three times, and asks for live data. When anything arrives, nothing is sent:

- A message: the controller answers. Then the settings can be read, and the normal way stores them as a backup. When the live data says that the motor turns, that is the reason that is shown.
- Only bytes that are no message: the connection is bad, or the adapter repeats what is sent, as some adapters for a single wire do. Then nobody knows if the controller is silent. Revvia doesn't try to recognize such an echo, because a damaged one looks like an answer.

No answer after sending is normal here. So that is no error, and the page says what to do next.

## The first write

What a careful first write to a real controller looks like. Steps 1 and 2 don't need Revvia to write.

1. Read the settings with Revvia and save them as a file, on two devices. Open the original software, read, and compare "weak flux" on its advanced panel with "Weak flux coefficient" in Revvia. Both have to be the same number. If they aren't, stop: then what is known about this value is wrong, and nothing should be written.
2. If possible, change one harmless setting with the original software, while a recording or a serial monitor runs. Read before it, after it, and after a restart. This shows what byte 67 is after a write. It can't show which byte the controller uses, because the original software sends the same number at 67 and 84 then. Only a change of the calibration itself can prove that, for example from 10 to 11 with the original software: it sends 11 at byte 67 and 10 at byte 84, and the next reading shows which one counts. Without that, it stays open until step 7.
3. Lift the driven wheel, and keep the original software ready with the saved file. Change one harmless setting with Revvia, such as the soft start, and write it.
4. Save the problem report. If the page is green, or only reports fault 9, turn the vehicle off for 10 seconds and turn it on. The page asks if it is the same controller, and compares by itself after "Yes". If it didn't notice the restart, use "It Was Off and On, Compare". Otherwise do what the page says. Then save the settings as a file again, on the File tab of the controller page.
5. Compare the files from before and after, all 119 numbers. Only the changed setting, maybe line 68 (byte 67), and the last 7 lines may be different. Lines 85 (byte 84) and 102 (byte 101) must be the same.
6. Test the brakes and the throttle with the wheel off the ground. Write the old value back, and compare again.
7. Only after that, change a second setting, and later the calibration. If all of this worked, remove `write.untested` from the language file and the page, its line in `test/templates.test.ts`, and the sentences about it in `README.md` and at the top of this file.
