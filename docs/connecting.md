# Connecting to the controller

Revvia talks to Votol motor controllers through an adapter, over Bluetooth or USB. Plug the adapter in while the vehicle is off, then turn it on and connect in Revvia. A new connection only reads.

## What you need

- **A browser that can use adapters:** Chrome on Android, or Chrome or Edge on a computer. No browser on iPhones and iPads can do it.
- **An adapter that fits the connection of the controller.** There are two kinds, and one can't replace the other:

| The controller has | Wires              | Adapter                                       |
| ------------------ | ------------------ | --------------------------------------------- |
| Serial connector   | TXD, RXD, 5 V, GND | Bluetooth adapter, or a USB to serial adapter |
| CAN bus            | CAN H, CAN L       | USB to CAN adapter                            |

The wiring diagram of your vehicle shows which of them you can reach, and where. Sometimes you have to make a cable.

## Safety

- **The vehicle has a dangerous voltage, also when it is off:** 48 to 96 V, and more with a full battery. Don't touch or unplug any other wires or plugs.
- Turn the vehicle off before you plug in or change anything, and make cables while they aren't plugged into anything.
- For CAN bus, connect only CAN H and CAN L. Keep every other wire of the cable apart and insulated. A supply wire on the wrong contact can damage the adapter, the controller, or the phone or computer.
- A cable that you made for the plug of a vehicle belongs only there. Never plug it into a computer, a phone or a charger, also when it fits.

## Bluetooth

Choose "Bluetooth Adapter" in Revvia, and then the adapter in the list of the browser.

![Small box with a plug](images/votol-bluetooth-serial.png)

The usual adapter is a small black or white box. It is only for the serial connector. It has no CAN bus, so it can't work on CAN H and CAN L, however it is wired. For serial, TXD of one side goes to RXD of the other.

## USB

Choose "USB Adapter" in Revvia, and then the adapter in the list of the browser. A phone with USB-C also needs a USB-C to USB-A (OTG) adapter.

There are two ways for a browser to use USB. If the first one doesn't work, Revvia offers "Try the Other USB Method".

### USB to CAN adapter

![Blue USB plug with black tape and a cable](images/votol-usb-serial-can.png)

Translucent blue, with a band of black electrical tape. Confirmed with EM200-2SP. It should work with EM50-4, EM80GTSP (with CAN), EM100SP, EM150-2SP, EM260SP and SV120 (with CAN).

### Blue USB to serial adapter, without tape

![Blue USB plug with a cable](images/votol-usb-serial-blue.png)

Not supported yet, but you can try it. It has no CAN bus. It is for EM25P, EM30SP, EM50SP LIN, EM50-4 (without CAN), EM50-6, EM80GTSP (without CAN) and SV120 (without CAN).

### Older adapter, covered in black tape

![USB plug covered in black tape with a cable](images/votol-usb-serial-black.png)

Not supported yet, but you can try it. It should have CAN bus. It is for EM50 (EM50S), EM100 (EM100S), EM100-4P, EM150 (EM150SP) and EM200 (EM200SP).

## When it doesn't work

- **The adapter isn't in the list:** check its plug and its power. Close other programs and pages that use it.
- **It connects, but the controller doesn't answer:** turn the vehicle on, check that the adapter fits the connection (serial or CAN), and that CAN H and CAN L, or TXD and RXD, aren't swapped.
- **Linux:** you need permission to use serial ports. On most systems, the group `dialout` has it: `sudo usermod -aG dialout $USER`, then log out and in again. Wait a minute after plugging it in, because ModemManager may be using it.

## Instructions for specific vehicles

These pages are from other projects.

- Sondors Metacycle: [USB](https://metacyclopedia.github.io/connect-through-usb-port/), [Bluetooth](https://metacyclopedia.github.io/connect-via-bluetooth/)
