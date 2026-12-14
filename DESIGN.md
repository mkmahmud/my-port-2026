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
- Add `.lit` to a card for the coral light that follows the pointer (`PointerEffects.tsx`).
- The home page features only projects that have an image. Missing screenshots elsewhere use `.shot-missing`. Never stand in another project's image.

## Motion kit (`components/motion/`)
`EmberShell` runs the kit on every page. Sections only declare what they want, and server components can use all of it.

| Use | What it does |
|---|---|
| `data-reveal="rise / left / right / scale / flip / wipe"` | Plays once when the block scrolls in. Blocks arriving together are staggered. |
| `data-when="load"` with `--order` | Plays on the first paint. Use it above the fold. |
| `data-cascade` on a list | Its children pop in one after another. |
| `<Title text="What I *Build.*" />` | Script title that writes itself. Asterisks mark the gradient phrase, a newline breaks the line. |
| `<Typed text="$ ls" />` | Types a command when its card is revealed. |
| `<CountUp value={30} prefix="$" />` | Counts to a number. |
| `<Magnetic>` | Pulls a button toward the pointer. |
| `.lit`, `data-tilt` | Pointer light, and a card that leans toward the pointer. |
| `data-depth-root`, `data-depth` with `--depth` | Layers that shift with the pointer. |
| `data-drift`, `data-exit` | Parallax, and content that falls away as it leaves. |
| `.beam` | A light that runs around the border. Keep it to one card per view. |
| `data-loop` | Pauses endless animations inside it while off screen. |

Rules:
- Easing is `--ease`. Animate `transform`, `translate`, `scale`, `rotate`, `opacity`, and `clip-path`. The beam is the one exception.
- Put hover lifts on `transform` or `translate` without `animation`, and do not give one element two of `data-reveal`, `data-drift`, and `data-exit`.
- A parent that hides overflow around `data-drift` or `data-exit` must use `overflow: clip`.
- What I Do, Featured Projects, About, and Process also have their own GSAP scroll scenes.
- All motion stops under `prefers-reduced-motion`, and content is readable without JavaScript.
