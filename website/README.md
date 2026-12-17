# POLYGON Website

A standalone Next.js + TypeScript experience for POLYGON. The website is an optional interface and documentation surface; the CLI and local translation engine remain the core product.

## Design system

- Near-black editorial canvas with violet and cyan as the primary accents; emerald is reserved for operational/status indicators.
- Instrument Serif for large editorial headings and brand moments; Inter for UI and body text; DM Mono for technical labels.
- Interactive OGL/WebGL LightRays hero background with pointer response.
- Ambient orbital language map, floating language nodes, and restrained entrance/hover motion.
- Scroll-stacking principle cards and two opposing, edge-masked marquee rails.
- Reduced-motion mode turns the animated rails into a readable static layout and removes the sticky stacking mechanic.
- Responsive layout designed to reflow for narrow screens.

## Current UI

- Landing page, product architecture, pipeline, six-language scope and 30-route overview.
- Interactive language-selection workspace preview.
- Stacking cards explaining the core product principles.
- Motion rails containing POLYGON design principles (not customer testimonials).
- Local-first/security principles and engineering documentation links.

The workspace uses illustrative sample snippets. It is **not connected to a running translation engine yet** and does not claim to perform live code translation.

## Run locally

Requirements: Node.js 20.9+.

```bash
cd website
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm run start
```

## Deployment boundary

Deploy this folder independently as a Next.js application. Set the deployment root directory to `website`, install dependencies with `npm install`, build with `npm run build`, and use `npm run start` on a Node-compatible host.

For Cloudflare, configure the compatible OpenNext adapter and verify the build against the selected Workers runtime. The website folder is the deployment target for the web frontend, but a hosted website alone cannot compile or verify local source code. Live translation requires the POLYGON local engine and a secured local API connection on the user's machine.

## Architecture boundary

- Core translation must work if this directory is absent.
- The browser must not execute arbitrary compiler commands.
- The local API should bind to loopback by default and validate origin, permissions, and requests.
- Never store provider secrets in browser local storage.
- Optional AI/MCP integrations must be clearly disclosed to the user.

## Security requirements

- Treat source code, compiler diagnostics, and generated output as untrusted display content.
- Do not expose arbitrary filesystem or shell execution through UI endpoints.
- Keep external AI/provider credentials out of frontend bundles.
