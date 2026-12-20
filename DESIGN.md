# Merrow & Lisle: design DNA

Merrow & Lisle Private Real Estate, a fictional six-principal brokerage on the Connecticut Gold Coast (Greenwich, Darien, Westport) since 1998, selling a few remarkable houses a year, many off-market, under four published mandates: Buyer Search, Private Treaty, Signature Listing and Estate Mandate.

This file is for whoever extends the site next, a person or an AI assistant. Read it before adding a page or a section, then match the voice below instead of inventing a new one.

## Identity

- Business: Merrow & Lisle
- Niche: A luxury real estate brokerage: listings, services, fees
- Voice: real copy, specific numbers, no filler. Never lorem ipsum.
- Art direction: the materials of a restored Gold Coast house, Crittall steel windows set in travertine, with the carved lettering of an engraved address plate. The signature move is the steel window frame around every feature photo.

## Palette

| Token | Hex | Use |
|---|---|---|
| `--travertine` | `#f2ede5` | Page background, warm travertine |
| `--paper` | `#fbf8f3` | Dossier cards, plan cards, team cards, table |
| `--stone` | `#e6ddd0` | Listings, comparison, team and closing bands; table header |
| `--line` | `#d2c6b6` | Hairlines and card borders |
| `--ink` | `#1f171c` | Text, heavy rules, ghost buttons |
| `--ink-2` | `#5b4e55` | Secondary text |
| `--bronze` | `#7f4f2d` | Accent italics, kickers, numerals, focus rings on light grounds |
| `--aubergine` | `#2a1822` | Steel window frames, primary buttons, private treaty band, featured plan, footer |
| `--aubergine-2` | `#3a2431` | Floor plan card, button hover |
| `--line-dark` | `#56404c` | Rules on aubergine |
| `--champagne` | `#d9c196` | Accents, figures and focus rings on aubergine; badges |
| `--on-dark` | `#f4ede4` | Text on aubergine |
| `--mist` | `#c2b2ba` | Secondary text on aubergine |

Accent (primary buttons, the chat button): `#2a1822`, the aubergine of the steel frames.

## Type

Marcellus (a flared, inscriptional roman, like a carved address plate) for headlines, prices, figures, lot plates and monograms, paired with Albert Sans for body copy, tracked uppercase labels and buttons. Newsreader Italic (300) is the accent voice: headline turns, testimonials and listing notes. Fluid `clamp()` scale on `:root`, `--step--1` to `--step-5`.

Families loaded: Albert Sans, Marcellus, Newsreader.

## Scale and spacing

- `--step--1`: `clamp(0.82rem, 0.8rem + 0.1vw, 0.88rem)`
- `--step-0`: `clamp(1rem, 0.96rem + 0.2vw, 1.1rem)`
- `--step-1`: `clamp(1.2rem, 1.1rem + 0.4vw, 1.4rem)`
- `--step-2`: `clamp(1.45rem, 1.25rem + 0.8vw, 1.9rem)`
- `--step-3`: `clamp(1.8rem, 1.45rem + 1.5vw, 2.7rem)`
- `--step-4`: `clamp(2.2rem, 1.6rem + 2.6vw, 3.8rem)`
- `--step-5`: `clamp(2.5rem, 1.6rem + 4vw, 5.1rem)`
- `--space-2xs`: `0.35rem`
- `--space-xs`: `0.6rem`
- `--space-s`: `1rem`
- `--space-m`: `1.5rem`
- `--space-l`: `2.5rem`
- `--space-xl`: `4rem`
- `--space-section`: `clamp(4rem, 2.8rem + 5vw, 8rem)`

## Signature moves

1. **Steel windows.** Every feature photo sits in an aubergine steel frame with a transom bar and divided lites above it, drawn in CSS gradients over the image (`.window`), like a Crittall window looking out at the house. The logo mark is the same window.
2. **Listing dossiers.** Each listing is a numbered dossier: an engraved "No. 02" plate, a status tag, the neighborhood in tracked caps, a Marcellus price, and a four-cell spec rail (beds, baths, acres, square feet) divided by hairlines.
3. **Private treaty band.** An off-market house is shown only as a champagne line floor plan (inline SVG) on aubergine, beside the three-step private sale process.
4. **Fee ledger.** Published rates with a toggle that restates every fee in dollars on the firm's $6.5M median sale, plus a comparison table whose row labels stay pinned while it scrolls on phones.

## Page anatomy

Each page is one `<main>` of sections, in this order:

- **index**: `.hero`, `.section`, `.section`, `.section`, `.section`, `.section`
- **pricing**: `.page-hero`, `.section`, `.section`, `.section`, `.section`
- **about**: `.page-hero`, `.section`, `.section`, `.section`, `.section`, `.section`
- **contact**: `.page-hero`, `.section` (the enquiry dossier: a `.dossier` form with a "No. 00" plate, beside the offices and hours), `.section.on-dark` (what happens next, `.steps` beside a `.window`)
- **blog** (the Journal, "The Avenue Letter"): `.page-hero`, `.section` holding `.post-list` of `.post-card` letters (a "Letter" plate on the post's cover sitting on a steel sill) and the `.pagination` bar of newer and older links
- **blog-post**: one `<article class="post">`: `.post-head` with the meta line, the post's cover in a `.window`, then `.post-body` prose at about 68 characters a line, a drop cap, hairline-ruled `h2`s, a diamond-bulleted list and an aubergine-ruled quote

Each post's cover is `assets/img/blog/<slug>.svg`: a champagne line drawing on aubergine over a faint drafting grid, an elevation, a plan or a section in the manner of the private treaty floor plan. Each post closes with its principal's name in italics.

Shared across pages: the header (skip link, logo, nav, one primary button to the contact page) and the footer (logo, link columns, copyright, the theme credit).

## Motion

No keyframes. Every animation stops under `prefers-reduced-motion: reduce`.

## Rules

- One `h1` per page, headings in order, every image with meaningful `alt`.
- Text contrast at least 4.5:1 on every ground.
- No horizontal scroll from 360px to 1440px wide.
- No em dashes anywhere. Use a comma, a colon, parentheses or a new sentence.
- Behavior lives in `assets/js/main.js`, never inline in HTML or SVG.
- New sections reuse the existing tokens and class patterns before adding any.

## References

- The Agency (theagencyre.com): editorial serif headlines with italic accent words, and quiet listing cards that show only name, place and price.
- Knight Frank (knightfrank.com): a confident numbers band ("130 years", "600+ offices") and dark, full-bleed photography.
- Village Properties (Luxury Presence, Awwwards SOTD 2025): architecture as brand, framing photos in a local building motif. Merrow & Lisle swaps its Spanish Revival arches for New England steel windows.
