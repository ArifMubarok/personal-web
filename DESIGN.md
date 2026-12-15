---
name: Arif Rahman Mubarok, Personal Site
description: A dark dashboard portfolio with terminal-style labels and editorial serif headlines, with a light theme behind an icon toggle.
dial: "ENERGY 3 / RHYTHM 2 / MOTION 1"
colors:
  dark:
    bg: "#0b0e11"
    surface: "#11161b"
    surface-2: "#171d24"
    line: "#232b34"
    leader: "#34404c"
    ink: "#e6edf3"
    muted: "#93a1ae"
    accent: "#3ddc97"
    accent-hover: "#6ae8b2"
  light:
    bg: "#f6f7f9"
    surface: "#ffffff"
    surface-2: "#eceff3"
    line: "#dde2e8"
    leader: "#c3cad2"
    ink: "#14181d"
    muted: "#55606b"
    accent: "#0a7d52"
    accent-hover: "#08653f"
typography:
  heading:
    fontFamily: "Newsreader, Georgia, serif"
    fontWeight: 500
    letterSpacing: "-0.015em to -0.02em"
  body:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, Menlo, monospace"
    fontWeight: 400
    fontVariantNumeric: "tabular-nums"
rounded:
  control: "6px"
  card: "12px"
spacing:
  container-margin: "clamp(16px, 5vw, 64px)"
  content-max: "1152px (max-w-6xl)"
  section-padding: "80px mobile, 112px desktop"
---

# Design System: Arif Rahman Mubarok, Personal Site

## Overview

**North star: "The engineer's dashboard."** The site reads like a calm developer dashboard with a
terminal inside it, and an editorial headline on top. Content stays the point: every claim comes from
the CV, and the styling frames it instead of competing with it.

Three ideas are combined on purpose:

- **Dashboard:** a near-black canvas, raised panels with 1px borders, and key figures shown as metric
  tiles.
- **Terminal:** mono labels and prompts (`$ cat experience.md`, `arif@jakarta ~ $ whoami`) in the
  accent green.
- **Editorial:** large Newsreader headlines with one italic accent phrase, and plain readable body
  text.

**Dial: ENERGY 3 / RHYTHM 2 / MOTION 1.** Hover and focus states only. No scroll reveals, counters,
marquees, blinking cursors or loops.

**Identity motif: the invoice line item.** A label, a dotted leader and a right-aligned figure, tying
the page to the e-Invoice work. It now appears in the certification list and the GPA row
(`.line-item` in `globals.css`). The "At a glance" figures moved to metric tiles.

## Colors

Colors are CSS variables in `src/app/globals.css`, mapped to Tailwind tokens (`bg-bg`, `bg-surface`,
`border-line`, `text-ink`, `text-muted`, `text-accent`). Dark is the default; the light theme is set
by `data-theme="light"` on `<html>`.

| Token | Dark | Light | Use |
|---|---|---|---|
| bg | `#0b0e11` | `#f6f7f9` | page ground |
| surface | `#11161b` | `#ffffff` | panels, the Selected work and Contact bands |
| surface-2 | `#171d24` | `#eceff3` | panel title bars |
| line | `#232b34` | `#dde2e8` | borders and dividers (decorative) |
| leader | `#34404c` | `#c3cad2` | dotted leaders in line items (decorative) |
| ink | `#e6edf3` | `#14181d` | headings and body |
| muted | `#93a1ae` | `#55606b` | secondary text |
| accent | `#3ddc97` | `#0a7d52` | prompts, key figures, primary button, focus ring |

Contrast (WCAG): ink on bg 16.4:1 dark and 16.6:1 light. Muted on bg 7.3:1 and 6.0:1. Accent on bg
11.0:1 and 4.8:1 (5.2:1 on surface in light). Text on the accent button (bg color) 11.0:1 and 4.8:1.

**One accent rule:** green is for the terminal prompt, the headline's key phrase, metric and key
figures, the primary button, active hover states and the focus ring. Not for large backgrounds or
decoration.

**Theme:** dark by default, with a light variant. The choice is stored in `localStorage` (`theme`) and
applied by a small inline script in `layout.tsx` before first paint, so there is no flash. The toggle
is an icon button (sun in dark mode, moon in light mode) in the header and in the mobile menu.

## Typography

- **Newsreader** (headlines): the editorial voice. H1, section titles and role titles.
- **IBM Plex Sans** (body): plain and legible. Descriptions, bullets and summaries.
- **JetBrains Mono** (terminal layer): nav links, buttons, prompts, dates, stack chips, metric figures,
  the footer. Always the same weight, with tabular figures.
- Sizes: H1 `clamp(2.4rem, 5.2vw, 4.4rem)`; section titles `clamp(2rem, 3.6vw, 2.75rem)`; body 17px;
  secondary text 15px; mono labels 13 to 15px. Nothing below 12px.
- One italic: the accent phrase in the H1.

## Layout and sections

1. **Header** (sticky, translucent `bg-bg/90` with blur, bottom border): `~/Name` in mono, four section
   links, the theme icon toggle and a "Resume (PDF)" outlined button. Below `md` these move into a Menu
   button (`aria-expanded`, closes on Escape and after a link is chosen).
2. **Intro:** a `arif@jakarta ~ $ whoami` line, the identity strip, the H1, summary, actions (Email me,
   Read my resume, LinkedIn, GitHub), the availability line, and a **metrics panel** with a title bar
   (`metrics / alturian-indonesia`), the portrait and four metric tiles.
3. **Experience:** each role in two columns (dates in accent mono and location on the left; role,
   description, `// what I delivered` and `stack:` on the right). Achievements are always visible.
4. **Selected work** (surface band): the IRB e-Invoice pipeline as a flagship card with a title bar and
   the "50" figure, then the other items as a two-column list. No photo: the card is text only.
5. **Skills and education:** stack as mono chips, languages, education with GPA, certifications as
   line items. Sub-headings are mono labels (`// stack`).
6. **Contact** (surface band): a `mail --to arif` prompt, a direct question, then three actions (email
   as the accent button with the address visible, LinkedIn, resume). GitHub stays out of this area per
   PRODUCT.md.
7. **Footer:** copyright in mono, with a top border.

Section headings are preceded by a prompt label (`.prompt` adds a green `$`).

## Shapes, depth and motion

- Radii: 6px for controls and chips, 12px for panels and cards. No pills.
- No shadows. Depth comes from bg vs surface vs surface-2 and 1px lines (`.panel` in `globals.css`).
- Hover: outlined buttons take the accent border and text, the primary button lightens to
  `accent-hover`, text links move their underline to the accent. Focus: a 2px accent outline with
  offset. `cursor: pointer` is set once in the base layer.
- Smooth anchor scrolling is turned off under `prefers-reduced-motion`.

## Do's and don'ts

**Do**
- Keep every claim traceable to `src/data/profile.ts` and the CV.
- Use the line-item motif for dated lists and the metric tile for new headline figures.
- Use mono only for the terminal layer (labels, prompts, figures, chips, nav), not for paragraphs.
- Check both themes, 390px for sideways scroll, and 44px tap targets.
- Check new copy for em dashes (the codebase has none) and generic CTAs.

**Don't**
- Add scroll animations, counters, typing effects or looping motion; the dial is MOTION 1.
- Spread the green beyond its listed uses.
- Add years or numbers to the work items that are not on the CV.
- Add a GitHub link to the Contact band.
- Put a photo behind the flagship work card; it is intentionally text only.
