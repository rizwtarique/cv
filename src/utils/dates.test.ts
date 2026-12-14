import test from "node:test";
import assert from "node:assert/strict";
import {
  getBirthdayCountdown,
  getIstDateParts,
  getLoveDuration,
  istMidnightUtcMs,
  parseIsoDate,
} from "./dates";

test("parseIsoDate accepts valid YYYY-MM-DD and rejects placeholders", () => {
  assert.deepEqual(parseIsoDate("2002-08-24"), { year: 2002, month: 8, day: 24 });
  assert.equal(parseIsoDate("[BIRTHDAY DATE]"), null);
  assert.equal(parseIsoDate("2023-02-30"), null);
  assert.equal(parseIsoDate("not-a-date"), null);
});

test("getIstDateParts converts UTC timestamp accurately to India Standard Time", () => {
  // 2026-12-14 20:00:00 UTC is 2026-12-15 01:30:00 IST
  const utc = new Date("2026-12-14T20:00:00Z");
  const ist = getIstDateParts(utc);
  assert.equal(ist.year, 2026);
  assert.equal(ist.month, 12);
  assert.equal(ist.day, 15);
  assert.equal(ist.hour, 1);
  assert.equal(ist.minute, 30);
});

test("getBirthdayCountdown detects birthday today in IST", () => {
  // 2026-12-14 19:00:00 UTC -> 2026-12-15 00:30:00 IST
  const now = new Date("2026-12-14T19:00:00Z");
  const result = getBirthdayCountdown("2001-12-15", now);
  assert.equal(result.isBirthdayToday, true);
  assert.equal(result.isPlaceholder, false);
  assert.equal(result.days, 0);
});

test("getBirthdayCountdown rolls over to next year after birthday passes in IST", () => {
  // 2026-12-15 12:00:00 IST
  const now = new Date(istMidnightUtcMs(2026, 12, 15) + 12 * 3600 * 1000);
  const result = getBirthdayCountdown("2001-12-14", now);
  assert.equal(result.isBirthdayToday, false);
  assert.equal(result.isPlaceholder, false);
  assert.ok(result.days >= 363 && result.days <= 365);
});

test("getLoveDuration computes exact days, hours, minutes, seconds since anniversary", () => {
  const start = istMidnightUtcMs(2024, 1, 1);
  const now = new Date(start + (10 * 86400 + 3 * 3600 + 25 * 60 + 9) * 1000);
  const duration = getLoveDuration("2024-01-01", now);
  assert.equal(duration.isPlaceholder, false);
  assert.equal(duration.days, 10);
  assert.equal(duration.hours, 3);
  assert.equal(duration.minutes, 25);
  assert.equal(duration.seconds, 9);
});

test("placeholders return non-NaN preview values flagged as isPlaceholder", () => {
  const bday = getBirthdayCountdown("[BIRTHDAY DATE]", new Date("2026-12-14T10:00:00Z"));
  const love = getLoveDuration("[ANNIVERSARY DATE]", new Date("2026-12-14T10:00:00Z"));
  assert.equal(bday.isPlaceholder, true);
  assert.equal(Number.isNaN(bday.days), false);
  assert.equal(love.isPlaceholder, true);
  assert.equal(love.days, 365);
});
