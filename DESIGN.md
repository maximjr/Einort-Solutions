# EINORT landing page — design system

The source of truth is `static/assets/site.css` (tokens at the top) and
`static/assets/js/site.js`. This file explains the rules so a change keeps
the page consistent.

## Direction

- Dark navy hero and closing band; light "paper" sections between them.
  EINORT blue for every action and the one accent; no second accent colour.
- The product is the picture: real screenshots of the EINORT ERP demo
  (FR and EN), never mock-ups or stock images.
- The logo is used as supplied (`logo-mark.svg`), at its own ratio, never
  recoloured or stretched.
- No invented customers, figures, quotes or testimonials.

## Colour tokens

| Token                                      | Value                 | Use                                             |
| ------------------------------------------ | --------------------- | ----------------------------------------------- |
| `--ink`                                    | `#050d1a`             | Hero and footer ground, theme colour            |
| `--navy` / `--navy-2`                      | `#0a1a33` / `#0f2747` | Dark panels, frames                             |
| `--blue` / `--blue-hover`                  | `#1d4ed8` / `#1e40af` | Primary buttons, links, featured plan           |
| `--signal` / `--signal-soft`               | `#4f8cff` / `#9dbdff` | Accents on dark grounds (sync line, icons)      |
| `--paper` / `--white`                      | `#f5f7fb` / `#fff`    | Light section grounds, cards                    |
| `--text` / `--muted`                       | `#0b1626` / `#5b6b80` | Body text on light                              |
| `--on-dark` / `--on-dark-muted`            | `#e6ecf5` / `#a9b6cb` | Text on dark                                    |
| `--line` / `--line-strong` / `--line-dark` |                       | Borders                                         |
| `--ok` / `--warn`                          | `#4ade80` / `#fbbf24` | Online / offline state in the sync diagram only |

All text pairs pass WCAG AA (axe: 0 violations at 360 and 1280 px).

## Type

- Display: Plus Jakarta Sans (headings, prices). Body: DM Sans. Both self-hosted.
- Scale: `--fs-h1` clamp 2.35–4.6rem (tracking −0.03em, leading 1.04);
  `--fs-h2` clamp 1.85–3.1rem (−0.024em, 1.1); `--fs-h3` 1.2rem;
  `--fs-lead` 1.06–1.25rem; `--fs-small` 0.875rem. Body 1rem / 1.6.
- French text goes through `frenchSpaces()` (non-breaking space before `: ; ! ?`).
- Sentence case everywhere; no all-caps labels.

## Space, radius, shadow

- Spacing scale on a 4px base: `--s-1` 0.25rem to `--s-8` 4rem.
  Sections use `--section` (4.5–8.5rem); page gutter `--gutter`; content width `--wrap` 1200px.
- Radii: `--r-sm` 8 (buttons, chips), `--r-md` 12 (inputs, small cards),
  `--r-lg` 18 (tiles, plans), `--r-xl` 26 (hero frame, big panels).
- Shadows: `--sh-1` resting cards, `--sh-2` raised cards, `--sh-float` floating
  screenshots on dark.

## Buttons and links

- Primary: blue fill, white text, `--r-sm`, min height 44px. Hover `--blue-hover`
  and a 1px lift; active returns to 0.
- Secondary: outline on the current ground. One primary per group.
- Labels are a verb and an object ("Essayer la démo", "Ouvrir un compte").
- Focus: 2px `--focus` outline with offset, always visible on keyboard focus.

## Breakpoints

| Width  | Change                                                         |
| ------ | -------------------------------------------------------------- |
| ≥ 1280 | Full hero with floating panels; bento 12 columns               |
| < 1280 | Hero stage narrows                                             |
| < 1100 | Header links move into the menu button (only when scripts run) |
| < 1000 | Bento 6 columns; pricing stacks                                |
| < 900  | Floating hero panels hidden                                    |
| < 720  | Phone screenshot replaces the desktop frame; one column        |
| < 560  | Sync diagram turns vertical; bento 1 column                    |
| < 420  | Tighter header                                                 |

Checked at 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px with no horizontal overflow.

## Subject pages

- One page per search subject (`src/topics.ts`, text in `src/topics-en.ts` and `src/topics-fr.ts`).
  Dark heading band with one real screenshot, then rows: heading on the left, text on the right,
  a hairline between rows. No cards.
- `seo/keywords.csv` says which words belong to which page; `src/topics.test.ts` fails if a word
  is not in its page's text.
- Every claim is something the product does today. Guides exist where someone searches for them;
  two are in French only, and their language switch leads to the English home page.
- Below 560px a table becomes one block per row.

## Motion

- No animation library. Movement is CSS; the offline sequence uses the browser's own
  `Element.animate`. Nothing on the page waits for a script, and nothing starts hidden.
- Easing `--ease-out` `cubic-bezier(.22,1,.36,1)`; UI transitions `--t-fast`
  160ms and `--t-base` 240ms.
- Allowed moments only:
  1. The hero picture settles upwards once on load; the words do not move.
  2. Hero frame straightens from 9° as it scrolls (`animation-timeline: view()`).
  3. Feature tiles rise slightly as they enter (same technique, never faded).
  4. The offline-sync sequence: plays once when in view, with a replay button.
- Transforms and opacity only; no layout properties animated; no scroll hijacking,
  no smooth-scroll library, no pinning.
- `prefers-reduced-motion: reduce`: nothing animates, nothing stays hidden,
  the sync diagram shows its final state and the replay button is hidden.
- Without JavaScript: all content shows (all five role panels, monthly prices),
  and controls that need a script are hidden.

## Components

- Header: fixed, translucent (plain colour under 900px); gains `is-scrolled` after the hero. The current
  section's link is marked `is-current`.
- Role tabs: WAI-ARIA tabs (arrows, Home, End). The menu per role is computed from
  the app's own navigation and permission catalogue (`src/erp-menu.ts`, tested).
- Billing switch: monthly / yearly, swaps text from `data-m` / `data-y`.
- FAQ: native `<details>`; the height transition uses `::details-content`.
- Images: every `<img>` has width, height, alt, `srcset`; all are lazy; the hero picture of the
  current screen size is preloaded, so the hidden one is never downloaded.

## Security

CSP allows only same-origin scripts, styles, images, fonts and requests, with no
inline script or style. Do not add inline `style=` attributes or handlers.

## Speed

- Fonts are subsets (French and English letters, only the weights used). To add a letter or a
  weight, make a new file under a new name: the old address is cached for a year.
- The build minifies the stylesheet and the script.
