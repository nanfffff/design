"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { formatTime, phaseFor } = require("../timer.js");

test("formatTime formats minutes and seconds", () => {
  assert.equal(formatTime(0), "00:00");
  assert.equal(formatTime(65), "01:05");
  assert.equal(formatTime(25 * 60), "25:00");
});

test("phaseFor returns green, yellow, then red", () => {
  assert.equal(phaseFor(900, 1000), "green");
  assert.equal(phaseFor(200, 1000), "yellow");
  assert.equal(phaseFor(0, 1000), "red");
});
