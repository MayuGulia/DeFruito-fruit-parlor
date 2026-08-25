# Glass Ledger Token Spec — NeoVision Studio (Phase 5)

Source of truth for look tokens. Words come from the Phase 4 Copy and Proof Sheet. Do not reopen Shopify, The Glass Ledger direction, or locked copy.

**Code files in this folder**

| File | Role |
|---|---|
| [tokens.css](./tokens.css) | `:root` variables, `@font-face`, reduced-motion |
| [components.css](./components.css) | Header, wordmark, nav, pill, plate, register, form field |
| [specimen.html](./specimen.html) | Local preview only — not a public product route |

Open `specimen.html` in a browser to inspect the house. Production later self-hosts OFL `.woff2` files under `/public/fonts/` (see Font plan). The specimen may load Google Fonts for preview only.

## A. Tokens

All values are **chosen, not observed from Shopify**. Exact CSS lives in `tokens.css`.

- Field `#DCE6EC`
- Plate `rgba(250, 252, 253, 0.76)`
- Solid `#F7FAFC`
- Ink `#10202B` / muted `#536673`
- Accent / register `#C85C3B` — one event per room
- Pill fill `#10202B` / text `#F7FAFC` on the pale field (dark pill; not Shopify white-on-pale)
- Linework and plate edge 1px graphite
- Header 72px desktop / 64px mobile
- Gutters 48px / 20px
- Pill radius `999px`, min hit area `48px`
- Focus ring `2px solid #C85C3B`, `4px` offset
- Motion: UI 180ms, reveal 420ms (max 12px), light sweep 650ms; looping off

## B. Font plan

| Family | Weights | Role | License |
|---|---|---|---|
| Space Grotesk | 600 | Display H1/H2 | SIL OFL 1.1 — keep OFL.txt |
| Source Serif 4 | 400 / 500 | Editorial | SIL OFL 1.1 — keep OFL.txt |
| Inter | 500 / 600 | UI | SIL OFL 1.1 — keep OFL.txt |

Self-host in product. Do not hotlink Shopify font files.

```
/public/fonts/
  SpaceGrotesk-SemiBold.woff2
  SourceSerif4-Regular.woff2
  SourceSerif4-Medium.woff2
  Inter-Medium.woff2
  Inter-SemiBold.woff2
  *-OFL.txt
```

Fallbacks: display → `system-ui`; editorial → Georgia; UI → `system-ui`.

## C. Components

Implemented in `components.css`. Fail conditions from the Phase 5 brief still apply:

- Header never disappears; mobile keeps the pill visible
- Wordmark is typeset (`NeoVision` + `Studio`), not a Shopify mark
- Nav is quiet text; Search is not required
- Pill label is **Start a project** → `/start` only
- Secondary links never gain a fill
- Plates use a single 1px edge, not a shadow stack
- Register marks are orthogonal; no Shopify paths
- Empty Corso plate is a dashed type fallback, not fake UI

## D. Specimen

Desktop 1440: field, 72px header, locked H1, one plate with copper corner, dark pill, `View the work >`, pending-Mayu dashed block, Corso type fallback.

Mobile 390: 64px header, wordmark + pill, collapsed menu, 20px gutter, 48px hit areas.

## E. Reduced motion

See `@media (prefers-reduced-motion: reduce)` in `tokens.css`. Field, plate, H1, pill, and proof labels remain.

## F. Do not implement in this folder

Ten routes, form submit, WebGL, CMS, invented case copy, stock Mayu, sixth case, public pricing, Shopify geometry.

## G. Handoff to Phase 6

CSS already covers field, plate, edge, light sweep, rails, empty frames.

Phase 6 still commissions (optional texture, new mark drawings if CSS is not enough, real captures when approved). Never Shopify paintings or fake Corso UI.

## H. Inspection

1. Field colour is `#DCE6EC`.
2. Pill is top-right (and in the specimen hero), **Start a project**, `/start`, dark on pale.
3. Pill is the only high-contrast control.
4. Empty Corso plate is missing proof, not a fake website.
5. With motion off, it is still the studio.

*Synthesised from Phases 1, 3, and 4 · August 2026*
