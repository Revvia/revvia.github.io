# What the functions of ports do

Most names of the functions on the Ports tab are from the original software. This page says what the programs of firmware 94 and 30 really do with them. It comes from reading these two programs, and other versions can be different. The numbers are the ones of the original software, which counts from 1. Revvia shows the same numbers in front of the names.

## Functions that do nothing

These end before they do anything. Revvia says so below the port.

| Firmware  | Functions                                                                                       |
| --------- | ----------------------------------------------------------------------------------------------- |
| 94 and 30 | 3 to 5, 14, 20, 21, 23, 25, 29, 32 to 34, 48, 49, 51, 53, 57 to 60, 65 to 70, 72 to 118         |
| Only 94   | 43, 45, 46 (the direction of the motor). Firmware 30 only uses them while the controller starts |
| Only 30   | 22 (self-learning), 24, 61, 63, 64, 71, 119, 120                                                |

So the emergency stop (20), the lights for the gears (3 to 5) and "Traction control off" (66) have no effect in both.

With the MF52 temperature sensor (53), the controller doesn't measure the motor temperature. It reports 25 °C all the time, and never reduces the power because of a hot motor.

## Functions with a name that says little

| Function                         | What it does                                                                                                                                                                                                                                                                                                                                                                                                                    |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 19, and the CAN IDs (121 to 128) | They don't use the pin, only its options. SW: the motor brakes when the throttle is released, as strongly as "Regenerative braking (EBS)" says. LA: with the throttle partly open, the power falls as the motor turns faster. With both, it can also brake while the throttle is open. If several ports have one of these functions, the last one in the order of the original software counts, so PD15 comes before all others |
| 44                               | The low speed switch for three speeds. Together with "High speed switch" (6) on another port: only 44 on is low, only 6 on is sport, and otherwise mid                                                                                                                                                                                                                                                                          |
| 63, only in 94                   | A magnetic brake that holds while the vehicle stands and the throttle is released. It uses a fixed pin, not the port that has the function. After any fault it comes on, also while driving, until the vehicle is turned off                                                                                                                                                                                                    |
| 71, only in 94                   | Holding the button while almost standing turns on reverse and goes one gear down, or from low to high. A short press ends reverse. It needs a function for reverse (10, 26, 31 or 36) on another port                                                                                                                                                                                                                           |
| 119, only in 94                  | Limited slip for two controllers that are connected through CAN. When their speeds differ too much, it limits the motor to a very low speed. With only one controller, that can happen all the time                                                                                                                                                                                                                             |
| 120, only in 94                  | Small movements of the throttle act more gently, except in sport mode                                                                                                                                                                                                                                                                                                                                                           |

## The gear button can turn on reverse

In firmware 94, the gear button (7, and 27 with limp home) has the same long press as 71, with the same change of the gear, if another port has a function for reverse (10, 26, 31 or 36). But it can't end reverse again. Only function 71 or turning the vehicle off does.

## Too hot

In both, fault 12 is the temperature of the motor, and fault 27 the one of the controller.
