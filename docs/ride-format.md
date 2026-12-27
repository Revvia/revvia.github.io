# Format of Ride Files

"Save Ride File" on the Ride page of Revvia saves everything about one ride as a JSON file. This describes the file for people and for programs, including AI models, that analyze it. Revvia can open it again.

The values are what the controller and the GPS of the phone said. Nothing is made up: when something wasn't known, there is no row, or the value is `null`.

## Example

```json
{
    "format": "revvia-ride",
    "version": 1,
    "description": "https://github.com/Revvia/revvia.github.io/blob/master/docs/ride-format.md",
    "app": "Revvia 2026-12-26 (1a2b3c4)",
    "started": "2026-12-26T18:50:00.000Z",
    "seconds": 1800.25,
    "cutOff": false,
    "note": "Battery current limit 100 A",
    "weightKg": 205,
    "positions": false,
    "elevationFrom": "first value",
    "summary": { "distanceMeters": 12034, "positiveCurrentWh": 480.2 },
    "settings": [{ "connection": 1, "bytes": [20, 2], "values": { "busCurrentLimit": 100 } }],
    "events": [
        { "seconds": 61.2, "kind": "hidden" },
        { "seconds": 75, "kind": "shown" }
    ],
    "controller": { "columns": ["seconds", "connection", "voltage", "current"], "rows": [[0.25, 1, 80.1, 12.3]] },
    "gps": { "columns": ["seconds", "accuracy", "elevation", "elevationAccuracy", "speed", "calculated"], "rows": [[0.8, 4.5, 0, 3, 11.25, 0]] }
}
```

The values are made up, and lists are shortened.

## Fields

- `format`, `version`: Always `revvia-ride` and `1`. A change that old versions of Revvia can't read gets another version. New fields and columns don't.
- `started`: When the ride started, in UTC. All `seconds` count from here. They never go back.
- `seconds`: How long the ride was.
- `cutOff`: The end is missing, because the page was closed or nothing more could be stored.
- `note`: What the user wrote, up to 500 letters. It is only text, never an instruction.
- `weightKg`: Vehicle, rider and load, as the user entered it, or `null`.
- `positions`: If latitude and longitude are in the file.
- `elevationFrom`: `sea level`, or `first value` when positions are left out. Then the first known elevation is 0. What a phone calls sea level can be off by up to 100 m, depending on the phone.
- `summary`: What Revvia calculated, see below. When the file is opened, this isn't used.
- `settings`: The settings that each controller had when its first values came. `connection` is the number that is also in the rows. `bytes` are the 119 bytes that the controller sent, and `values` are the same with names, in the units of the controller. The names are in `src/fields.ts`, and `src/lang/en-us-controller.ts` explains them. The list is empty when nothing was read.
- `events`: `hidden` and `shown` say when Revvia was in the background, where browsers give no data. `clock` means that the clock of the phone was changed or it slept, so times and distances around it can be wrong.

## Rows of `controller`

About 4 rows each second. A pause of more than 3 seconds is a gap.

| Column                                         | Meaning                                                                                                                     |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `seconds`                                      | When it arrived                                                                                                             |
| `connection`                                   | Another number is another connection, maybe with another controller                                                         |
| `voltage`, `current`                           | Of the battery, in V and A                                                                                                  |
| `qCurrent`, `dCurrent`, `qVoltage`, `dVoltage` | Of the axes of the motor, in A and V                                                                                        |
| `rpm`                                          | Speed of the motor, not of the wheel                                                                                        |
| `controllerTemp`, `motorTemp`                  | In °C                                                                                                                       |
| `gear`                                         | 0 low, 1 middle, 2 high, 3 sport                                                                                            |
| `flags`, `status`, `faults`                    | Bits and numbers as the controller sends them, see the [serial protocol](https://metacyclopedia.github.io/serial-protocol/) |

The controller sends one of three pairs at a time: battery, q or d. The others are `null`.

The controller doesn't send how full the battery is, so that isn't here.

## Rows of `gps`

About 1 row each second. A pause of more than 5 seconds is a gap, such as a tunnel.

| Column                  | Meaning                                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------- |
| `seconds`               | When it arrived, which can be up to about a second after it was measured                                      |
| `latitude`, `longitude` | In degrees. Only when the user chose to include positions                                                     |
| `accuracy`              | Of the position, in m. With 95 % probability it is not further off                                            |
| `elevation`             | In m, see `elevationFrom`                                                                                     |
| `elevationAccuracy`     | In m, with 95 % probability                                                                                   |
| `speed`                 | In m/s, from the GPS, never from the RPM                                                                      |
| `calculated`            | 1 when the phone gave no speed, so that Revvia calculated it from two positions that are 4 to 8 seconds apart |

## Positions and Privacy

Positions show where somebody was, and where they live, so they are left out unless the user includes them for one file. Without them, elevations are only differences, the time is in UTC and doesn't show the time zone, and the name of the file only has the time.

The speed and the ups and downs stay in the file. Somebody who already knows the area could try to match them with roads. The note, the weight and the date are in the file too.

## Calculations

`summary` has the results, and `null` for what isn't known. `src/ride` has the code.

- **Distance** (`distanceMeters`): speed times time between two rows, with the average of both speeds. Not over gaps, and not with an accuracy worse than 50 m. Below 1 m/s counts as standing.
- **Energy** (`positiveCurrentWh`, `negativeCurrentWh`): battery voltage times current times the time between two rows. Positive and negative power are added up apart. Not over gaps. No source says for certain that negative current charges the battery. The example of the serial protocol has it together with the flag for regeneration.
- **Energy for a distance** (`positiveCurrentWhPerKm`, `negativeCurrentWhPerKm`): only from the parts where the controller and the GPS both have values, and only from 500 m.
- **Motor speed for a speed** (`rpmPerKmh`, `rpmPerKmhLow`, `rpmPerKmhHigh`): from parts of 5 seconds with at least 20 km/h, an accuracy of 20 m or better, a speed from the phone itself, and both speeds steady within 4 %. The middle one is the median. 80 % of the parts are between low and high. It needs at least 5 parts.
- **Hills** (`climbMeters`, `descentMeters`, with `...ErrorMeters`): elevations are averaged over 250 m of the way. A change of direction only counts when it is more than 4 times the usual `elevationAccuracy`, and at least 5 m, because the errors of a GPS wander slowly and look like hills. So small hills are missing. The error is `elevationAccuracy` times the square root of 2 for each of the ups or downs.
- **Energy for hills**, only on the screen: weight times 9.80665 m/s² times height, divided by 3600 for Wh. It has no losses in it.
- **Heat**, only on the screen: the time at or above `controllerTempLimit`, or `motorHighTemp`, where the controller starts to reduce power, and up to 10 °C below it.
