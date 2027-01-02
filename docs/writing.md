# Writing settings to the controller

What is known about the messages that write settings, and what Revvia does with it. "Documented" is from the [protocol page](https://metacyclopedia.github.io/serial-protocol/), manuals or pages of Metacyclopedia. "Seen" is from reading the machine code of the original programs: EM_V3-40, V3-50, EMsport and the ones for Dongwei and Votol Vino, 14 in total. They all write in the same way. "Assumed" means that no source says it.

Settings were first written to a real controller with Revvia on 2026-12-28, and it kept them.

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
- What a controller answers when it refuses or can't store something: not known. The blue adapter says `NE` when the controller refuses a write or doesn't answer, see [Writing settings](blue-adapter.md#writing-settings).

## Restarting the controller

Votol's apps restart the controller with one frame, `c9 14 02 52 45 53 45 54 00 ... 00 8a 0d` ("RESET"). It was read in their code. On 2026-12-31, Revvia restarted a real controller with it twice, a version 94 with the blue adapter.

- Some look for `c0 14 0d fe ef` and call it "the controller has restarted". In the firmware of seven controllers with a serial connection, the controller sends it at every start. With versions 30 and 94 for CAN bus, it wasn't found. There, the controller answers something, waits about 1 second, and only then restarts, so what the adapter makes of that may come too early. Until the restart, reading returns what was sent.
- Versions 30 and 94 only restart when nearly standing still, and a refusal gives no sign. Most others do it at any speed, and the drive is gone at once. One of them doesn't know the command.
- Versions 30 and 94 store a write right after the last page, whatever the throttle does. About 0.6 seconds later, with the speed 0 and the throttle released, they clear the fault of the write inside, but what is shown of it stays until the next start.
- **Fault bit 9** is set by a write in some, and a start clears it. A start of the drive also clears what is shown of it. **Many never set it**, so it is normal that it isn't there.
- **The proof is fault 9** in the live data right before `RESET`, and its absence after it while the motor stands still. In both restarts of the real controller, the fault was missing in the answer to the write, there about 2 seconds later, and gone in the first live data after `RESET`. A recording of the CAN bus showed the restart itself. If the fault never came, nothing is known about the restart. In the [unlock](read-only-settings.md#how-revvia-unlocks-it), there is one more proof: the controller shows other settings than right before `RESET`, because the factory mode stored none of those.
- **The answer to `RESET` is no proof,** and Revvia only notes it in the problem report. It can come before the restart, the blue adapter gives the same one when only the adapter restarts, and it gave none after `RESET`, see [what becomes of each command](blue-adapter.md#what-becomes-of-each-command).
- What is left: if a controller ignores `RESET` and somebody uses the throttle in the same seconds, the drive can clear the fault without a restart. So the page asks not to touch it, and live data with a turning motor ends the search without a proof.
- Don't decide anything by the version numbers. On CAN bus, the [blue adapter](blue-adapter.md#reading-settings) makes them.

After a write, `_restart()` in `WriteService` does this:

1. The settings were sent and read back, as without a restart. Wait 1 second, like Votol's apps do in self-learning.
2. Read, and ask for live data. If the motor turns, or without an answer, nothing is sent, and the page says that it was not restarted.
3. Send `RESET`, once. Nothing sends it again by itself, or the settings.
4. Wait 4 seconds, like Votol's apps. If fault 9 was there, look if it is gone, up to 4 times, 2 seconds apart. A motor that turns ends this without a proof.
5. Read twice and compare. With the proof, this counts as after a restart. After an unconfirmed write (`mixed`), that also needs the answer to `RESET`. Without it, matching settings are enough (`isUnproven`, the verdict `unproven`), and the page doesn't mention it. Only when fault 9 is still there, which shows that it did not restart, the page asks to turn the vehicle off and on. The same when nobody sent `RESET`, such as after "Done". After that, there is nothing to compare or to say: when the controller was silent since then, the page stops asking for it. Other values than the wanted ones are judged as before a restart, except when it had the new settings and has the old ones again: only a restart does that. With Revvia CAN Bridge, the answer to `RESET` comes from the controller itself, so it also ends the verdict `mixed`.

**"Require proof of a restart"** in the App Settings is off at first. With it, everything stays as before a restart when there is no proof, and the user turns the vehicle off and on. "Check Anyway" then compares once more, and when everything matches, that is enough.

The app doesn't restart it when a port is set to self-learning, because the motor may turn at the next start, or when the settings may start the factory mode, except in the [unlock](read-only-settings.md#how-revvia-unlocks-it). That is about the settings before the write, the new ones, and everything in the record of this controller. A write can hide what is still stored, so the record remembers it (`isByHand`) until a restart was proven or the user said that there was one. `mayRestart()` in `write-plan.ts` decides this. Also not after a write without reading first. For all of these, the user turns the vehicle off and on.

With "Let me decide" in the App Settings, a dialog after the write offers "Restart", which does the steps above, "Check", which only reads and compares, and "Done", which leaves everything as it is.

**"Restart the Controller" on the Dangerous tab** is for a restart at any time (`RestartService`). If a write waits for one, it does the steps above, which need live data unless the controller was already silent and the user said yes. Otherwise it reads, asks for live data, refuses when the motor turns, sends `RESET` once, waits 4 seconds and reads again. Nothing says if the controller restarted, because there is no proof without fault 9. It asks first when self-learning may be on, also when only the record of a write says so, and when the controller is silent or sends no live data, also when it only finds that out while checking the motor. After a yes, such a controller gets `RESET` without knowing if the motor turns, unless live data arrived while the question was open. Restarting the blue adapter takes longer than the silence after which Revvia can't be sure that it is the same controller, so it may ask that after a write.

Some bytes can change at a restart without a mistake: byte 51 bit 5 with automatic voltage detection, and byte 101, which has a leftover of the last message in some controllers. They are compared, so the page may list them.

## Two layouts

The calibration for flux weakening ("weak flux", 弱磁系数值) is read from one place and written to another. This was seen in all programs, and found twice, independently. The addresses are from EM_V3-40.

| Byte    | When reading                                                                                                                              | When writing                                                                      |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| 67      | Unknown. It is copied, but never shown or used. One controller has 3 there                                                                | The calibration, from the input field 1012 (`45033d` to `450391`)                 |
| 84      | The calibration. It goes to the input field 1012 (`4519f7`, `445791`, `44a37f`), and into every `SHOW` (`445080`)                         | As it was read. After the user changed the field, this is still the **old** value |
| 101     | CAN bus settings: bits 0-3 are the channel, A to H. Bits 4-5 are the speed: 1M, 500k, 250k, 125k. Bit 7 is automatic (`451b57`, `4456be`) | As it was read                                                                    |
| 112-118 | Leftovers from the memory of the controller                                                                                               | As they were read                                                                 |

The protocol page has the calibration at byte 67, and says that `SHOW` has byte 33. Both are only right by chance, because the values are often the same.

In Revvia, all settings are in the layout for reading: on the screen, in files, in backups and when comparing. `toWriteLayout()` in `src/controller/write-layout.ts` is the only conversion, and only `WriteOrder` calls it, for every kind of write. It does the same as the original software, also with the old value at 84. When the old one isn't known, both get the new one.

- **Compared after a write:** the calibration has to be back at byte 84, with the new value.
- **Not compared:** byte 67 and 112 to 118. What byte 67 is after a write isn't known, so the problem report has what it was, what was sent, and what it is.
- **Files:** Revvia writes what was read, or would be read. The original software saves what it would write, so byte 67 has the calibration, and byte 84 has it too, unless the user changed it before saving. When it opens a file, it takes byte 84 and ignores 67 (`447290`, `450ab0`). Revvia does the same with every file. So for a file that was saved by the original software after changing this value, both use the old one. Files that Revvia itself saved before it could write have the shown "Flux weakening coefficient" at byte 67. If somebody changed it there, that change is ignored as well.

## What the original software does

All of this was seen in the programs.

1. It refuses when nothing was read before, when the motor turns, or during a firmware update. On the tab for live data, it does nothing and says nothing.
2. It stops asking for live data.
3. It waits 100 ms before each page, and sends pages 1 to 7. It doesn't wait for answers in between.
4. It waits a moment for the answer. Without one, it sends all pages a second time.
5. It says that writing was successful, **also when there was no answer**. It doesn't read the settings back. So nobody can know from its message that something was stored.

It changes a few things that nobody asked for with **every** write, because it fills the pages from its input fields:

- The highest 4 bits of the first byte of every port (68, 70 to 82, 85 and 87 to 99) are always `c`. That is a mistake in the program, not a value. For example, byte 82 (PC15) becomes `c8` instead of `58`.
- Bits 0 to 2 of byte 46 and bit 7 of byte 51 are always 0. EMsport and V3-sport-9 also invert bit 7 of byte 46 with every write.
- A model that it doesn't know becomes 5 (EM-30S).
- Bytes 52 and 53 are rounded to a whole percentage.
- Byte 67 gets the calibration, see [above](#two-layouts).

So writing one setting with it isn't harmless, and writing a saved file with it doesn't bring back exactly what was there. A file that it saved shows what it would write, not what it read: it has these changes already. Only a file from Revvia, or a recording, shows what the controller had.

It writes with any fault. For a wrong CAN ID, it has an option "CAN" with a channel and a speed. With that, it looks for the controller there. So this can help when Revvia gets no answer, with the changes above.

The controller has to be restarted after writing. Documented.

## What Revvia does differently

- It reads twice right before writing, and refuses when these are different, or not what the user saw.
- It sends all bytes and bits that have no known meaning as they were read. That includes the highest bits of the ports, such as PC15 at byte 82.
- It sends the pages only once. If that isn't enough, the user can write again after reading.
- It reads back, and only that decides if something was stored. The answer is extra information.
- It refuses with the faults 5, 8, 9 and 23, unless the user confirms them by name. No source asks for that. It is Revvia's own choice, because the controller says then that it, its memory or the motor can't be trusted. Fault 9 needs no answer when the last write of Revvia is the reason for it.
- A write has one page with the list of changes and one button. Only what is risky has a box to tick, unless the user confirmed the same change when it was made, and only the factory mode has one more question. The page shows the last result or what is written next, never both. A result with nothing left to do is gone after the page is left.
- Other tabs send nothing during a write. Two tabs can share a Bluetooth adapter, and a request in the middle of a page would destroy it. This needs Web Locks. In a browser without them, the page says that it can't stop the other tabs.
- It can [restart the controller](#restarting-the-controller) after a write and compare again. The original software only does that with a button.

## Assumptions

| Assumption                                                                                                                                    | Where it matters                                                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| When the controller stores is not known: after each page, or after the last one                                                               | After an interrupted write, the app says that the controller may have all, some or none                                |
| `LDGET` may return what is in use, and not what is stored permanently                                                                         | The app asks to turn the vehicle off and on, and to compare again                                                      |
| The controller uses byte 67 of a write for the calibration that it returns at 84                                                              | `toWriteLayout()`. If not, comparing after a change of it finds that                                                   |
| The bytes 112 to 118 are leftovers without a meaning                                                                                          | `NOT_COMPARED` in `write-order.ts`                                                                                     |
| `RESET` restarts the controller through every adapter, and the connection survives it                                                         | `_restart()` of `WriteService`. If not, the user turns the vehicle off and on                                          |
| The controller accepts pages 100 ms apart also through Bluetooth or a slow CAN adapter                                                        | `timing` of `WriteService`                                                                                             |
| 3 seconds are enough for the answer                                                                                                           | `timing` of `WriteService`. Without it, the app says that it wasn't confirmed                                          |
| Fault bit 9 after a write is normal, see [below](#what-the-firmware-does)                                                                     | `MEMORY_FAULT` in `write-order.ts`, `isWaiting()` and `faultStays` in `write-state.ts`. It only counts after a restart |
| Byte 101 has the CAN bus settings only in controllers that use them. An EM-100S has `71` there, which is probably left over from another page | `canText()`. The app says "probably", and sends it back as it was read                                                 |

Some controllers don't accept every setting, such as the battery current. Then the value stays the same, and the app lists it.

## What the firmware does

This was read in the program code of versions 30 and 94 for the EM controllers. It was not tried with a controller, and other versions may be different.

- **Every write sets fault bit 9** in these two versions, but [not in many others](#restarting-the-controller), and a normal start clears it. So do storing the calibration and self-learning. Nothing in the code checks if storing worked, so before a restart, the bit says nothing. After one, it isn't expected. A start without valid settings also sets it, so something may be wrong with the stored settings, but the reason isn't known.
- **Reading back before a restart returns what was sent**, not what was stored.
- **Factory mode:** when the brand (the high half of byte 1) is 15, or in version 94 the undervoltage is exactly 2.1 V, none of the settings are stored. Version 30 stores 2.1 V as the real undervoltage, which hardly protects the battery. In the factory mode, only the model and hidden upper limits for the overvoltage, the busbar current, the phase current and the flux weakening in sport mode (bytes 22 and 23) are, taken from that write. Version 94 also stores the brand 15, and another brand doesn't remove it. After that, every write that has the 15 is one, too. This is the known "read-only" fault, and [Revvia can end it](read-only-settings.md#how-revvia-unlocks-it). That is the only time that it starts the factory mode or restarts a controller in it by itself.
- **Hidden limits:** other writes are cut to these limits. The sport current is cut to the one of the busbar. No message returns them.
- **Weak flux and calibration in `SHOW`** are used at once, the weak flux when axis values were asked for before. So live data after a write must have the new ones. Sending a page forgets the calibration, and nothing asks for live data until the settings were read again.
- **A write while the motor turns** isn't refused. It is used at once, and cuts the drive.

Revvia doesn't refuse the factory mode, because other controllers may use these numbers as normal values. It asks with a warning, and the button to go on can only be used after 15 seconds. `checkFactory()` in `write-order.ts` lets such a write pass only when exactly these settings were confirmed.

## What is known about a controller

`src/controller/write-state.ts` has one record for each controller that was written to, not one for each write:

- **`wanted`** is what it should have. It starts with what was read before the first write. A write changes only what it was to change. A file also changes what it has in common with the controller, because the user wants the whole file. Then there are the user, who can keep what the controller has, and self-learning.
- **`now`** is what was read last. `fault` is what the controller said about its memory by then, and `faultStays` if it still said so after a restart. `isUnread` means that something was sent since then.
- **`base`** is what was read last while nothing was wrong, before the last write. It is always something that was really read. When the controller has exactly that again, nothing of the write is left, and `base` counts again.

`writeVerdict()` compares these, and nothing else decides what the app says. One comparison that finds everything right solves everything at once.

| Verdict     | When                                                                             | What is left to do                        |
| ----------- | -------------------------------------------------------------------------------- | ----------------------------------------- |
| `unknown`   | Something was sent, and nothing was read back                                    | Compare                                   |
| `partly`    | A setting is not as it should be, after a restart or an interrupted write        | Write it again, go back, or keep it       |
| `otherData` | The same, but only data without a known meaning, or byte 101                     | Keep it, or go back                       |
| `memory`    | Before a restart: something is different, or the controller reports fault 9      | Compare after a restart                   |
| `failed`    | Everything is as it should be, but fault 9 is there after a restart              | Have it repaired                          |
| `mixed`     | A write over the CAN bus was not confirmed, and there was no restart since       | Restart, then compare                     |
| `unchecked` | Everything is as it should be, but the controller didn't say if it has the fault | Compare after a restart                   |
| `stored`    | Everything is as it should be                                                    | The same                                  |
| `unproven`  | Everything is as it should be, without a proof of a restart, and that is enough  | Nothing, or a restart if fault 9 stays    |
| `old`       | The same as before the write. After a restart, without the fault                 | Compare after a restart, then write again |
| `kept`      | `stored`, after a restart                                                        | Nothing                                   |
| `learned`   | Self-learning was on, and changed something at a restart                         | Set the port back                         |

The rules:

1. **Nothing is said that is better than what is known.** Only `kept` and `unproven` without fault 9 are green. The second one only says that the settings are in the controller, not that it kept them. Both are only green when everything that was to be written is what was read back. After the user kept what the controller has, or a part of the opened settings was not written, the title says that instead. The same when everything is as it was before an earlier write: it isn't called new. Nothing else is green before a restart, and nothing is while self-learning is on, next to something that failed, or when it could not be stored on this device.
2. **Every complete reading counts**, whatever it was for: after connecting, for the live data, before a write or to compare. When it isn't what was read last from this controller, nothing stays green, and the page asks about it. A write that finds such a difference stores it, shows it, and sends nothing. So nothing that is different is ever taken as agreed. Closing the message before a restart was compared doesn't end this: when a later reading is different, the page for writing asks about that one, and nothing is written before the answer.
3. **`unknown`, `partly`, `memory`, `mixed` and `failed` stay open** until a comparison finds everything right, or the user keeps what the controller has. A fault can't be kept. Another write doesn't hide them. Closing the message only ends the reminders. The page asks about a closed one again before the next write, because it could be the same controller.
4. **A restart** is only what the user says, or what Revvia did itself and [has a proof of](#restarting-the-controller). A silence can be a restart, a bad connection, or another controller, and a short restart isn't seen at all. So the page never guesses. When it asks which controller it is, it also asks if it was off, before anything is compared. It has three answers: the same one and it was off, the same one and it was not, or another one. There is also a button for a restart that the page didn't notice. All of that is only with "Require proof of a restart", after an unconfirmed write (`mixed`), because a mix is different too, and when the app may not restart this controller by itself (`mayRestart()`), because it can have something else stored than it shows. Otherwise, the question is only which controller it is, and what is different then is taken as what it has after a restart. It is only asked when something is different or still open.
5. **Which controller it is:** they have no number of their own, and two of the same kind look the same. It is certainly the same one as long as it goes on answering. `src/controller/presence.ts` decides this: 3 seconds without an answer are too long, and so are a connection that ended and a phone that slept. After that, the page asks before it compares or writes, as long as anything is open or left to do for a controller that it knows. It asks once, also while the live data is stopped, and the answer is only for this connection. Without anything left to do, it counts as the same when it still has all the same settings. When it has others, the page asks. After an answer, the page still says that it may be another controller, when something is different that was right before, or that has neither the old nor the new value. As long as the controller of a problem isn't the connected one, the page offers nothing to write for it. "It Is the Same After All" is never the highlighted button then, and it asks once more.
6. **Going back is complete.** Settings that were read from this controller, and what it should have, are written with everything that is different: also the calibration, the CAN bus settings, the version numbers, and data without a known meaning. Only the model number stays. When it is different, the page names it, and doesn't say that everything is as before. Dangerous parts are in the list and have to be confirmed. What the blue adapter [makes up](blue-adapter.md#reading-settings), the version numbers and the CAN bus settings, is no difference, and is never written over what the controller has. While that adapter is connected, those of a file stay out too. The adapter is recognized by the model, the versions and the CAN bus settings together, so a difference in these isn't noticed for a controller that really has the same four numbers. When the user leaves out the calibration or the CAN bus settings, the result says so and isn't green. A file from elsewhere, also a backup of another controller, leaves these out unless the user wants them, and never writes data without a known meaning after reading. The model and version numbers of it are not written after reading either. When they are different, the result names them, and isn't green.
7. **An own backup** is only what was read from this controller. What was only sent isn't one. It can be written again completely, but data without a known meaning only when this controller had the same before.
8. **There is always a way out.** The model number is never written after reading. When it is different after a write, such as after the original software changed an unknown one to 5, everything else can still be written back, and the user can keep the number that the controller has. When writing again would not help, the page says to stop and to save the problem report, highlights that, and names keeping what the controller has as the other way. That is so when the same value was not kept twice, and after the first time for "Flux weakening coefficient" and the version numbers. It is also so when the controller still reports fault 9 after a restart, when the factory mode may be the reason, and when only values with hidden limits came back lower than they were sent. The page says which. `isInVain()` decides this. Settings of another model are otherwise refused, except right after a write without reading, which may have been the wrong file.
9. **Self-learning** only happens at a start. So a value only counts as found by it when it was as it should be in the reading before, the user said that the controller was off, and it is something new after it. Otherwise, when a value that self-learning finds is different and self-learning was on, nobody knows if it was learned. The page says so, highlights nothing, and lets the user choose between keeping it and writing the old one again. This stays so after the port was set back.
10. **Closing and keeping** are only about what that tab shows. When the record has changed since, such as by a write in another tab, nothing happens, and the page shows what is known now. A write opens its record again, also when it breaks off.
11. **Storing:** first the backup and then the record are in `localStorage` before the first byte is sent, and otherwise nothing is sent. When a later change of it doesn't fit, old problems stay there, and an old success is removed, because it isn't known any more. The page says so.
12. **What can't be read is kept.** One damaged entry stays in the list as it is. When all of it can't be read, such as from a newer version of Revvia, nothing is stored over it, so nothing can be written. The page says so, and the user can put it aside. That moves it to another place, and deletes nothing.
13. **Nothing is judged before a restart.** Until then, a difference or fault 9 says nothing, and a reading that is right doesn't either. So the page doesn't say that something failed, and doesn't advise to write again, to stop or to repair. The only next step is to turn it off, give it a few seconds, turn it on, and compare. `isWaiting()` decides this. The exception is a write that broke off, when the controller reports no fault: then the pages that weren't sent are the reason, and they can be written again. When fault 9 is still there after a restart, the page says that the settings may not be stored. From then on, it doesn't advise to write anything, also when the controller has its old settings again.

## Without reading first

A wrong CAN ID can keep the controller from answering. For that, the user can send all settings of a file, or the last known ones, without reading. This also replaces the calibration, the CAN bus settings and the model number, and there is no backup.

The list only shows changes when it is known what the controller had: the user said that it is one that is known, and nothing was sent since it was read. What was read before the silence doesn't count, because the adapter can be on another controller by now. Otherwise the page says that it isn't known what changes, and shows all settings. Then every setting that can be dangerous has a warning, because each of them may be new. Those are first in the list, and each explanation is there once. The changes that the user made on the page are marked, and never folded away.

Bits without a known meaning are sent as they were in the last known settings, and the page says so, unless this controller had the ones of the opened settings before. When nothing is known about it, everything of the file is sent, and the user has to confirm that. Data without a known meaning isn't in the list, so it is named next to a box of its own. `approveBlindWrite()` in `write-order.ts` makes no order for anything else, whatever the page shows.

This is only for a controller that says nothing. It is offered while the controller is connected and doesn't answer. On the next connection it has to be chosen again. Right before sending, Revvia tries to read three times, and asks for live data. When anything arrives, nothing is sent:

- A message: the controller answers. Then the settings can be read, and the normal way stores them as a backup. When the live data says that the motor turns, that is the reason that is shown.
- Only bytes that are no message: the connection is bad, or the adapter repeats what is sent, as some adapters for a single wire do. Then nobody knows if the controller is silent. Revvia doesn't try to recognize such an echo, because a damaged one looks like an answer.

No answer after sending is normal here. So that is no error, and the page says what to do next.

## The first write

What a careful first write to a real controller looks like. Use only Revvia for writing. The original software is neither a harmless first step nor a safe way back, because it [changes other bytes with every write](#what-the-original-software-does).

1. Read the settings with Revvia and save them as a file, on two devices. This is the backup. Open the original software, only read, and compare "weak flux" on its advanced panel with "Flux weakening coefficient" in Revvia. Both have to be the same number. If they aren't, stop: then what is known about this value is wrong, and nothing should be written. A file that was saved with it shows what it would write, so it is different from the one of Revvia in the bytes that are listed above. That is no fault of the controller.
2. If possible, record the bus or the serial line from now on.
3. In the App Settings, choose "Let me decide" for "After writing settings", so that the restart is a step of its own. Change one harmless setting with Revvia, such as the soft start, and write it.
4. Choose "Done". Save the problem report, on the File tab of the controller page. Then turn the vehicle off, give it a few seconds, and turn it on, whatever else the page shows. The page asks which controller it is. Answer "The Same One, It Was Off", and it compares by itself. If it didn't notice the restart, use "It Was Off and On, Compare". Then do what the page says, and save the settings as a file again, on the File tab of the controller page.
5. Compare the files from before and after, all 119 numbers. Only the changed setting, maybe line 68 (byte 67), and the last 7 lines may be different. Lines 83 (byte 82), 85 (byte 84) and 102 (byte 101) must be the same.
6. Write the old value back, and compare again. If something is wrong, write the backup of Revvia back with Revvia.
7. Only after that, change a second setting, and use "Restart" in the dialog. The problem report has `restart seen`, `fault before` and `answer`. Look when `0d fe ef` arrived, and if the connection stayed. Then change the calibration, for example from 10 to 11, compare, and write 10 again. This is the only proof for the [two layouts](#two-layouts): Revvia sends 11 at byte 67 and 10 at byte 84, and the next reading shows which one counts. If the value doesn't change, don't write it again: then what is known about it is wrong. Save the problem report and stop. The same is true for every other value that doesn't change after a second try.
