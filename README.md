# Nirawit Kanthachai · A Memoir in Data

A portfolio told like a summer photo album: soft film tones, polaroids, postcards
and slow light, inspired by 1970s coastal Americana. Plain static HTML, CSS and a
small vanilla JS file, ready for GitHub Pages. No build step and no dependencies.

## Pages

| New URL | Chapter (poetic) | Old URL (redirects here) |
| --- | --- | --- |
| `index.html` | Prologue · My Story (`#story`) · The Reels (`#reels`) · Send a Postcard (`#postcard`) | same |
| `zernike-cnn-optimization.html` | Reel 01 · Through the Looking Glass | `zernike.html` |
| `ct-scan-segmentation.html` | Reel 02 · Three Frames, One Memory | `ct_scan.html` |
| `credit-score-analysis.html` | Reel 03 · Small Fortunes | `credit_analysis.html` |
| `power-bi-sales-dashboard.html` | Reel 04 · Golden Hour Ledger | `landing.html` |
| `sql-data-cleaning.html` | Reel 05 · Sweeping the Sand | `sql_project.html` |
| `certifications.html` | Keepsakes | `cer.html` |
| `resume.html` | Paper Trail | `generic.html` |
| `suggestions.html` | Message in a Bottle | `suggestion.html` |
| `style-guide.html` | The Style Notebook (not in nav, `noindex`) | `elements.html` |
| `404.html` | Lost at Sea | new |

The old file names are tiny redirect pages (instant redirect, keeps any `#section`,
`noindex` + canonical), so old links, bookmarks and search results keep working.
Delete them once nothing points at the old addresses any more.

## Folders

```
assets/
  css/tokens.css      palette, fonts, type scale, motion: change the look here
  css/base.css        reset, typography, film grain, reduced-motion rules
  css/components.css  header, contents menu, buttons, polaroids, tickets,
                      film viewer, postcard form, keepsakes, footer
  css/pages.css       page layouts (home hero, story, reels grid, inner heroes)
  js/main.js          header state, contents dialog, scroll reveals, notebook
                      "unroll", certificate viewer, Formspree submit
  fonts/              self-hosted Bodoni Moda, Jost, Caveat, Pinyon Script (OFL)
  img/                original SVG illustrations (one per chapter) + favicon
```

## Common edits

* **Add a reel**: copy a reel page (for example `power-bi-sales-dashboard.html`), change the hero
  text, slate and the `film` block, then add a card to the `.reels` list in
  `index.html`, to the Contents menu and to the footer in every page.
* **Use a real photo**: replace any `assets/img/scene-*.svg` with a `.jpg`
  (square, around 1000 × 1000) and update the `src`. The polaroid frame and the
  film filter apply automatically.
* **Contact form**: posts to Formspree (`https://formspree.io/f/xnqeleqw`). With
  JavaScript it sends in place and shows a confirmation; without JavaScript it
  falls back to a normal form post.

## Credits

* Original structure: "Forty" by HTML5 UP (html5up.net, CCA 3.0, see `LICENSE.txt`).
  The visual design, markup and scripts have been fully rewritten.
* Fonts: Bodoni Moda, Jost, Caveat, Pinyon Script (SIL Open Font License, via Google Fonts).
* Illustrations: original SVG artwork made for this site.
