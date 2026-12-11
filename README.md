# Amer Karim - Radioactive Decay

The radioactivity work that a single half-life calculation does not reach, as a working page: dating a
sample from the fraction of it that is left, the activity of a source after a time, and the table of what
is left after each half-life for drawing the curve. The plain "what is left" formula is kept as a short
recap, because the decay law itself has a fuller page of its own.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **Dating**, first: the age of a sample from the fraction of it that is left, `t-half ln(1/f) / ln2`,
  with how many half-lives that is and the decay constant beside it. A quarter left at 5730 years is
  11,460 years old.
- **The activity after a time**: the same law applied to a count rate, with the share of the original
  activity that is left as a percentage, so 400 Bq through three half-lives of eight days reads 50 Bq and
  12.5 per cent.
- **The table of half-lives**: the amount after each half-life with the time beside it, which is the
  table a graph of the decay is drawn from, for as many half-lives as you ask for.
- **A short recap** of what is left after a time, the half-life from a measurement, and the time to fall
  to an amount, with a link to
  [Amer-Karim-Modern-Physics](https://amerkarimhamdy.github.io/Amer-Karim-Modern-Physics/) for the
  decay law alongside the rest of the modern physics chapter.
- Refusals: a half-life or starting amount of zero or less, a negative time, a wanted amount that is not
  below the start, and a fraction that is not between zero and one.

The page and the tests keep the units straight by asking for the amount and the time in the same kind of
unit: the half-life and the elapsed time must share a unit, and the answers come back in it.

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