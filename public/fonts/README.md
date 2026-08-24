# Fonts

Self-hosted latin + latin-ext subsets, served from this directory so the site
makes no third-party requests.

| Family | Files | Licence |
|---|---|---|
| Instrument Serif | roman + italic, 400 | SIL Open Font License 1.1 |
| Inter | variable, 100–900 | SIL Open Font License 1.1 |

Both are OFL, which permits redistribution alongside this project. Full text:
https://openfontlicense.org

Regenerate by requesting the subsets from the Google Fonts CSS API with a
modern browser user agent, downloading each `woff2`, and rewriting the
`src: url(...)` lines to point at this directory. The resulting `@font-face`
block lives at the top of `public/css/site.css`.
