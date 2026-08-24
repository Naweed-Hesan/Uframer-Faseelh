# Uframer-Faseelh

React export of the **Faseelh** Framer project (`2740e3a01b83ada0`), intended as the
source-of-truth handoff for rebuilding the website in code.

## Status

| Piece | State |
|---|---|
| Framer design source (structure, tokens, CMS schema, code components) | ✅ in this repo, under `framer-design/` |
| Generated React components (`.jsx` + `.css`) via unframer CLI | ⛔ blocked — see [Running the export](#running-the-export) |

The generated React export could **not** be produced from the Claude Code session that
created this repo: the session's network egress policy blocks every Framer host the
`unframer` CLI needs (`403` on `CONNECT`). The export is one command away on any
machine with normal internet access — see below.

## Running the export

Requires Node 18+ and a machine that can reach `unframer.co` and `framer.com`.
Log in with the same Google account used for the Framer React Export plugin.

Create a full Vite + Tailwind example app with every component:

```bash
npx -y unframer example-app --outDir ./example-framer-app 2740e3a01b83ada0
cd example-framer-app
npm run dev
```

Or download the components into an existing app:

```bash
npx -y unframer --outDir src/framer 2740e3a01b83ada0
```

Re-run either command after changing anything in Framer — the `.jsx` files are
**generated**, never hand-edit them.

### If the export is blocked by network policy

In a Claude Code web/cloud session, add these hosts to the environment's network
egress allowlist, then re-run the command above:

```
unframer.co
www.unframer.co
framer.com
framerusercontent.com
app.framerstatic.com
```

## What's in `framer-design/`

Captured live from the Framer project via the Framer MCP, so it's accurate as of the
last commit. This is what Claude (or any developer) needs to rebuild the site.

| Path | Contents |
|---|---|
| `project-structure.json` | All page routes, component names, and their Framer node IDs |
| `design-tokens.css` | Color styles and text styles as CSS custom properties + classes |
| `cms-schema.json` | The 4 CMS collections and every field ID / type |
| `code-components/` | The two hand-written Framer code components, verbatim TypeScript |
| `pages/` | Layer-tree XML per page |
| `components/` | Layer-tree XML per component |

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
