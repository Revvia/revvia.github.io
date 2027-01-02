# Uploading firmware

Revvia can upload a firmware file to a controller with CAN bus, through Votol's [blue USB adapter](connecting.md#usb-to-can-adapter). Few people need this. New firmware changes no settings, and a problem with settings doesn't go away with it.

> **Wrong firmware can make a controller unusable, and nobody can tell from a file if it fits yours.** Neither the file, the adapter nor the controller says or checks which model it is for. The name of a file proves nothing.

Revvia has no firmware and links to none. You open your own file.

## Before you start

- Know that the file is for exactly your controller, best because the same one is in it already.
- Charge the battery, unplug the charger, and park the vehicle. The motor must stand still.
- Use a computer that doesn't run out of battery or go to sleep.
- Have a second way ready if you can, such as Votol's own program.

## Uploading

1. Turn the vehicle on, and connect with the blue adapter.
2. Open "Dangerous", then "Open Firmware", and choose the file.
3. Press "Upload". Revvia saves the settings to a file first.
4. The file goes to the adapter, for about 7 seconds. You can cancel this, and the controller isn't changed.
5. The adapter gets the end of the file, and updates the controller, for about 8 seconds. **Now nothing may be unplugged or switched off, and nothing can stop it.** Revvia waits longer than that, and then asks for the settings.

**Listen to the adapter.** While it sends, it ticks and blinks green. Two quick beeps and a green light mean that the update worked, and three beeps and a blinking red light that it failed. Then upload the file again. This was seen with one adapter. Revvia can't hear that: the adapter doesn't tell the software, and the version that is shown comes from the adapter, not from the firmware. When the controller answers with the same settings, everything looks right, but the old firmware could do that too.

## If it was interrupted, or the controller doesn't answer

The controller probably waits for a file now, and the vehicle doesn't run until it gets one. By the program code of a very similar controller, it also does that after switching off and on, so the upload can be repeated. **Nobody has tried this on a real one yet,** only with a simulated controller that lost its power in the middle. There, the adapter gave up within about a minute, and the second upload worked.

1. Leave everything connected until the adapter beeps three times, or for two minutes. It may still be trying. Don't use "Restart the Adapter" until then.
2. Switch the vehicle off, and on again after 30 seconds.
3. Plug the adapter out and in again, and connect. If Revvia gets an answer now, the controller works, maybe with the old firmware. Upload the file again, unless you heard the two quick beeps. Without an answer, Revvia says "No answer".
4. Open the same file and upload it again. This works without an answer from the controller.
5. If that doesn't help, try the same with Votol's own program. It is also the way out when a wrong firmware answers, but Revvia refuses to upload because it gets no live data or thinks that the motor turns.

## How it works

What is known about the adapter is in [How the blue adapter behaves](blue-adapter.md#blood-and-the-stored-firmware-file). This was recorded on both sides during an update of a real controller with Votol's program, on December 31, 2026. Version 94 was replaced by version 94.

| Seconds | What happened                                                                                                  |
| ------- | -------------------------------------------------------------------------------------------------------------- |
| 0       | The program sends `BLOOD`, and the adapter asks for the file with `43`                                         |
| 0.5     | The file, in blocks as in YMODEM, but with the low byte of each CRC first. The adapter confirms each with `06` |
| 7.4     | The adapter has the file and says `44`. At the same moment, it sends `06 55 aa aa` to the controller           |
| 8.7     | The controller restarted into its boot program, and asks with `43`                                             |
| 9.7     | The adapter sends the file. The controller confirms every block with `06`                                      |
| 14.0    | The controller says `44`. The adapter doesn't pass that on                                                     |
| 15.0    | The controller runs again. All settings are as before                                                          |

**Revvia did the same to that controller later that day,** also with version 94: two quick beeps, the same settings, and the vehicle ran after switching it off and on. It sends exactly the same messages as that program, also its extra block of `1a` at the end, which the adapter cuts off.

- **The file:** 57,340 bytes for the addresses `08001800` to `0800F7FB`. The last 4 bytes are the CRC-32 of the rest, as the STM32 hardware calculates it. Revvia refuses everything else, also files for controllers with a serial connector, which are built differently.
- **The adapter:** only one with the USB ID `1a86:55d8`. That is the ID of its USB chip, so another cable could have the same. When the controller answers, its settings must also have the bytes that this adapter always fills in. Without an answer, Revvia asks you if it is the right one.
- **Until the last piece of the file,** the adapter doesn't touch the controller, because the CRC-32 is missing. When anything is unexpected, Revvia ends the upload with `18 18`.
- **From the last piece on,** nobody can be sure of that, so it can't be cancelled any more. When the adapter doesn't confirm the rest, Revvia stops and says so at the end.
- **After the last message,** Revvia sends nothing for 15 seconds, whatever the adapter says.
- `CLERR` would send the stored file once more. Revvia never sends it.

The code is in `src/firmware` and `src/services/firmware.service.ts`. `test/firmware-adapter.ts` is a simulated adapter with a controller.
