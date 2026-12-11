# Amer Karim - Radioactive Decay

The radioactivity part of the Thanawiya physics course as a working page: what is left of a sample
after a time, the half-life worked back out of a measurement, the activity of a source, the age of a
sample from the fraction of it left, and the decay constant.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **What is left**: `N = N0 (1/2)^(t / t-half)` for any amount and any time, with the number of
  half-lives that went by and a table of the amount after each half-life for a graph.
- **The half-life back**: `t-half = t ln2 / ln(N0 / N)` from a measurement of how much is left after a
  time, refusing a leftover amount that is not smaller than the start.
- **The activity**: the same law applied to a count rate, so 400 Bq through three half-lives of eight
  days leaves 50 Bq, and the time a sample takes to fall to a wanted amount.
- **Dating**: the age from the fraction of the sample that is left, `t-half ln(1/f) / ln2`, which gives
  two half-lives for a quarter left, and the decay constant `ln2 / t-half`.
- Refusals: a half-life or starting amount of zero or less, a negative time, a wanted amount that is not
  below the start, and a fraction that is not between zero and one.

The page and the tests keep the units straight by asking for the amount and the time in the same kind
of unit: the half-life and the elapsed time must share a unit, and the answers come back in it.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/radioactive-decay.test.mjs` - the suite.

## License

MIT, Amer Karim.