# Design

Scope: every route. Pages render inside `EmberShell` (`components/home/EmberShell.tsx`). The older cream and orange components in `components/sections/` are no longer rendered; a few still export data used by live pages.

## Theme
Always-dark "ember" world: near-black space, dark ridgelines, and coral light.

## Tokens (`.ember` in `components/home/home.css`)
| Token | Value | Use |
|---|---|---|
| `--ink` | `#0a090a` | Page background |
| `--panel` | `#141013` | Cards |
| `--coral` | `#ff6a55` | Actions, emphasis, active states |
| `--pink` | `#ff3d9a` | End of the title gradient |
| `--text` / `--muted` | `#f7f1ee` / `#b9afad` | Primary / secondary text |
| `--line` | `rgba(255, 236, 232, .13)` | Hairlines and card borders |
| `--title-page` | 2.8 to 5.6rem | Page titles and the closing title |
| `--title-section` | 2.3 to 3.5rem | Every section title |
| `--section-space` | 64 to 110px | Space above and below a section |
| `--content` | 1240px max | Content width |
| `--control` | 56px | Main and outline button height |
| `--outline` | 1.5px white at 25% | Outline button border |
| `--surface`, `--hairline`, `--bevel` | | Card fill, border, and edge light |
| `--radius-panel` / `-card` / `-frame` / `-tile` | 28 / 22 / 18 / 14px | Large panels / cards / screenshots / icons and inputs |

Use the tokens instead of setting these values in a section's own file.

## Type
Poppins sets running text, the home hero, and project names (italic, 700 to 800). Kaushan Script sets page and section titles, with one phrase in the coral to pink gradient.

## Components
- Main button: `.hx-primary`, a coral pill with a dark arrow disc. The navigation button is the 44px compact version.
- Section label: `.tag`, a short coral line and uppercase text. A page label and the section label below it should differ.
- Add `.lit` to a card for the coral light that follows the pointer (`CardLight.tsx`).
- The home page features only projects that have an image. Missing screenshots elsewhere use `.shot-missing`. Never stand in another project's image.

## Motion
- Easing is `--ease` everywhere.
- The home hero plays once: disc, portrait, headline, wires, then tool chips.
- `Reveal.tsx` raises blocks that start below the fold. Add a selector to its list to include a new block.
- What I Do, Featured Projects, About, and Process have their own GSAP scroll scenes.
- Animate `transform`, `translate`, `scale`, and `opacity` only. All motion stops under `prefers-reduced-motion`.
