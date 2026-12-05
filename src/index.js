/**
 * UnitSprout speed conversion reference.
 *
 * All conversions pass through meters per second (m/s), using exact
 * definitions for the international nautical mile, mile, and foot.
 */

const UNIT_DEFINITIONS = Object.freeze({
  knots: Object.freeze({
    name: "knot",
    symbol: "kn",
    metersPerSecond: 1852 / 3600,
  }),
  "km/h": Object.freeze({
    name: "kilometer per hour",
    symbol: "km/h",
    metersPerSecond: 1000 / 3600,
  }),
  mph: Object.freeze({
    name: "mile per hour",
    symbol: "mph",
    metersPerSecond: 1609.344 / 3600,
  }),
  "m/s": Object.freeze({
    name: "meter per second",
    symbol: "m/s",
    metersPerSecond: 1,
  }),
  "ft/s": Object.freeze({
    name: "foot per second",
    symbol: "ft/s",
    metersPerSecond: 0.3048,
  }),
});

const UNIT_ALIASES = Object.freeze({
  kn: "knots",
  knot: "knots",
  knots: "knots",
  kt: "knots",
  kts: "knots",
  "km/h": "km/h",
  kmh: "km/h",
  kph: "km/h",
  "km/hr": "km/h",
  kmph: "km/h",
  kilometerperhour: "km/h",
  kilometersperhour: "km/h",
  kilometreperhour: "km/h",
  kilometresperhour: "km/h",
  mph: "mph",
  "mi/h": "mph",
  mileperhour: "mph",
  milesperhour: "mph",
  "m/s": "m/s",
  mps: "m/s",
  meterpersecond: "m/s",
  meterspersecond: "m/s",
  metrepersecond: "m/s",
  metrespersecond: "m/s",
  "ft/s": "ft/s",
  fps: "ft/s",
  footpersecond: "ft/s",
  feetpersecond: "ft/s",
});

function normalizeUnitInput(unit) {
  if (typeof unit !== "string" || unit.trim() === "") {
    throw new TypeError("A non-empty speed unit must be provided.");
  }

  return unit.toLowerCase().trim().replace(/\s+/g, "");
}

function resolveUnit(unit) {
  const normalized = normalizeUnitInput(unit);
  const canonical = Object.hasOwn(UNIT_ALIASES, normalized)
    ? UNIT_ALIASES[normalized]
    : undefined;

  if (!canonical) {
    throw new RangeError(`Unsupported speed unit: ${unit}`);
  }

  return canonical;
}

/**
 * Convert a speed value between knots, km/h, mph, m/s, and ft/s.
 *
 * @param {number} value A finite numeric speed value.
 * @param {string} fromUnit Source unit (for example, "km/h" or "knots").
 * @param {string} toUnit Target unit (for example, "knots" or "mph").
 * @returns {number} Converted value; not rounded for display.
 */
export function convertSpeed(value, fromUnit, toUnit) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError("Speed value must be a finite number.");
  }

  const from = resolveUnit(fromUnit);
  const to = resolveUnit(toUnit);

  return (
    (value * UNIT_DEFINITIONS[from].metersPerSecond) /
    UNIT_DEFINITIONS[to].metersPerSecond
  );
}

/** Return a copy of the supported units and their display labels. */
export function listSpeedUnits() {
  return Object.entries(UNIT_DEFINITIONS).map(([id, definition]) => ({
    id,
    name: definition.name,
    symbol: definition.symbol,
  }));
}
