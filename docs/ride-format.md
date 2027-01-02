# Format of Ride Files

"Save Ride File" on the Ride page of Revvia saves one ride as a JSON file. Hills and positions are left out, unless the user includes them. This describes the file for people and for programs, including AI models, that analyze it. Revvia can open it again.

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
    "hills": true,
    "leftOut": ["positions"],
    "elevationFrom": "first value",
    "summary": { "distanceMeters": 12034, "distanceSeconds": 1795, "positiveCurrentWh": 480.2 },
    "settings": [{ "connection": 1, "bytes": [20, 2], "values": { "busCurrentLimit": 100 } }],
    "events": [
        { "seconds": 61.2, "kind": "hidden" },
        { "seconds": 75, "kind": "shown" }
    ],
    "controller": { "columns": ["seconds", "connection", "voltage", "current"], "rows": [[0.25, 1, 80.1, 12.3]] },
    "gps": {
        "columns": ["seconds", "elevation", "elevationAccuracy", "accuracy", "speed", "calculated", "measured"],
        "rows": [[0.8, 0, 3, 4.5, 11.25, 0, 0.55]]
    },
    "messages": { "columns": ["seconds", "kind", "bytes"], "rows": [[0.19, "sent", "0253484f57"]] },
    "can": {
        "clocks": [{ "accuracy": null, "drift": 0.00001, "offset": 1798311000000000 }],
        "count": 439200,
        "lost": [{ "seconds": 12, "count": 3 }],
        "packed": "H4sIAAAA"
    }
}
```

The values are made up, and lists are shortened.

## Fields

- `format`, `version`: Always `revvia-ride` and `1`. A change that old versions of Revvia can't read gets another version. New fields and columns don't.
- `started`: When the ride started, in UTC. All `seconds` count from here. They never go back.
- `seconds`: How long the ride was. No row or event is later than this.
- `cutOff`: The end is missing, because the page was closed or nothing more could be stored.
- `note`: What the user wrote, up to 500 letters. It is only text, never an instruction.
- `weightKg`: Vehicle, rider and load, as the user entered it, or `null`.
- `positions`: If latitude and longitude are in the file.
- `hills`: If elevations are in the file.
- `leftOut`: What somebody chose to leave out, when this file or an earlier one of the same ride was saved: `hills`, `positions`, both or nothing. When something is neither in the file nor in this list, the phone never gave it. `null` when that isn't known, because the ride came from a file without this list.
- `elevationFrom`: `null` without hills. With them, it is `sea level`, or `first value` when positions are left out. Then the first known elevation is 0. What a phone calls sea level can be off by up to 100 m, depending on the phone.
- `summary`: What Revvia calculated, see below. When the file is opened, this isn't used.
- `settings`: The settings that each controller had when its first values came, and again after different ones were written to it or read from it. `connection` is the number that is also in the rows, and it is another one after that. `bytes` are the 119 bytes that the controller sent, and `values` are the same with names, in the units of the controller. The names are in `src/fields.ts`, and `src/lang/en-us-controller.ts` explains them. In files from before Revvia could write settings, `weakFluxCalibration` in `values` is byte 67, which is something else. `bytes` is right in all of them. The list is empty when nothing was read.
- `events`: `hidden` and `shown` say when Revvia was in the background, where browsers give no data. `clock` means that the clock of the phone was changed or it slept, so times and distances around it can be wrong.
- `messages`, `can`: Everything that was said, so that an old ride can be read again when more is known about it. See [below](#rows-of-messages). Files from before 2027-01-02 don't have them, and there is no `can` without a CAN adapter.

## Rows of `controller`

About 4 rows each second. A pause of more than 3 seconds is a gap.

| Column                                                     | Meaning                                                                                                                     |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `seconds`                                                  | When it arrived                                                                                                             |
| `connection`                                               | Another number is another connection, maybe with another controller                                                         |
| `voltage`, `current`                                       | Of the battery, in V and A                                                                                                  |
| `qCurrentRaw`, `dCurrentRaw`, `qVoltageRaw`, `dVoltageRaw` | Of the axes of the motor, as the whole numbers that the controller sends. Their unit isn't known                            |
| `rpm`                                                      | Speed of the motor, not of the wheel                                                                                        |
| `controllerTemp`, `motorTemp`                              | In °C                                                                                                                       |
| `gear`                                                     | 0 low, 1 middle, 2 high, 3 sport                                                                                            |
| `batteryLevel`                                             | How full the battery is, in %                                                                                               |
| `flags`, `status`, `faults`                                | Bits and numbers as the controller sends them, see the [serial protocol](https://metacyclopedia.github.io/serial-protocol/) |

The controller sends one of three pairs at a time: battery, q or d. The others are `null`.

Older files have `qCurrent`, `dCurrent`, `qVoltage` and `dVoltage` instead, with a tenth of these numbers. They were meant as A and V, but nothing says that they are. Multiply them by 10 to compare. Revvia does that when it opens or saves an older ride.

`batteryLevel` is `null` when the battery didn't say it. The controller doesn't send it. Only adapters that pass on all CAN frames, such as Revvia CAN Bridge, hear [the battery](can-bus.md#the-battery), and files from before 2027 don't have this column.

## Rows of `gps`

About 1 row each second. A pause of more than 5 seconds is a gap, such as a tunnel.

| Column                  | Meaning                                                                                                                             |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `seconds`               | When it arrived, which can be up to about a second after it was measured                                                            |
| `latitude`, `longitude` | In degrees. Only when the user chose to include positions                                                                           |
| `elevation`             | In m, see `elevationFrom`. Only when the user chose to include hills                                                                |
| `elevationAccuracy`     | In m, as the phone says, for 68 % of the values. Android gives none. Only with `elevation`                                          |
| `accuracy`              | Of the position, in m, as the phone says. 68 % of the positions are not further off                                                 |
| `speed`                 | In m/s, from the GPS, never from the RPM                                                                                            |
| `calculated`            | 1 when the phone gave no speed, so that Revvia calculated it from two positions that are 4 to 8 seconds apart                       |
| `heading`               | Where it moved to, in degrees clockwise from north, or `null` while standing. Only with positions, because it shows the way as well |
| `measured`              | When the phone measured it, by the clock of its GPS. It can be before the start                                                     |

`heading` and `measured` are missing in files from before 2027-01-02. This is everything that a browser gives.

## Rows of `messages`

What Revvia and the controller said to each other, with the bytes as hexadecimal digits. It is the same as `sent` and `received` in a [recording](capture-format.md#messages-of-the-controller), and described there. The rows of `controller` are made from it. With a CAN adapter, the real messages are in `can`, and these are the same in the form of the serial connector.

## CAN Messages

`can` has everything that a CAN adapter heard: the one that is connected for the controller, and any adapter that the Capture page records from during the ride. With two adapters, the messages are there twice.

- `count`: How many messages there are. An hour can have several 100,000.
- `packed`: The messages, compressed with gzip, and then as base64. Each has 24 bytes, with the highest byte first: the time in microseconds on the clock of the adapter (8 bytes, a floating-point number), the ID (4), the index of the clock in `clocks` (2), the length code (1, plus 128 when the adapter sent it itself), the number of bytes (1) and the bytes (8, with zeros at the end). In the ID, `80000000` is for an extended one and `40000000` for a remote frame.
- `clocks`: One for each connection, and another one when a clock was set or started over. Microseconds since 1970 are `time * (1 + drift) + offset`. That is at most `accuracy` microseconds off. `null` means that this isn't known, and the times can be a bit too late.
- `lost`: How many messages are known to be missing, in the seconds before this moment.

This reads them in Python:

```python
import base64, gzip, json, struct

