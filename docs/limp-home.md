# Limp home: driving with a broken throttle

Some functions on the Ports tab contain "limp home". When the controller has a throttle error, such a button can drive the motor without the throttle. This page says what is known about it.

**Only try this on a stand, driven wheels off the ground.** You can't choose how much power it gives: it rises by itself while the button is held. In the air, one wheel reached roughly 59 mph (95 km/h) in 1.3 seconds. Nobody has tried it on the road.

It was tried on one vehicle, a Sondors Metacycle with firmware 94, on 2026-12-31 and 2027-01-01. "Code" below means that it was only read in the program of firmware 94. Other versions may be different.

## Which function drives in which direction

| Function of the port                              | From a stop                                                             | Source                |
| ------------------------------------------------- | ----------------------------------------------------------------------- | --------------------- |
| "Limp home", with "Reverse" on another port       | Forward                                                                 | Recorded, and code    |
| "Limp home", with no reverse function on any port | **Didn't drive** in one test                                            | Seen                  |
| "Cruise control and limp home"                    | **Backward**, because below about 5 mph the button also selects reverse | Recorded, and code    |
| The others with "limp home"                       | Not known                                                               | Nobody has tried them |

- "Limp home" was tried on port PD1, while PA15 was set to "Reverse", and on PA15, while PD1 was set to "Sport mode". "Cruise control and limp home" was tried on PA15, with the "Cruise control" setting on and PD1 set to "Sport mode", and later to "Limp home".
- **Use "Limp home" only with "Reverse" on another port.** That is the only combination that was seen to drive forward. With "Limp home" on PA15 and no reverse function anywhere, the motor got power but the wheel never turned, whether the button was pressed in park or after trying to shift into drive. It never shifted into drive, also not with the throttle plugged in, so it probably couldn't be ridden normally. In the program, the reverse function is what sets the direction to forward after park.
- **Don't combine "Limp home" with "Cruise control and limp home".** With "Cruise control and limp home" on PA15, a button on PD1 with "Limp home" didn't power the motor, in park or in drive (recorded). But its presses probably made limp home ready: after them, the first press of the reverse button drove backward. With PA15 changed to "Reverse" and nothing else, it drove forward, and stopped after letting go (seen, and one press recorded).
- **"Momentary" must be off for "Limp home".** With it on, each press switches the drive on or off, and the motor keeps going after the button is released (code).
- **"Cruise control and limp home" can keep driving after the button is released** if the vehicle rolls forward faster than about 5 mph, whatever "Momentary" says. Pressing it again should end that (code). That speed is for the Metacycle's motor with 16 pole pairs and its wheel.

## How it starts and ends

1. The controller needs fault 7, "Throttle error". Fault 17, "Brake failure", works too (code), but don't drive with that. Without a fault, the button does nothing (code).
2. Turn the vehicle off, unplug the throttle, and turn it on again. **Leave the throttle unplugged.** When it was plugged back in, the controller saw the throttle again and cleared the fault, and limp home wasn't possible.
3. Press the button twice within about 3 seconds (code), in park, before shifting. With the throttle unplugged, the controller probably can't leave park before that (code). After that, limp home is ready. The controller then ignores the throttle, and keeps the fault until it is turned off. While the button is held, the fault isn't shown.
4. In drive, holding the button drives. Let go to stop, then brake. Stopping was only seen with "Limp home". For "Cruise control and limp home" it comes from the code, and not for rolling forward, see above. In the tests with "Limp home", the brake lever took the power away within about half a second, but the motor drove again when the lever was released while the button was held.
5. Turning the vehicle off ends it. With a working throttle plugged in, the fault is then gone. **Don't plug in a broken throttle and shift into drive:** the fault may be gone, and the throttle could add power by itself.

If the motor ever keeps going, hold the brake and turn the vehicle off.

Check first that the button still works with the throttle unplugged. On the Metacycle it does: that plug seems to carry only the throttle and the hazard lights. Metacyclopedia has [the steps for that vehicle](https://metacyclopedia.github.io/limp-home/).
