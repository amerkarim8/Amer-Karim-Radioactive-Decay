import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const D = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("what is left after a time", () => {
  close(D.remaining(80, 5, 15), 10, 1e-12, "80 g after three half-lives of five days");
  close(D.remaining(80, 5, 0), 80, 1e-12, "no time at all");
  close(D.remaining(80, 5, 5), 40, 1e-12, "one half-life");
  close(D.remaining(1, 5730, 11460), 0.25, 1e-12, "carbon over two of its half-lives");
  assert.throws(() => D.remaining(80, 0, 5), /أكبر من صفر/);
  assert.throws(() => D.remaining(80, 5, -1), /سالب/);
});

test("counting the half-lives", () => {
  close(D.halfLivesElapsed(5, 15), 3, 1e-12, "fifteen days of a five day half-life");
  close(D.halfLivesElapsed(5730, 11460), 2, 1e-12, "carbon dating");
  assert.throws(() => D.halfLivesElapsed(0, 15), /أكبر من صفر/);
});

test("the half-life from a measurement", () => {
  close(D.halfLifeFrom(80, 10, 15), 5, 1e-9, "80 down to 10 in fifteen days");
  close(D.halfLifeFrom(2, 1, 8), 8, 1e-9, "halving in eight days");
  assert.throws(() => D.halfLifeFrom(10, 10, 5), /أقل من الابتدائية/);
  assert.throws(() => D.halfLifeFrom(10, 12, 5), /أقل من الابتدائية/);
});

test("the activity of a source, and the time to fall to an amount", () => {
  close(D.activityAfter(400, 8, 24), 50, 1e-12, "400 Bq through three half-lives of eight days");
  close(D.activityAfter(400, 8, 0), 400, 1e-12, "at the start");
  close(D.timeToReach(80, 10, 5), 15, 1e-9, "80 g down to 10 g");
  close(D.timeToReach(2, 1, 5730), 5730, 1e-9, "halving takes exactly one half-life");
  assert.throws(() => D.timeToReach(10, 10, 5), /أقل من الابتدائية/);
});

test("the decay constant and the age of a sample", () => {
  close(D.decayConstant(5), 0.13862944, 1e-8, "ln2 over five");
  close(D.ageFromRatio(0.25, 5730), 11460, 1e-9, "a quarter left is two half-lives old");
  close(D.ageFromRatio(0.5, 5730), 5730, 1e-9, "half left is one");
  assert.throws(() => D.ageFromRatio(1, 5730), /أكبر من صفر/);
  assert.throws(() => D.ageFromRatio(0, 5730), /أكبر من صفر/);
});

test("the table of amounts, one row per half-life", () => {
  const rows = D.afterEachHalfLife(80, 5, 4);
  assert.equal(rows.length, 5, "the start plus four half-lives");
  close(rows[0], 80, 1e-12, "the start");
  close(rows[2], 20, 1e-12, "two half-lives");
  close(rows[4], 5, 1e-12, "four");
  assert.throws(() => D.afterEachHalfLife(80, 5, 0), /عدد صحيح/);
  assert.throws(() => D.afterEachHalfLife(80, 5, 1.5), /عدد صحيح/);
});