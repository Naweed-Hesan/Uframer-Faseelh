# Uframer-Faseelh

React export of the **Faseelh** Framer project (`2740e3a01b83ada0`), intended as the
source-of-truth handoff for rebuilding the website in code.

## Status

| Piece | State |
|---|---|
| Generated React components (`.jsx` + `.css`) | ✅ `example-framer-app/src/framer/` — all 20 |
| Runnable Vite + Tailwind demo app | ✅ `example-framer-app/` — builds clean |
| Framer design source (structure, tokens, CMS schema, layer tree) | ✅ `framer-design/` |

All 20 components exported from Framer project `2740e3a01b83ada0` are present and the
app builds (`vite build`, 61 modules, no errors).

## Quick start

```bash
cd example-framer-app
npm install
npm run dev
```

`src/App.tsx` renders a sample of the components with real content from the site.

## Re-exporting after Framer changes

The files in `src/framer/` are **generated — never hand-edit them.** After changing
anything in Framer, re-run the export and commit the result:

```bash
cd example-framer-app
npm run framer     # == unframer 2740e3a01b83ada0 --outDir src/framer
```

Requires a machine that can reach `unframer.co` and `framer.com`, signed in with the
same Google account as your Framer React Export plugin subscription.

### If the export is blocked by network policy

A Claude Code web/cloud session can only run this if these hosts are on the
environment's network egress allowlist — otherwise the CLI gets `403` on `CONNECT`:

```
unframer.co
www.unframer.co
framer.com
framerusercontent.com
app.framerstatic.com
```

Without them, export locally (or from the StackBlitz demo project) and commit the
`src/framer/` output by hand.

## What's in `framer-design/`

Captured live from the Framer project via the Framer MCP, so it's accurate as of the
last commit. This is what Claude (or any developer) needs to rebuild the site.

| Path | Contents |
|---|---|
| `project-structure.json` | All page routes, component names, and their Framer node IDs |
| `design-tokens.css` | Color styles and text styles as CSS custom properties + classes |
| `cms-schema.json` | The 4 CMS collections and every field ID / type |
| `code-components/` | The two hand-written Framer code components, verbatim TypeScript |
| `component-props.md` | Every component's props, types and Framer labels (generated) |
| `pages/home.xml` | Full layer tree for `/` — Desktop, Tablet and Phone breakpoints |

### Why only the home page

The Framer plugin API only exposes the page **currently open in the Framer app**, so a
session can read exactly one page's layer tree. `/` was the open page when this was
captured; every other page returns `Node is not a text node`.

To capture another page, open it in Framer and ask Claude to read that page's node ID
from `project-structure.json`. This is a workaround, not the real path — the unframer
export above covers all pages and components at once and produces actual React code.

`pages/home.xml` is still the most useful single artifact here: it names every section,
carries the real copy, spacing, colors and image URLs, and lists which component each
instance uses (`componentId`, cross-referenced in `project-structure.json`).

**Home page sections, in order:** Hero, About Us, Programs, Why Us, Awards, Pricing,
Testimonials, FAQs, Blog.

## Project overview

**Pages (11):** `/`, `/hero-2`, `/blog`, `/blog/:slug`, `/awards`, `/awards/:slug`,
`/contact`, `/privacy-policy`, `/terms-conditions`, `/refund-policy`, `/404`

**Components (18):** Navigation, Navigation Trigger, Navigation Link, Navigations Links,
Button, Form Button, Section Label, Achievement Card, Award Card, Testimonial Card,
FAQ Card, FAQs List, Feature Card, Blog Card, Pricing Plans, Social Media Icon,
Promo Code, Footer

**Code components (2):** `ReelCarousel.tsx`, `ImageComparisonSlider.tsx`

**CMS collections (4):** Awards, Blog, FAQs, Legal Pages

**Type:** Inter Display (regular + medium). **Palette:** black/cream/white neutrals with
a green (`rgb(96,112,89)`) and red (`rgb(235,77,109)`) accent.

The project has not been published, so there is no live or staging URL to reference.

## Reference

- unframer CLI + docs: https://github.com/remorses/unframer
- Framer React Export plugin: https://www.framer.com/marketplace/plugins/react-export/
