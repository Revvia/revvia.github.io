# Remote control and throttle calibration

How Revvia turns the motor, what is known about it, and why it does it in this way.

- **Recording**: seen in a recording of the CAN bus of a vehicle with a Votol controller on 2026-12-28, mostly while the original software (EM_V3-40 and V3-50) controlled it.
- **Code**: read in the program of the EM150-3, version 94, and where it says so also in version 30. The one in that vehicle is close to them, but not the same.
- **Guess**: nobody checked it.

Remote control was tried with Revvia on one vehicle on 2026-12-28, with the wheel in the air: with 5 % and 30 %, forward and reverse. Nobody has tried the throttle calibration on a vehicle yet.

## What the controller does

| What                                   | Answer                                                                                                                                          | From            |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| Request                                | `SHOW` with `55` instead of `aa` in payload byte 10, the throttle in 11-12, and gear, brake and direction in 13. The answer is normal live data | Recording, code |
| Throttle                               | Replaces the measured one. Unit: byte of the throttle settings x 128, about 5940 for each volt                                                  | Recording, code |
| Park                                   | It goes from park to driving by itself, and back to park afterwards                                                                             | Recording       |
| Throttle grip, brake lever, side stand | Ignored                                                                                                                                         | Code            |
| End                                    | 0.46 to 0.51 s after the last request, or at once with a normal request                                                                         | Recording       |
| Gear                                   | The one in the request. It stays afterwards                                                                                                     | Recording       |

### Fault 7, "Throttle error"

**The controller raises fault 7 by itself each time remote control begins and each time it ends.** It says nothing about the throttle.

- Code: the main loop calls the function for faults with `80` when the flag for remote control goes on, and again when it goes off (version 94 at `0800ea4a`, version 30 at the same place of its loop). The power stage is off until the fault is gone.
- Recording: every begin and every end shows it, also with the original software. The status of the live data goes to 7 (fault), and back to 0 after 0.5 to 0.8 s.
- It ends when the motor stands still, the throttle in the request is released and between the low and the high fault voltage, and about 0.6 s are over. With the throttle not released it stays: in one recording the original software began with 10 %, and the status was 7 until it stopped.
- **The fault bit is not the same as the fault.** Live data has a copy of the faults, which is only cleared when the motor starts or the controller restarts. So the bit can be there for hours. The status says if the fault is still active.

The original software shows this bit as "Hall Fault", with the code `00000080`. That the bit is back 0.3 s after remote control ended is the fault of the end itself, and says nothing about the throttle.

So Revvia accepts fault 7 before it begins, if the status isn't 7. The original software does the same. After taking control it waits for up to 2 s until the status isn't 7 any more. Every other fault stops it, and so does fault 7 when it comes later.

While the brake is on, the controller raises no fault 7, and its status is 0 even with a fault. So status 0 only counts without the flags for the brake (`10`) and electric braking (`80`), and 1 s after them. With the brake on at a standstill, remote control doesn't begin, and it stops when it had begun. In the recordings, these flags are also there while the motor is driven or slows down, with status 3. That changes nothing.

### Timing

The original software sends a request every 250 to 266 ms, in some recordings every 140 ms. The two CAN frames of each are 0 to 2 ms apart. Revvia sends one every 200 to 220 ms, and "released" and "stop" sooner, but never less than 100 ms after the last one. With 50 ms, the blue adapter dropped frames in a test.

So one lost request changes nothing: the gap is at most 440 ms, and the controller waits for at least 460. After two, it ends remote control by itself. The next request would begin it again. So Revvia stops when its last message is more than 420 ms old, and then doesn't send "released" either, because that is a message of remote control too.

### The last 7 bytes of the settings

They are no settings. They are what is left of the message before, so they differ when live data came before the read. Two reads are compared without them.

## How Revvia does it

- `src/controller/remote-control.ts` decides everything: messages, limits and when to stop. It has no timers and no connection.
- `src/services/remote.service.ts` connects it with the controller, the clock and the page.
- `MessageService.sendRemote()` only sends a `RemoteOrder`, which only the first file can make. Each can be used once, and one with throttle only right after it was made.
- `ControllerService.whileRemote()` keeps everything else from sending, also other tabs.

The page is reached from the Dangerous tab. Steps:

