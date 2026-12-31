# Recording the CAN bus

The Capture page records everything on the CAN bus of a vehicle in a file, to find out what its messages mean. [capture-format.md](capture-format.md) describes the file. For problems with Revvia itself, use "Save Problem Report" on the File tab of the controller page instead.

The file has everything from the CAN adapter, the live data of the controller when it is connected over its own adapter, and the GPS when you turn it on here or for a ride. It stays on your phone or computer until you save or share it. Nothing is uploaded.

It needs an adapter of its own that listens. The USB and serial Bluetooth adapters that Revvia uses for the controller don't work for this. Revvia CAN Bridge can do both, but not at the same time: while it is connected for the settings, disconnect it on the Connection page before you record. The browser has to be Chrome or Edge on a computer. The Bluetooth CAN adapter also works with Chrome on Android.

## Connect it

1. Turn the vehicle off, and read [Safety](connecting.md#safety). Never plug the adapter in or reset it while riding.
2. Turn off the terminating resistor of the adapter (120 ohms, often a small switch or jumper). The vehicle has its own.
3. Connect the adapter to CAN H and CAN L. Then turn the vehicle on.
4. To record what Revvia or another program does, connect the adapter for the controller to the same two wires. When both have to share a plug, use a splitter that connects all contacts, not a USB hub.
5. Choose the speed of the CAN bus. 250 kbit/s is the usual one for Votol controllers.

## Record

1. To record live data too, connect the controller on the Connection page first. The two adapters work at the same time.
2. Open the Capture page, choose the adapter and the speed, and press "Start Recording". Revvia remembers the choices.
3. Press "Mark" when something happens, such as pressing the brake. That makes the messages much easier to understand. The marks are numbered, and you can write a text for each one afterwards.

Keep Revvia open and in front while it records. You can use its other pages, such as the Speedometer. The screen stays on.

Don't use the phone while riding. For a drive, turn on "Record GPS positions" or start a ride, then put the phone away: positions, speed and live data show later what the vehicle did.

### Scripts

A script is a list of things to do. The page shows the next line in large letters, and "Mark" writes it down and goes on to the next one. There are a few for brakes, switches and gears. "My own" takes your lines, one for each mark. "Back" is for a wrong press: it takes the last mark back. "Skip" is for something that your vehicle doesn't have, and "Start Over" begins the same script again.

Do what the line says, press "Mark", and wait 2 seconds before the next one.

## Adapters

| Choice in Revvia                 | Adapter                                                                                                                                                                                                                                                              |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bluetooth CAN Adapter            | The homemade "Revvia CAN Bridge". The first time, hold its large button for 3 seconds until it blinks in cyan, release it, start within 60 seconds, and allow pairing. If the adapter forgot your phone or computer, first remove it in the Bluetooth settings there |
| USB CAN Adapter as serial port   | A CANable 2 that is a serial port, on a computer                                                                                                                                                                                                                     |
| USB CAN Adapter with candleLight | An adapter with candleLight software (gs_usb), on a computer                                                                                                                                                                                                         |

If the browser doesn't list your USB adapter, try the other USB choice.

Revvia uses a USB adapter that you allowed before without asking. To choose another one of the same kind, unplug the first one.

Revvia never sends messages with these. An adapter with candleLight can't confirm that it only listens.

## Firmware for the homemade adapter

The "Revvia CAN Bridge" is an M5Stack AtomS3-Lite on an Atomic CAN Base. [Its own page](https://github.com/Revvia/can-bridge) describes the parts, the cable and the first start. A new one needs its firmware first. On the Capture or the Connection page, choose "Install Adapter Firmware" in Chrome or Edge on a computer, and follow the steps there. Only the USB-C cable may be connected, never the vehicle at the same time.

- **The list is empty:** many cables only charge. Try another one, and another USB port. Then hold the small button on the side for about 2 seconds, until the green light comes on.
- **It can't be opened on Linux:** you need permission to use serial ports, see [as serial port](#as-serial-port). Wait a minute after plugging it in, because ModemManager may be using it.
- **It was interrupted:** install again. The part of the chip that installs can't be overwritten.
- **Afterwards:** press the small button on the side briefly. The light slowly pulses in blue. If it is new for your phone or computer, or forgot it, pair it: open the Capture page on the phone or computer, choose "Bluetooth CAN Adapter", hold the large button for 3 seconds until it blinks in cyan, release it, and start recording within 60 seconds. Do this again for every other phone or computer.

When Revvia installs a newer version of the firmware, phones and computers stay paired. After a first installation, or when the adapter had other software or an interrupted installation, it knows none of them. Remove "Revvia CAN Bridge" in the Bluetooth settings of each one that was paired before, then pair it again.

## Software for a CANable 2

Many CANable 2 are sold with software that ignores the command to only listen. It sends no messages of its own, but it confirms every message on the CAN bus, like every other device there. At a wrong speed, it disturbs the bus: parts of the vehicle can report errors, or stop working until the vehicle is switched off and on. Its clock isn't very exact, so a bad adapter can do that at the right speed, too. In `lsusb`, its name ends with `normaldotcom/canable2.git`. Revvia asks before it starts one, once for each speed.

Any CANable 2 can stay active on the CAN bus when the page crashes or is reloaded, or when it doesn't answer any more. Then unplug it from the computer.

Safer for the vehicle is software that only listens, such as [CANable 2.5](https://github.com/Elmue/CANable-2.5-firmware-Slcan-and-Candlelight). It isn't from the author of Revvia. Its manual says how to install it and which file fits: "Slcan2.5" for a serial port, "Candlelight2.5" for the other choice. Install it while the adapter isn't connected to the vehicle, and turn the terminating resistor off again if you changed a switch or jumper.

## USB CAN adapter on Linux

### As serial port

You need permission to use serial ports. On most systems, the group `dialout` has it. Do this once, then log out and in again:

```sh
sudo usermod -aG dialout $USER
```

Don't use `slcand` at the same time. If the adapter can't be opened right after you plugged it in, wait a minute and try again: the service ModemManager looks for modems and may be using it.

### With candleLight

Linux has its own driver for these adapters, `gs_usb`. While it uses the adapter, the browser can't. The browser also needs permission to open it.

1. Once: put this line into the file `/etc/udev/rules.d/70-candle-usb.rules`. If your adapter has other numbers (see `lsusb`), change them.

    ```
    SUBSYSTEMS=="usb", ATTRS{idVendor}=="1d50", ATTRS{idProduct}=="606f", MODE="660", TAG+="uaccess"
    ```

    Then run `sudo udevadm control --reload`.

2. Plug the adapter in.
3. Each time after that, take it from the driver: `sudo modprobe -r gs_usb`

Without Revvia, the driver and `candump` from can-utils can record as well, but without marks:

```sh
sudo modprobe gs_usb
sudo ip link set can0 up type can bitrate 250000 listen-only on
candump -L can0 > recording.log
```
