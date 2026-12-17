# POLYGON Website

A standalone Next.js + TypeScript web application for the POLYGON product experience. It lives separately from the translation engine and CLI.

## Current UI

The first website implementation includes:
- Editorial-style dark landing page and responsive navigation.
- POLYGON brand identity and universal-IR visual.
- Platform capabilities and four-stage translation pipeline.
- Six-language overview and 30-route scope explanation.
- Interactive language-selection workspace preview.
- Local-first/security principles and links to engineering documentation.

The workspace currently uses illustrative sample snippets. It is **not connected to a running translation engine yet** and does not claim to perform live code translation.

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

The website can be deployed independently from this folder as a Next.js application. For a Node-compatible host, set the project/root directory to `website`, install dependencies with `npm install`, build with `npm run build`, and start with `npm run start`.

The public marketing/docs experience can be hosted independently. Live translation features will additionally require the POLYGON local engine and local API to be installed and running on the user's machine. A hosted website alone cannot perform local compilation or verification. The browser UI will need a carefully secured connection to the local API when that integration is implemented.

For static export or a specific edge platform, configure the appropriate Next.js adapter and verify compatibility before deployment; this project currently uses the standard Next.js server build.

## Architecture boundary

- The CLI and local engine remain the primary product.
- The website is an optional user interface and documentation surface.
- Core translation must work if this directory is absent.
- The browser must never execute arbitrary compiler commands itself.

## Planned application areas

- Dashboard and recent projects.
- Translator editor with source/target selection.
- Compatibility matrix and feature-level support.
- Verification evidence and diagnostics.
- Project and artifact navigation.
- Settings for installed toolchains and optional integrations.
- Documentation for architecture, CLI, IR, language support, and security.

## Security requirements

- Connect to a loopback local API by default.
- Do not store provider secrets in browser local storage.
- Clearly show when optional external AI/MCP integrations are active.
- Treat source code, compiler diagnostics, and generated output as untrusted display content.
- Do not expose arbitrary filesystem or shell execution through UI endpoints.
