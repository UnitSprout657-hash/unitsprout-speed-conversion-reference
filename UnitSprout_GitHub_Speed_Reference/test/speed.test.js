import test from "node:test";
import assert from "node:assert/strict";
import { convertSpeed, listSpeedUnits } from "../src/index.js";

function assertClose(actual, expected, tolerance = 1e-9) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `Expected ${actual} to be within ${tolerance} of ${expected}`
  );
}

test("lists the five supported speed units", () => {
  assert.deepEqual(
    listSpeedUnits().map((unit) => unit.id),
    ["knots", "km/h", "mph", "m/s", "ft/s"]
  );
});

test("converts 100 km/h to knots", () => {
  assertClose(convertSpeed(100, "km/h", "knots"), 53.99568034557235);
});

test("converts 100 km/h to mph", () => {
  assertClose(convertSpeed(100, "km/h", "mph"), 62.13711922373339);
});

test("converts 100 km/h to m/s", () => {
  assertClose(convertSpeed(100, "km/h", "m/s"), 27.77777777777778);
});

test("converts 100 km/h to ft/s", () => {
  assertClose(convertSpeed(100, "km/h", "ft/s"), 91.13444152814232);
});

test("supports common unit aliases", () => {
  assertClose(convertSpeed(10, "kts", "mph"), 11.507794480235425);
  assertClose(convertSpeed(10, "mph", "kt"), 8.689762419006478);
  assertClose(convertSpeed(10, "kmh", "kn"), 5.399568034557235);
});

test("a conversion to the same unit preserves the value", () => {
  assert.equal(convertSpeed(42.5, "knots", "kn"), 42.5);
});

test("rejects non-finite and non-numeric values", () => {
  assert.throws(() => convertSpeed("100", "km/h", "knots"), TypeError);
  assert.throws(() => convertSpeed(Number.NaN, "km/h", "knots"), TypeError);
  assert.throws(() => convertSpeed(Number.POSITIVE_INFINITY, "km/h", "knots"), TypeError);
});

test("rejects unsupported or empty units", () => {
  assert.throws(() => convertSpeed(10, "km/h", "lightyears/hour"), RangeError);
  assert.throws(() => convertSpeed(10, "", "knots"), TypeError);
});
