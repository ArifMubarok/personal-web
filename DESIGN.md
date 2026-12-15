---
name: Arif Rahman Mubarok, Personal Site
description: A light, calm portfolio set like a well-printed CV, with invoice line items as its one recurring motif.
dial: "ENERGY 2 / RHYTHM 2 / MOTION 1"
colors:
  paper: "#f7f6f1"
  surface: "#ffffff"
  line: "#e2dfd6"
  leader: "#c4bfb2"
  ink: "#16191d"
  muted: "#555b62"
  accent: "#0b6e4f"
  accent-hover: "#0a5c42"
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
  figure:
    fontFamily: "Newsreader, Georgia, serif"
    fontWeight: 500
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

**North star: "The well-set CV."** The site should read like a CV a careful typesetter printed: warm
paper, dark ink, a serif for headings, and every fact easy to find. The goal set by the owner was a
fresh feel with the CV's message landing clearly, so the content does the work and the design stays
out of its way.

Design read: a personal CV and portfolio for recruiters and potential clients, in a light editorial
document style. **Dial: ENERGY 2 / RHYTHM 2 / MOTION 1.**

- ENERGY 2: one confident serif headline with a green accent phrase; everything else is quiet.
- RHYTHM 2: sections share one container and heading style, with a few deliberate breaks (a white
  band for Selected work, a dark band for Contact, a flagship card, a three-column credentials block).
- MOTION 1: hover and focus states only. No scroll reveals, counters, marquees or loops.

**Identity motif: the invoice line item.** A label, a dotted leader, and a right-aligned figure in the
serif, like a row on an invoice or ledger. It ties the page to Arif's e-Invoice work and appears in the
"At a glance" card, the GPA row and the certification list (`.line-item` in `globals.css`).

## Colors

| Token | Hex | Use | Contrast on paper |
|---|---|---|---|
| paper | `#f7f6f1` | page ground | |
| surface | `#ffffff` | cards, the Selected work band | |
| line | `#e2dfd6` | borders and dividers | decorative |
| leader | `#c4bfb2` | dotted leaders in line items | decorative |
| ink | `#16191d` | headings, body, the Contact band | 16.3:1 |
| muted | `#555b62` | secondary text | 6.3:1 (6.9:1 on white) |
| accent | `#0b6e4f` | headline phrase, primary button, the "50" figure, focus ring | 5.8:1 (white on accent 6.3:1) |

**Why green:** a fresh, calm colour that reads as "settled and correct" (ledgers, approvals) rather than
the default tech blue or purple. **One accent rule:** green appears only on the headline's key phrase,
the primary "Email me" button, the flagship's "50" figure, link-underline hovers and the focus ring.
Never on backgrounds, icons or decoration.

**Theme:** light only, on purpose. The product is a document meant to be read and printed by
recruiters; a fixed paper-and-ink theme supports that, and there is no toggle to maintain.

## Typography

- **Newsreader** (headings, figures): a text serif with optical sizes. It makes the page read as a
  set document rather than an app, and its figures look good large in the line items.
- **IBM Plex Sans** (body, UI): plain, engineered, very legible at small sizes, with clear tabular
  numerals for dates. It suits an engineer's CV without leaning on a trendy default.
- Sizes: H1 `clamp(2.4rem, 5.2vw, 4.4rem)`; section titles `clamp(2rem, 3.6vw, 2.75rem)`; role and
  card titles 20–34px; body 17px; secondary text 15px. Nothing below 14px.
- One italic: the accent phrase in the H1. No uppercase tracked labels, no monospace.

## Layout and sections

Order follows how a recruiter reads a CV:

1. **Header** (sticky, solid paper, bottom border): name, four section links, a "Résumé (PDF)"
   button. Below `md` the links move into a Menu button (`aria-expanded`, closes on Escape and after a
   link is chosen).
2. **Intro:** a one-line identity strip, the H1 positioning statement, a summary, actions (Email me,
   Read my résumé, LinkedIn, GitHub), the availability line, and the "At a glance" card with the
   portrait and four CV figures as line items.
3. **Experience:** each role in two columns (dates and location on the left, role, description,
   "What I delivered" and stack on the right). Achievements are always visible, not collapsed.
4. **Selected work** (white band): the IRB e-Invoice pipeline as a flagship card with the ledger photo
   and the "50" figure, then the other four items as a two-column list. The flagship gets the space
   because it is the differentiator in PRODUCT.md.
5. **Skills and education:** stack and languages, education with GPA and honours, certifications as
   line items.
6. **Contact** (dark ink band): a direct question to the reader, then three large actions (email with
   the address visible, LinkedIn, résumé). GitHub stays out of this area per PRODUCT.md.
7. **Footer:** copyright and the ledger photo credit.

## Shapes, depth and motion

- Radii: 6px for controls, 12px for cards, 6px for the portrait. No pills.
- No shadows. Depth comes from paper vs white surfaces and 1px lines.
- Hover: buttons darken or invert, text links move their underline to green. Focus: a 2px green
  outline with offset. `cursor: pointer` is set once in the base layer.
- Smooth anchor scrolling is turned off under `prefers-reduced-motion`.

## Do's and don'ts

**Do**
- Keep every claim traceable to `src/data/profile.ts` and the CV.
- Use the line-item motif for any new figure or dated list.
- Check new copy for em dashes (the codebase has none) and generic CTAs.
- Check 390px for sideways scroll and 44px tap targets.

**Don't**
- Add scroll animations, counters or looping motion; the dial is MOTION 1.
- Spread the green beyond its listed uses.
- Add years or numbers to the work items that are not on the CV.
- Add a GitHub link to the Contact band.
