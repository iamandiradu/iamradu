# FIX|E DUCK Blueprint

Blueprint paper, mono labels and one yellow duck.

This is the visual language of Radu Iamandi's portfolio at [iamradu.ro](https://iamradu.ro) and of the FIX|E DUCK personal brand. Every page is an engineering drawing: a blue grid sheet, numbered sheets and figures, a title block at the bottom, and a rubber duck drawn as a technical schematic. The tone is precise on the surface and quietly funny underneath.

Source: `src/index.css`, `src/App.tsx` and `src/components/` in the `iamandiradu/iamradu` repository, plus the LinkedIn cover in `design/linkedin-cover/`.

## Content fundamentals

**Voice.** First person, plain and confident. Short sentences. No buzzwords, no exclamation marks. The joke is always in the framing, never in the facts: the facts (years, stacks, roles) stay exact.

**Drawing vocabulary.** Name things the way a drawing office would:

| Web concept | Blueprint name |
| --- | --- |
| Page section | Sheet (SHEET 02 … 05) |
| Project card | Figure (FIG. 01 …) |
| About table | Specification |
| Talks list | Field tests |
| Hobbies | Appendix (A.1 …) |
| Footer | Title block |
| Availability or news | Revision (REV C · …) |
| Page id | Drawing number (DWG NO. RI-001) |

**Labels** are uppercase mono with wide tracking (`label` style): `DWG NO. RI-001 · SHEET 01 OF 05`. Use the middle dot ` · ` to separate parts.

**Humour** lives in spec labels and dimension callouts: "Stage fright: Not detected", "Debug method: Rubber duck, explained out loud", "Ø14 DEBUG OPTIC". One dry line per block at most.

**The collab hint** is always phrased as a revision, never as a sales pitch: "REV C · open to collabs", "REV C · Seeking co-builders, side quests and good problems → say hi".

## Visual foundations

**Ground.** `paper` (#123a6e) with a two-level grid: `grid-minor` lines every 16px and `grid-major` lines every 96px. The grid is the brand; never put content on a flat colour without it unless the surface is a recessed panel (`paper-deep`).

**Ink.** Text and strokes are `ink`; secondary text and dimension lines are `ink-dim`; borders are `line` (ink at 55%). These three carry almost the whole page.

**One accent.** `duck` yellow is the only accent. It marks the brand caret, revision tags, figure corners, dates, links, the focus ring and the duck itself. Use it sparingly: if more than about 5% of a view is yellow, something is wrong. Text on yellow is always `duck-ink`. `beak` orange appears only on the duck's beak.

**Lines, not shadows.** Structure comes from 1px hairlines (`stroke-hairline`), 1.5px button borders and 2px frames. The only shadow is `shadow-offset`, a hard yellow offset on button hover. No blur, no gradients, no rounded corners (`radius-0`).

**Type.** Two families. Space Grotesk (`sans`) for names, headings and reading text. IBM Plex Mono (`mono`) for everything a drafter would letter by hand: labels, numbers, navigation, buttons, chips and the wordmark.

**Motion.** Things draw themselves in. SVG outlines animate with stroke-dashoffset (1.6s), sheet rules scale in from the left (1.2s), fills and labels fade in after the lines. Hover moves are small and physical: buttons lift 2px, figures 4px. Everything respects `prefers-reduced-motion`.

**Layout.** Content max width `content-max` (1120px), 24px gutters, 72px between sheets. Under `breakpoint-narrow` (820px) everything goes to one column.

## Iconography and imagery

There is no icon set. Arrows are typed characters (→) in mono. The only illustrations are the duck drawings in `assets/`: the full schematic (hero) and the filled duck mark (favicon, app icon). Draw any new illustration the same way: `ink` outlines at 2px, `ink-dim` dimension lines at 1px with arrowheads, mono labels, flat `duck` fill.

## Accessibility

- `ink` on `paper` 10:1, `ink-dim` on `paper` 6.2:1, `duck` on `paper` 7.8:1, `duck-ink` on `duck` 9.4:1. `beak` on `paper` is 4.8:1 and is never used for text.
- Focus ring: 2px dashed `duck`, offset 3px.
- The wordmark carries `aria-label="FIX|E DUCK"` so the caret is not read out.
- A skip link (duck yellow) sits before the top bar.

## Not synced

- No React bundle: components are documented as static HTML styled by `components/bundle.css`, which copies the site's CSS. The site's `Brand`, `DuckSchematic` and `Sheet` React components live in `src/components/`.
- Fluid sizes (`clamp()`) are recorded at their maximum; the usage notes give the full clamp.
- `color-mix()` surfaces (top bar 88%, figure 50% of `paper-deep`) are written as rgba in `bundle.css`.
