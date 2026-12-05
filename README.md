# UnitSprout Speed Conversion Reference

A small, dependency-free JavaScript reference library for converting speeds between:

- knots (`kn`, `kt`, `kts`)
- kilometers per hour (`km/h`, `kmh`, `kph`)
- miles per hour (`mph`)
- meters per second (`m/s`)
- feet per second (`ft/s`)

The project includes documented conversion constants, common unit aliases, examples, and automated tests using Node.js' built-in test runner.

**Related interactive tool:** [UnitSprout Knots to MPH Converter](https://throbbing-truth-9fe3.iabbas657.workers.dev/knots-to-kmh/)

## Why this project exists

Speed units vary by context. Knots are commonly used in marine and aviation contexts, while km/h and mph are common in road transport. This repository provides a small, reusable reference implementation for developers who need to convert between these units.

This library performs unit conversion only. It does not calculate wind speed, airspeed, ground speed, current, or navigation safety limits.

## Installation

The project currently has no runtime dependencies. Clone or download the repository and import the function from `src/index.js`.

```js
import { convertSpeed } from "./src/index.js";

const knots = convertSpeed(100, "km/h", "knots");
const mph = convertSpeed(100, "km/h", "mph");

console.log(knots); // approximately 53.9956803
console.log(mph);   // approximately 62.1371192
```

## Supported units and aliases

| Canonical unit | Common inputs accepted |
|---|---|
| `knots` | `knot`, `kn`, `kt`, `kts` |
| `km/h` | `kmh`, `kph`, `km/hr`, `kmph`, kilometer/kilometre per hour variants |
| `mph` | `mi/h`, mile/miles per hour |
| `m/s` | `mps`, meter/metre per second variants |
| `ft/s` | `fps`, foot/feet per second |

Unit text is matched case-insensitively. The conversion function expects the speed value as a finite JavaScript number; it does not parse formatted strings such as `"100 km/h"`.

## Conversion method

All conversions pass through meters per second. The factors below are the number of meters per second represented by one unit:

| Unit | Meters per second represented by 1 unit |
|---|---:|
| 1 knot | 1852 / 3600 m/s |
| 1 km/h | 1000 / 3600 m/s |
| 1 mph | 1609.344 / 3600 m/s |
| 1 m/s | 1 m/s |
| 1 ft/s | 0.3048 m/s |

The general conversion is:

```text
converted value = input value × source factor ÷ target factor
```

For example, 100 km/h is approximately 53.9956803 knots, 62.1371192 mph, 27.7777778 m/s, and 91.1344415 ft/s. Values returned by the library are not rounded; round only when formatting a value for display.

A knot is one international nautical mile per hour. The international nautical mile is exactly 1,852 meters. The international mile is exactly 1,609.344 meters, and the international foot is exactly 0.3048 meters.

## API

### `convertSpeed(value, fromUnit, toUnit)`

Returns a numeric conversion result.

- `value`: finite JavaScript number.
- `fromUnit`: supported source unit or alias.
- `toUnit`: supported target unit or alias.

Throws a `TypeError` for non-finite/non-numeric values or empty units, and a `RangeError` for unsupported units.

### `listSpeedUnits()`

Returns the five canonical unit IDs with display names and symbols.

## Run the tests

Requires Node.js 18 or later.

```bash
npm test
```

The tests cover the published example conversions, reverse conversions, aliases, same-unit conversions, and invalid inputs.

## References

- [NIST Guide to the SI — Appendix B conversion factors](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9)
- [NIST Handbook 133 — Appendix E, units of measurement](https://www.nist.gov/system/files/documents/2025/12/23/2026_NIST_HB133_AppendixE-20251222.pdf)
- [NOAA Ocean Service — What is a nautical mile?](https://oceanservice.noaa.gov/facts/nautical-mile-knot.html)

## Contributing

Bug reports, corrections to references, and improvements to test coverage are welcome. Please include the expected result, units, and a reliable reference for any proposed conversion-factor change.

## License

No license has been applied yet. Before allowing reuse or redistribution, the repository owner should choose and add an appropriate open-source license. GitHub's guidance explains [how to choose a license](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository).
---

## Copyright and permissions

Copyright © 2026 UnitSprout. All rights reserved.

This repository has no open-source licence. It is publicly available for viewing and educational reference.

No permission is granted to reuse, modify, redistribute, or commercially use this project outside the permissions provided by GitHub's Terms of Service.

For permission to use any part of this project beyond those permissions, please contact the repository owner.
