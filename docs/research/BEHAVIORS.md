# Behaviors — clone target

## Global
- **Smooth scroll: Lenis** (`html.lenis lenis-autoToggle`). Default easing, ~1.0 duration feel.
- Body bg cream `#FEF9EF`, text near-black.
- Section entrances: elements **fade + translateY(~16–24px) → 0** as they enter viewport (Framer "appear" effect). Stagger on grouped items. Implement with IntersectionObserver reveal, ~0.6s ease-out, threshold ~0.15.

## Design tokens
- Cream `#FEF9EF` (254,249,239) — primary bg / text-on-dark
- Alt-cream `#F5EDE1` (245,237,225) — alternating section bg / hero subtext
- Terracotta `#99582A` (153,88,42) — accent: CTA fill, highlighted words, pills, highlighted pricing card
- Ink `#2A2B2F` (42,43,47) — headings + body
- Press logos muted: `rgba(153,88,41,0.48)`

## Type
- Display (hero H1 only): **Instrument Serif** 400 — 90px / lh 90 / -2.7px tracking
- Section H2: **Inter** 400 — 56px / -3.92px (problem H2 is 80px / -5.6px)
- About sub H3: Inter 400 — 28px / -1.68px
- Stat number: Inter 400 — 40px / -2.8px
- Service title: Inter 500 — 22px
- Price: Inter — 42px / -2.52px
- FAQ question: Inter 500 — 18px
- Eyebrow/label pill: 14px / 500 / -0.7px, cream text on terracotta pill
- Body: Inter ~16px, lh ~1.6, ink

## Components
- **Nav**: relative, cream. Links Inter ~14px. CTA = terracotta pill, radius 50px, padding 8/16, cream text. (Add subtle sticky-on-scroll for polish.)
- **Buttons**: pill radius 50px. Primary = terracotta bg + cream text. Secondary = transparent + border, ink text. Hover: slight darken / lift, 150ms.
- **Hero**: position relative full-viewport (h ~936), bg image cover + dark warm gradient overlay for text legibility, content bottom-left, stats row pinned lower-left.
- **Problem cards**: small rounded cards w/ avatar + line of text, absolutely positioned around centered heading; gentle float/reveal.
- **About**: 2-col, left image full-bleed, right terracotta panel (cream text) with signature image.
- **Services cards**: image top (rounded), title, desc; hover image zoom + lift.
- **Testimonials**: masonry/columns of quote cards (cream cards, subtle border), small avatar row, CTA.
- **Pricing**: 2 cards; highlighted card = terracotta bg cream text; feature list with check icons; CTA pill.
- **Process**: 3 columns, circular icon, title, desc.
- **FAQ**: accordion, click to expand, chevron rotate 180°, smooth max-height/opacity.
- **Footer**: big CTA H2 + pill, then 4-col link groups, copyright row.

## Responsive
- Desktop 1440 → padding 64px. Tablet 768 → grids collapse (services 4→2, pricing 2→1, footer 4→2), padding ~40px.
- Mobile 390 → single column everything, hero H1 ~44–48px, section H2 ~36px, padding 24px. Nav → hamburger/condensed.
