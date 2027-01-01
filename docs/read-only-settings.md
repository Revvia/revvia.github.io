# A controller that keeps no settings

You write settings, everything looks right, and after a restart the old values are back. Or one value, often the battery current, always stops at the same number. This page says why that happens, and how [Revvia can end it](#how-revvia-unlocks-it) without other firmware.

It is based on the program code of firmware 30 and 94 for EM controllers, which was read and partly run in a simulation, on [a video of a repair](https://www.youtube.com/watch?v=Y6rSq_TIzTU), and on a test with one Metacycle that has version 94: it was locked and unlocked on purpose. Other versions may be different.

## Which of the two is it?

Turn the vehicle off and on, connect, and read the settings. Before a restart, the controller shows what was sent, not what it stored, so that says nothing.

| After the restart                                                            | Reason         |
| ---------------------------------------------------------------------------- | -------------- |
| The brand is number 15, and the last changes or all of them are gone         | Factory mode   |
| Most values are kept, but a current or voltage limit is lower than you wrote | A hidden limit |

The original software shows brand 15 as `??-12`. In LD-EM, its box is hidden until you type `~~` into the error count field.

## Factory mode

Brand 15 is no brand. A write with it stores none of the settings. It only stores:

- the model
- hidden upper limits, taken from that write: overvoltage, battery (busbar) current, phase current, and flux weakening in sport mode

Firmware 94 also stores the 15 itself, and a normal write can't replace it any more. After every start it reports brand 15 again, programs send that back with the next write, and so that write stores nothing either. That is the whole "read-only" problem: nothing is broken or protected.

According to the code, a write with another brand, such as "common" (0), is stored, up to the hidden limits. But the 15 stays, so the brand has to be changed again before every write.

In firmware 94, an undervoltage of exactly 2.1 V also starts the factory mode for one write. That write stores the limits and **its brand**, but not the 2.1 V. So with the brand "common", it replaces the 15, and the controller is unlocked. Firmware 30 has no such exception. It would store the 2.1 V as the real limit, which hardly protects the battery.

## Hidden limits

Every normal write is cut to the limits that the last factory mode write stored. The sport current is cut to the one for the battery current. No message returns these limits, so no program can show them. Without any factory mode write, they are very high: 200 V and 1000 A.

They are there so that the maker of a vehicle can lock what the controller, battery and motor can take.

## How Revvia unlocks it

When a controller with brand 15 is read, Revvia says so and has a button for this. You only choose the new highest current. The other limits become the values that are set now, so you can't raise those later without another factory mode write.

After each write, Revvia restarts the controller, because only then it shows what it stored. The next step only comes when everything is as expected.

| Step    | What is written                                                                | Firmware like 94                                   | Firmware like 30                         |
| ------- | ------------------------------------------------------------------------------ | -------------------------------------------------- | ---------------------------------------- |
| 1       | All as it was read, with brand 15, and the new limit as charging current limit | Stores only the limits                             | Stores only the limits                   |
| 2       | All as it was read, with the brand "common"                                    | Stores the same settings again, and keeps the 15   | Replaces the 15. **Done**                |
| 2 again | The same                                                                       | The same                                           | Only if it stored nothing the first time |
| 3       | The same with the new limit and an undervoltage of 2.1 V                       | Stores the limits and the brand "common". **Done** | Should never get this                    |

- **Step 1 comes first** because the settings can be higher than the old hidden limits. Then step 2 would cut them.
- **Step 2 is there to tell the versions apart.** The version number doesn't help, see [the risks](#the-risks). It is done twice because a version 30 that did not store the first one, for whatever reason, looks like version 94. Nothing in its code explains such a loss, but nobody has read the boot program, which does the storing. Before step 3, the controller must have shown the brand "common" until the restart, and the 15 after it, both times.
- **What is left:** if version 30 doesn't store both times, step 3 does store the 2.1 V. And if step 1 isn't stored, nothing shows that, and step 2 cuts the settings to the old limits. Then Revvia stops and says that the settings are different. The backup has the old ones, but the old limits still cut them when they are written again. Nobody has tried a way back from there on a controller. Don't unlock it again before the settings are right, because the lower ones would become the new limits.
- **If a controller has 2.1 V after step 3,** the real undervoltage is the next thing that Revvia writes. If that fails, because the connection ends right there or the motor turns, the page for writing says that the undervoltage is wrong and offers the right one.
- **If it ends early otherwise,** such as when a plug comes out, the settings are the same as before, except when step 1 was lost as above. The backup is on the page for writing. After a restart and a comparison, it can be done again.
- **Before it starts,** the controller must have been restarted since the last write, because until then it can show settings that it didn't store.
- **It only works with an adapter that passes on everything:** the blue USB adapter, or one for the serial connector. The blue one [changes some values](blue-adapter.md#reading-settings) when they are unusual, like with every write. A phase current of 12450 or more is refused with it, because nobody can see then what the controller really has.

**Tested:** on 2027-01-01, a Metacycle with version 94 was locked on purpose, and Revvia unlocked it through the blue adapter. It took 4 writes and about 55 seconds. The settings were the same as before, except for the model number, which [the adapter makes up](blue-adapter.md#writing-settings). After that, another program wrote a new current, and it stayed after a restart by command. The new highest current was the same as before the lock, so raising it wasn't part of this test. Firmware 30, and what can go wrong on the way, were only tried in simulations: with a simulated controller, and the steps also with the program code of both versions. The code is in `src/controller/unlock.ts` and `unlock()` of `src/services/write.service.ts`.

## What the repair in the video does

| Step in the video                                          | What happens in the controller                                                                          |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Set a high battery and sport current, brand `??-12`, write | A factory mode write. The battery current becomes the new hidden limit, also for the sport current      |
| Brand "common", write, and again with brand 0              | Probably nothing useful: with firmware like 94, the stored 15 stays                                     |
| Install firmware 30                                        | The program is replaced. Settings, limits and the 15 are stored elsewhere and stay                      |
| Write, then `??-12`, then "common"                         | **This is the repair.** Firmware 30 stores the brand of every normal write, so "common" replaces the 15 |
| Install firmware 94                                        | Back to a newer program. It doesn't lock the controller again by itself                                 |
| Write with "common", restart, read                         | The settings are stored now, up to the new limits                                                       |

So in the video, only two things matter: a factory mode write with higher limits, and one normal write with another brand under a firmware that accepts it. Installing firmware alone changes neither the brand nor the limits.

In the video, 700 A was written for the sport current, and 550 A came back. That is the new hidden limit, from the battery current of the factory mode write.

## The risks

The first two are only about the way in the video.

- **Wrong firmware can make the controller unusable.** Firmware 30 and 94 call parts of the boot program at fixed places. With another boot program, they stop right at the start. People report an EM100 that no longer answered after it. The video is only about "/2" models with CAN bus.
- **An interrupted installation leaves the controller without a program.** Maybe it can be repeated, but that isn't certain.
- **The higher limits stay.** The limits for overvoltage and phase current also become whatever was on the screen. After that, nothing in the controller stops a current that is too high for it, the battery or the wires. The limits can only be lowered with another factory mode write.
- **Each write sends everything on the screen.** Wrong values for the throttle or the motor get stored too, and the motor can turn unexpectedly.
- **The version number doesn't help.** The video shows 2.32 before and after both installations. It comes from the [blue adapter](blue-adapter.md#reading-settings).

## What Revvia does

- It has no firmware and links to no firmware files. It can [upload one that you have](firmware.md).
- It warns before a write that may start the factory mode, and you have to wait 15 seconds before you can go on.
- It compares after a restart and says when the factory mode or a hidden limit is the likely reason.
- It [unlocks a controller](#how-revvia-unlocks-it) that keeps brand 15. It has nothing for a controller with another brand, where only a hidden limit is in the way.

If unlocking doesn't work, save a problem report and a backup of the settings, and ask the seller of the vehicle or of the controller for help. More about the firmware is in [Writing settings to the controller](writing.md#what-the-firmware-does).
