# A controller that keeps no settings

You write settings, everything looks right, and after a restart the old values are back. Or one value, often the battery current, always stops at the same number. This page says why that happens, and what the known repair does inside the controller.

It is based on the program code of firmware 30 and 94 for EM controllers, which was read and partly run in a simulation, and on [a video of the repair](https://www.youtube.com/watch?v=Y6rSq_TIzTU). Revvia's authors have not done this repair. Other versions may be different.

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
- hidden upper limits, taken from that write: overvoltage, battery (busbar) current, phase current, and one more value that is not known

Firmware 94 also stores the 15 itself, and a normal write can't replace it any more. After every start it reports brand 15 again, programs send that back with the next write, and so that write stores nothing either. That is the whole "read-only" problem: nothing is broken or protected.

According to the code, a write with another brand, such as "common" (0), is stored, up to the hidden limits. But the 15 stays, so the brand has to be changed again before every write. Nobody has tried that.

In firmware 94, an undervoltage of exactly 2.1 V also starts the factory mode for one write.

## Hidden limits

Every normal write is cut to the limits that the last factory mode write stored. The sport current is cut to the one for the battery current. No message returns these limits, so no program can show them. Without any factory mode write, they are very high: 200 V and 1000 A.

They are there so that the maker of a vehicle can lock what the controller, battery and motor can take.

## What the repair in the video does

| Step in the video                                          | What happens in the controller                                                                          |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Set a high battery and sport current, brand `??-12`, write | A factory mode write. The battery current becomes the new hidden limit, also for the sport current      |
| Brand "common", write, and again with brand 0              | Probably nothing useful: with firmware like 94, the stored 15 stays                                     |
| Install firmware 30                                        | The program is replaced. Settings, limits and the 15 are stored elsewhere and stay                      |
| Write, then `??-12`, then "common"                         | **This is the repair.** Firmware 30 stores the brand of every normal write, so "common" replaces the 15 |
| Install firmware 94                                        | Back to a newer program. It doesn't lock the controller again by itself                                 |
| Write with "common", restart, read                         | The settings are stored now, up to the new limits                                                       |

So only two things matter: a factory mode write with higher limits, and one normal write with another brand under a firmware that accepts it. Installing firmware alone changes neither the brand nor the limits.

In the video, 700 A was written for the sport current, and 550 A came back. That is the new hidden limit, from the battery current of the factory mode write.

## The risks

- **Wrong firmware can make the controller unusable.** Firmware 30 and 94 call parts of the boot program at fixed places. With another boot program, they stop right at the start. People report an EM100 that no longer answered after it. The video is only about "/2" models with CAN bus.
- **An interrupted installation leaves the controller without a program.** Maybe it can be repeated, but that isn't certain.
- **The higher limits stay.** The limits for overvoltage and phase current also become whatever was on the screen. After that, nothing in the controller stops a current that is too high for it, the battery or the wires. The limits can only be lowered with another factory mode write.
- **Each write sends everything on the screen.** Wrong values for the throttle or the motor get stored too, and the motor can turn unexpectedly. Keep the driven wheel off the ground.
- **The version number doesn't help.** The video shows 2.32 before and after both installations. It comes from the [blue adapter](blue-adapter.md#reading-settings).

## What Revvia does

- It has no firmware and links to no firmware files. It can [upload one that you have](firmware.md).
- It warns before a write that may start the factory mode, and you have to wait 15 seconds before you can go on.
- It compares after a restart and says when the factory mode or a hidden limit is the likely reason.

If your controller is locked, first save a problem report and a backup of the settings. Then ask the seller of the vehicle or of the controller for help. More about the firmware is in [Writing settings to the controller](writing.md#what-the-firmware-does).