1. The user confirms that the vehicle is on a stand, driven wheels off the ground, and chooses the highest throttle.
2. Revvia reads the settings twice, and watches live data for a moment.
3. It takes control with the throttle released, and waits until fault 7 is over.
4. Forward and Reverse work for as long as they are held, with the same highest throttle. It is reached after 5 s. The controller holds reverse back by itself: there, the motor of that vehicle got faster and slower again and again, with 77 rpm at most at 5 to 10 %. The highest throttle can be changed while neither is held.
5. Stop gives the control back, and Revvia watches until the motor stands still.

### When it stops

| What happens                                                                | What Revvia does                                   |
| --------------------------------------------------------------------------- | -------------------------------------------------- |
| Finger lifted or moved by the system, key released, another window in front | Throttle released                                  |
| A held key stops repeating for 1 s, because its release got lost            | Throttle released                                  |
| Page hidden, screen off, another page, closing                              | Gives the control back                             |
| Both directions at once, Escape                                             | Gives the control back                             |
| The brake is on while the motor stands still                                | Gives the control back                             |
| A fault, too fast, too much current                                         | Gives the control back                             |
| No answer for 0.7 s, or the browser or the adapter paused for 0.4 s         | Gives the control back                             |
| A minute without a button                                                   | Gives the control back                             |
| Connection lost, app crashed, a message stuck in the adapter                | The controller stops by itself after half a second |

There is one gap: when the release of a key gets lost before the key repeats, or the system doesn't repeat keys, nothing ends the press. It then goes on, without a time limit, until STOP, Escape, another window in front, or a limit for speed or current. Fingers and the mouse don't have this gap.

"Gives the control back" is one message with the throttle released and then normal requests, at least 100 ms after the last message. In a page that was just hidden, the browser can delay this. Then the controller stops by itself after half a second as well. After a pause of 2 s, such as a phone that slept, nothing is sent any more.

Other tabs can't send meanwhile. Browsers without Web Locks can't do that, and there a normal request of another tab would end remote control.

The limits for speed and current are guesses from what that vehicle did without load: 10 % was about 290 RPM and 6 A at most, and 47 % was 1320 RPM.

`changeLimits()` changes the highest throttle, and with it all limits: speed and current, the same for both directions. It only works in the phase `ready`, so never while a button is held or while it stops, and it sends nothing. The new limits count from the next press on. Until then the old ones stay, because the wheel can still turn as fast as they allowed. If it is too fast for the new ones, a press does nothing until it is slower.

Gear L is never sent. It is M, or H if the vehicle was in H.

## Throttle calibration

`src/controller/throttle-calibration.ts` decides everything, and `src/app-throttle.component.ts` is the page.

Live data has no throttle voltage. Two bytes of it are unknown and were 0 in all recordings, also while the throttle was used, and nothing in version 94 writes them. A broadcast on the CAN bus has the throttle in steps of 0.5 %, but that is 0 for everything below the start voltage, and the usual adapters don't pass it on. So the user measures the voltage with a multimeter and enters it.

The page compares it with the four settings, and suggests others. "Use the Suggested Values" changes the ones that don't fit, like the settings pages do, so the normal way with its warnings, backup and reading back writes them.

| Setting               | Suggestion                                                                              | Why                                                                  |
| --------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Low fault voltage     | 0.3 V below the lowest closed reading, at least 0.25 V                                  | A broken wire is about 0 V                                           |
| Start voltage         | 0.3 V above the highest closed reading, and at least 0.47 V above the low fault voltage | The motor must not creep                                             |
| Full throttle voltage | 0.2 V below the lowest open reading                                                     | Full power is reached                                                |
| High fault voltage    | 0.3 V above the highest open reading, at least 0.15 V below the supply                  | A short circuit has the voltage of the supply, which is 4.3 to 5.3 V |

What it says about the settings of the controller:

- On the wrong side of the readings: normal use is a fault, the motor creeps, or full throttle isn't always reached.
- "Only just" with less than 0.1 V to the readings, or 0.2 V for the start.
- The start or full throttle more than 0.6 V from the readings: some of the travel does nothing.
- The low fault voltage below 0.2 V, or the high one less than 0.1 V below the supply: a broken wire or a short circuit isn't noticed.
- Too close to each other: less than 20 steps (0.43 V) from the low fault voltage to the start, or 40 steps from there to full throttle. Remote control refuses these too. This looks at the settings after the change.

It suggests nothing when these margins aren't possible, or with less than 1 V from the start to full throttle. When readings of one position are more than 0.3 V apart, it compares but changes nothing.

These margins are guesses. Some people suggest 0.5 V for the start, because of water in the throttle, and 0.25 V for the end.
