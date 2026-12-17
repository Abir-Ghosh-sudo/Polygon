# POLYGON Website

This directory is reserved for the separate POLYGON web application. It is intentionally independent from the core translation engine and CLI.

## Product boundary

- The CLI and local engine remain the primary product.
- The website is an optional local web interface and documentation surface.
- Core translation must work if this directory is absent or the web application is not installed.
- The local API is the boundary between the UI and engine; the browser must not execute arbitrary compiler commands itself.

## Planned stack

- Next.js
- TypeScript
- React
- Accessible, responsive UI components
- Local API client for communicating with the POLYGON local service

## Planned application areas

- **Dashboard:** recent projects, translation jobs, verification summaries.
- **Translator:** source/target selection, editor, generated output, diagnostics.
- **Compatibility:** per-route and per-feature support matrix.
- **Verification:** compile/test evidence, execution logs, mismatch details.
- **Projects:** local project history and artifact navigation.
- **Settings:** installed toolchains, local runtime settings, optional integrations.
- **Documentation:** architecture, CLI, IR, language support, security, and contribution guides.

## Initial directory proposal

```text
website/
├── README.md
├── package.json
├── next.config.ts
├── tsconfig.json
├── public/
└── src/
    ├── app/
    ├── components/
    ├── features/
    ├── lib/
    ├── hooks/
    └── styles/
```

## Security requirements

- Connect to loopback local API by default.
- Do not store provider secrets in browser local storage.
- Clearly show when optional external AI/MCP integrations are active.
- Treat source code, compiler diagnostics, and generated output as untrusted display content.
- Do not expose arbitrary filesystem or shell execution through UI endpoints.

The actual Next.js application will be added here in a later implementation phase; this folder currently defines its boundary and intended structure.
