# Fonts

Self-hosted subsets of the Hokage Dev brand fonts (no requests to Google Fonts, fits the CSP `font-src 'self'`).

| File | Font | Weights | Characters |
|---|---|---|---|
| `manrope-latin.woff2` | Manrope | 500–800 (variable) | Basic Latin, Russian punctuation |
| `manrope-cyrillic.woff2` | Manrope | 500–800 (variable) | Russian alphabet |
| `unbounded-latin.woff2` | Unbounded | 600–700 (variable) | Basic Latin |
| `unbounded-cyrillic.woff2` | Unbounded | 600–700 (variable) | Russian alphabet |

Manrope © Mikhail Sharanda, Unbounded © The Unbounded Project Authors. Both are licensed under the SIL Open Font License 1.1: https://openfontlicense.org

Made with fontTools (`instancer` to limit the weight axis, then `pyftsubset`-style subsetting to the character sets above). If you add text with other characters (for example Kazakh letters), regenerate the subsets from the full fonts.

The `… Fallback` faces in the CSS resize local Arial / Liberation Sans and Roboto to the widths of these fonts, so that the swap does not move the page. Spaces, Latin and Cyrillic are sized separately. If you replace a font, measure the ratios again; `test/pages.mjs` fails when the page starts to jump.
