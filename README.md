# Formline Tools v1.2 — local draft (do not push)

This folder is a **scratch copy** of the live v1.1 site (`/workspace/formline-tools-v1.1/`, live at https://exxylxx.github.io/formline-tools/). It was prepared on 4 December 2026. **Do not overwrite v1.1, do not push to GitHub, and do not submit a new sitemap, until Eddy approves.**

The live Google Search Console meta tag is still on `index.html`:

`google-site-verification` = `7p165Yrh2pz_jYac0uzCP27ONS43dyVYkM1_qJrOAk4`

GSC query access remains 403 (`siteUnverifiedUser`). This draft does not try to verify the property.

## What was added

### ISO 286 fit landing pages (real tabulated data)

Each page has a unique title, description, canonical URL, FAQ + JSON-LD, a worked Ø25 mm example, and a 2–250 mm limits table computed from the same ISO 286-1/-2 tabulations as `assets/iso286.js` (preferred hole-basis fits, 1–500 mm). The interactive calculator on the page is pre-set to that fit. Values were cross-checked in Python against the JS engine (example: Ø25 H7/g6 clearance 7–41 µm; H7/h6 0–34 µm; H7/k6 transition −15 to +19 µm; H7/p6 interference 1–35 µm; H8/f7 clearance 20–74 µm).

| Page | URL (after a future deploy) |
|---|---|
| H7/g6 close sliding | `iso-286-h7-g6/` |
| H7/h6 locational clearance | `iso-286-h7-h6/` |
| H7/k6 locational transition | `iso-286-h7-k6/` |
| H7/p6 light press | `iso-286-h7-p6/` |
| H8/f7 free running | `iso-286-h8-f7/` |

The main calculator at `iso-286-fit-calculator/` now links to these guides. `assets/fit-ui.js` in **this draft only** accepts `?fit=H7/g6&d=25` and a `data-default` attribute. The live v1.1 file was not changed.

### Maker tools

- `heat-set-insert-screw-hole-sizes/` — ISO 273 clearance holes and typical metric-coarse tap drills for M2–M12 (standardised data). Heat-set insert hole diameters are **not** invented: they vary by manufacturer and are listed as a planned follow-up in `TOOL_PLAN.md`.
- `print-time-filament-calculator/` — a working first-pass estimator that shows a **range** (100 % solid mass vs infill-only mass, and extrusion time at a user-supplied volumetric rate). It is explicitly not a slicer.

`sitemap.xml` in this draft lists 12 URLs (the original 5 plus 5 fit guides plus 2 maker tools). Do not submit it until the draft is approved and deployed.

## What was not done

- No deploy, no GitHub push, no GSC verify attempt.
- The bundled SPA (`assets/main-v11.js`) still powers the original four calculator shells; new pages are static HTML in the same visual system (`assets/seo.css`).
- Further programmatic pages (H7/f7, H7/s6, H11/c11, per-class H7 / g6 / h6 pages, ISO 2768-mK static table, embeddable widget) are outlined in `TOOL_PLAN.md`, not built.

## Formline Studio

- Fiverr: https://www.fiverr.com/eddylee77
- Gumroad: https://formlinestudio.gumroad.com/l/ngafxx
- Printables teaser: https://www.printables.com/model/1940804-4-slot-cable-dock-desk-cable-organizer-no-supports
