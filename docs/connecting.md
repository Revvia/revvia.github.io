# Connecting to the controller

Revvia talks to Votol motor controllers through an adapter, over Bluetooth or USB. Plug the adapter in while the vehicle is off, then turn it on and connect in Revvia. A new connection only reads.

## What you need

- **A browser that can use adapters:** Chrome on Android, or Chrome or Edge on a computer. For the others, see [iPhones and iPads](#iphones-and-ipads).
- **An adapter that fits the connection of the controller.** There are two kinds, and one can't replace the other:

| The controller has | Wires              | Adapter                                           |
| ------------------ | ------------------ | ------------------------------------------------- |
| Serial connector   | TXD, RXD, 5 V, GND | Bluetooth adapter, or a USB to serial adapter     |
| CAN bus            | CAN H, CAN L       | USB to CAN adapter, CANable, or Revvia CAN Bridge |

The label or manual of the controller says which model it is and what it has. The wiring diagram of your vehicle shows which of them you can reach, and where. Sometimes you have to make a cable.

## Safety

- **The vehicle has a dangerous voltage, also when it is off:** 48 to 96 V, and more with a full battery. Don't touch or unplug any other wires or plugs.
- Turn the vehicle off before you plug in or change anything, and make cables while they aren't plugged into anything.
- For CAN bus, connect only CAN H and CAN L. Keep every other wire of the cable apart and insulated. A supply wire on the wrong contact can damage the adapter, the controller, or the phone or computer.
- A cable that you made for the plug of a vehicle belongs only there. Never plug it into a computer, a phone or a charger, also when it fits.

## Bluetooth

Choose "Bluetooth Adapter" in Revvia, and then the adapter in the list of the browser.

### Revvia CAN Bridge

An [adapter for the CAN bus](https://github.com/Revvia/can-bridge) that you put together yourself. It works over Bluetooth and USB. For USB, choose "USB Adapter", and "Revvia CAN Bridge" in the list. Reading and writing settings needs its version 3. "Install Adapter Firmware" on the Connection page installs it. What is different from the other adapters:

- The first time over Bluetooth, pair it: hold its large button for 3 seconds until the light is cyan (blue-green), then connect within a minute.
- It also hears the battery of the Sondors Metacycle, so there is a graph of the battery level in %. The other adapters don't pass that on, except a CANable. The graph is made with the live data of the controller, so it stops while the Metacycle charges, because its controller is off then.
- After installing its software again, it may have forgotten your phone or computer. Then remove "Revvia CAN Bridge" in the Bluetooth settings there first, and pair again.
- It can't record the CAN bus and be connected for the settings at the same time. End one before the other. Only one phone or computer can use it at a time, over Bluetooth or USB.
- It can't read the model, the versions and the CAN bus settings of the controller, so Revvia shows "Unknown" for the model, and leaves out the others.
- It has no remote control yet.

### Bluetooth to serial adapter

![Small box with a plug](images/votol-bluetooth-serial.png)

The usual adapter is a small black or white box. It is only for the serial connector. It has no CAN bus, so it can't work on CAN H and CAN L, however it is wired. For serial, TXD of one side goes to RXD of the other.

## USB

Choose "USB Adapter" in Revvia, and then the adapter in the list of the browser. A phone with USB-C also needs a USB-C to USB-A (OTG) adapter.

There are two ways for a browser to use USB. If the first one doesn't work, Revvia offers "Try the Other USB Method".

### USB to CAN adapter

![Blue USB plug with black tape and a cable](images/votol-usb-serial-can.png)

Translucent blue, with a band of black electrical tape. Confirmed with EM200-2SP. It should work with EM50-4, EM80GTSP (with CAN), EM100SP, EM150-2SP, EM260SP and SV120 (with CAN).

Never use "CLR DTC" or "offline" of Votol's program with it: that doesn't clear faults, it can start a firmware update. See [how the blue adapter behaves](blue-adapter.md).

### CANable

A CANable, CANable 2 or CANtact with software for a serial port (slcan). With candleLight software, it only works for [recording](capturing.md).

- Turn off its terminating resistor (120 ohms, often a small switch or jumper). The vehicle has its own.
- Like every device that sends on the CAN bus, it also confirms the messages of others. Revvia uses 250 kbit/s, like the controller. At another speed of the bus, it disturbs it until you disconnect.
- It can't read the model, the versions and the CAN bus settings of the controller, and has no remote control yet. That is the same as with Revvia CAN Bridge.
- It can't be used for the settings and for recording at the same time. End one before the other. With software for a serial port, recording only works with a CANable 2.
- If Revvia doesn't get an answer from it any more, unplug it from the computer and plug it in again.

### Blue USB to serial adapter, without tape

![Blue USB plug with a cable](images/votol-usb-serial-blue.png)

Not supported yet, but you can try it. It has no CAN bus. It is for EM25P, EM30SP, EM50SP LIN, EM50-4 (without CAN), EM50-6, EM80GTSP (without CAN) and SV120 (without CAN).

### Older adapter, covered in black tape

![USB plug covered in black tape with a cable](images/votol-usb-serial-black.png)

Not supported yet, but you can try it. It should have CAN bus. It is for EM50 (EM50S), EM100 (EM100S), EM100-4P, EM150 (EM150SP) and EM200 (EM200SP).

## iPhones and iPads

Safari has no Bluetooth for websites. One of these apps can add it. Only Bluetooth adapters work there, not USB. Nobody has tried Revvia with them yet, so please [report](https://github.com/Revvia/revvia.github.io/issues) how it went.

- [Bluefy](https://apps.apple.com/us/app/id1492822055), a separate browser, free in the App Store: Its privacy policy lets it collect device IDs, usage data and the domain names of websites. As a separate browser, it only sees what you open in it.
- [beacio](https://apps.apple.com/us/app/id6761301368), an extension for Safari, free in the App Store: It tells its maker which websites use Bluetooth, with your IP address and an ID, and you can't turn that off. Allow it only for Revvia, not for every website.

Both are from other companies. They could read what Revvia stores and change what it sends. Settings and rides that are stored in one browser are not in the other. Try reading the settings before you write any.

## When it doesn't work

- **The adapter isn't in the list:** check its plug and its power. Close other programs and pages that use it.
- **It connects, but the controller doesn't answer:** turn the vehicle on, check that the adapter fits the connection (serial or CAN), and that CAN H and CAN L, or TXD and RXD, aren't swapped. With the blue USB to CAN adapter, "Restart the Adapter" can help, too.
- **Linux:** you need permission to use serial ports. On most systems, the group `dialout` has it: `sudo usermod -aG dialout $USER`, then log out and in again. Wait a minute after plugging it in, because ModemManager may be using it.

## Examples

Every vehicle has its connector at another place. These pages of Metacyclopedia show, for one vehicle with an EM controller, how others made the connection: [CAN bus](https://metacyclopedia.github.io/connect-through-usb-port/) and [serial connector with Bluetooth](https://metacyclopedia.github.io/connect-via-bluetooth/). The plugs and wire colors of yours are probably different.