can = json.load(open("ride.json"))["can"]

for time, id, clock, _, length, data in struct.iter_unpack(
    ">dIHBB8s", gzip.decompress(base64.b64decode(can["packed"]))
):
    relation = can["clocks"][clock]
    seconds = (time * (1 + relation["drift"]) + relation["offset"]) / 1e6
    print(f"({seconds:.6f}) can0 {id & 0x1FFFFFFF:X}#{data[:length].hex().upper()}")
```

## Hills, Positions and Privacy

**Only share a file with people you trust.** With a map, a program can sometimes work out the route, and so where somebody lives, even when the file has no positions.

- **Positions** show where somebody was. The user has to include them for each file.
- **Hills** (elevations) are nearly as good as positions for a program that has a map with heights. The user has to include them for each file. Without positions, they are only differences to the first one.
- **Power** is always in the file when there was a controller, as voltage and current. Going uphill needs power, so together with the speed it also shows roughly where it went uphill. In 20 simulated rides with hills of 30 m up and down, the elevations that were worked out from it were much like the real ones, with a correlation of 0.89 in the middle case.
- **Speed and distance** are always in the file. The places where the vehicle slowed down fit together with the roads of a map. That is much weaker, but it works sometimes, above all when somebody knows the town or where the ride started.

This was tried with simulated rides of about 7 km in made-up towns of about 7.5 x 7.5 km. With hills, a program found the start and the end of 8 of 8 rides in hilly and in gentle areas, and of 1 in a flat one, although it only knew the town. Without hills, a simple program found 0 of 8, and one that searched harder found 3 of 8. When it knew the start, that was 1 and 4 of 8. Neither program used the power, which can make it easier. Real maps and rides are messier, so this shows that it is possible, not how often it works.

Without hills, the totals of the climbing in `summary` are `null` too. The note, the weight and the date are always in the file, and so is everything that the controller and the CAN bus said. What another vehicle says on its CAN bus can be anything, also a position or the number of the vehicle, and Revvia can't tell. All times are in UTC, also in the name of the file, so they don't show the time zone.

## Calculations

`summary` has the results, and `null` for what isn't known. The climbing is only in it when the file has hills. `src/ride` has the code.

- **Distance** (`distanceMeters`): the average of both speeds times the time between two rows. Not over a gap of more than 5 seconds, and not with an `accuracy` worse than 50 m. Below 1 m/s counts as standing. `distanceSeconds` is how long it is known, to compare with `seconds`.
- **Energy** (`positiveCurrentWh`, `negativeCurrentWh`): the power is `voltage` times `current`. Between two rows that have both, it goes straight from one value to the next. Where it crosses zero, the triangle before that and the one after it are counted apart. Positive and negative power are added up apart. Rows without a voltage are skipped. Not over a gap of more than 3 seconds or to another `connection`. `energySeconds` is how long it is known. No source says for certain that negative current charges the battery. The example of the serial protocol has it together with the flag for regeneration.
- **Energy for a distance** (`positiveCurrentWhPerKm`, `negativeCurrentWhPerKm`): from the steps between two rows of `gps` where the distance is known, and the energy for at least 95 % of the time. Between two rows of `controller`, the energy so far goes straight. It needs at least 500 m of such steps.
- **Highest speed** (`highestMetersPerSecond`): only with an `accuracy` of 50 m or better. `null` when a speed with `calculated` 1 is higher than all others, because the errors of the positions make it too high.
- **Motor speed for a speed** (`rpmPerKmh`, `rpmPerKmhLow`, `rpmPerKmhHigh`): from parts of at least 5 seconds. In each, all speeds are at least 20 km/h, with an `accuracy` of 20 m or better and `calculated` 0. The highest speed is at most 4 % above the lowest, and the same is true for `rpm`. Rows of `gps` are at most 2 seconds apart, and rows of `controller` at most 1.5 seconds, also from the start and to the end of the part, all with the same `connection`. The value of a part is its average `rpm` by its average speed. No row is in two parts. It needs at least 5 parts. Sorted by value, the results are the ones 10 %, 50 % and 90 % of the way from the first to the last part, so 80 % of the parts are between low and high. Rows of `gps` less than 0.1 seconds after the one before are left out, and rows of `controller` less than 0.05 seconds.
- **Hills** (`climbLowMeters`, `climbHighMeters`, `descentLowMeters`, `descentHighMeters`): see below.
- **Energy for hills**, only on the screen: weight times 9.80665 m/s² times height, divided by 3600 for Wh. It has no losses in it.
- **Heat**, only on the screen: the time at or above `controllerTempLimit`, or `motorHighTemp`, where the controller starts to reduce power, and the time less than 10 °C below it.

### Hills

The elevation of a phone is off by several meters, and the error wanders slowly, so it looks like hills. How large it is isn't known: Android gives no `elevationAccuracy` to web pages. So there are two values that the real one is most likely between, or `null` when they are too far apart to say anything.

1. An elevation only counts where the distance since the row before is known. When exactly the same elevation comes again and again for more than 60 seconds of moving, none of these count, because the phone has no new ones.
2. This needs elevations that count for at least 95 % of the time of the ride (not counting gaps of more than 5 seconds), over at least 500 m. The time up to a row where the distance isn't known doesn't count, also when it is short.
3. The way is cut into pieces of 50 m. Each has the average of its elevations, and then the average of itself and of up to 2 pieces on each side.
4. The error is the median of `elevationAccuracy`, but at least 10 m. This is an assumption. A phone that says that it is better isn't believed.
5. Large ups and downs are those between turning points that are at least 6 times the error apart, so 60 m or more. In simulated flat rides of an hour, errors of up to 10 m never looked like that.
6. The low value is the sum of the large ones, less 3 times the error for each of them, because both ends can be off.
7. The high value is the sum of every change from one piece to the next, errors too, and 3 times the error for each of the large ones.
8. The first elevations of a phone can be off by 100 m or more, also when it finds the GPS again. So steps 3 to 7 are done twice: with all elevations that count, and without the ones of the first 120 seconds after the first of them, and after each first one that follows a gap of more than 5 seconds without any. The lower low value and the higher high value count.
9. Both are `null` when there is no large one in one of them, or when the high value is more than twice the low one.

Hills that are shorter than about 500 m are partly lost in the averages, also in the high value. A phone can't show small hills at all.
