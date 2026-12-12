# Amer Karim - Prism and Deviation

The prism practical as a working page: the minimum deviation a prism of a given angle and glass gives, the
refractive index measured from it, the critical angle of that glass, and how far a prism spreads the colours
apart.

Every number on the page comes from `lib.js`, the same file the test suite runs.

- Live page: https://amerkarimhamdy.github.io/Amer-Karim-Prism-and-Deviation/
- Source: https://github.com/amerkarimhamdy/Amer-Karim-Prism-and-Deviation

## What it does

- **The minimum deviation**: from the prism angle and the refractive index, `Dm = 2 asin(n sin(A/2)) - A`,
  so a 60 degree prism of glass of index 1.5 gives 37.18 degrees, and index 1.6 gives 46.26.
- **The refractive index from a measurement**: the same relation the other way,
  `n = sin((A + Dm)/2) / sin(A/2)`, which is the calculation the practical asks for once Dm has been measured
  with a spectrometer. A minimum deviation of zero correctly comes back as index 1.
- **The critical angle** of the glass against the air, and against another medium such as water, which is the
  number the ray inside the prism has to stay under.
- **Dispersion**: the minimum deviation for the red and for the violet, and the angle between them, so the
  spread a prism throws on a screen can be worked out rather than guessed.
- Refusals: a prism angle that is not between 0 and 180 degrees, a negative deviation, a refractive index
  below 1, a prism so sharp and so dense that the light could not leave it, a critical angle asked for when
  the glass is not the denser medium, and a violet index lower than the red one.

## Run the tests

```bash
npm test
```

Eight groups cover the minimum deviation, the index from a measurement, the two directions agreeing for four
glasses, the critical angle, the dispersion, everything about one prism, what is refused, and the file
defining the global the page calls.

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`. One test loads the file in a bare context with no module, because Node takes the
`module.exports` path and would otherwise hide a broken browser global.

## Files

- `lib.js` - the deviation, the index, the critical angle and the dispersion, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/prism.test.mjs` - the suite.

## License

MIT, Amer Karim.