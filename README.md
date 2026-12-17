# POLYGON

> **Any Language. Any Direction.**

POLYGON is a local-first Universal Code Translation & Verification Infrastructure. It translates programs across supported languages through a shared, versioned Universal Intermediate Representation (IR), then validates generated code with real toolchains and behavioral tests.

## Product direction

- Terminal-first, with an optional local web interface.
- Core translation and verification work offline.
- No mandatory cloud, AI model, API key, or remote service.
- Optional Bring Your Own AI (BYOAI) through provider adapters, CLI agents, and MCP integrations.
- Evidence-first results: compilation and test evidence, explicit limitations, and no claims of absolute correctness.

## v1.0.0 language scope

Python, C++, Rust, Java, JavaScript, and Go.

The release target is all **30 directed cross-language routes** (six source languages × five different target languages). This is a roadmap target, not a claim that every language feature is already implemented. Each route must publish a feature-compatibility matrix and clearly mark unsupported or partially supported constructs.

## Translation architecture

```text
Source Code
    │
    ▼
Language Frontend ──► Typed, Versioned Universal IR
                              │
                              ▼
                    Compatibility Passes
                              │
                              ▼
                       Language Backend
                              │
                              ▼
                       Generated Code
                              │
                              ▼
                     Verification Engine
```

There will be six independent frontends and six independent backends—not 30 pairwise hard-coded translators. The IR preserves types, symbols, control flow, memory/ownership semantics, exceptions, modules, runtime assumptions, source maps, and language-specific metadata where representable.

## Verification pipeline

1. Validate and parse the source.
2. Build and validate the Universal IR.
3. Generate target code.
4. Compile or type-check with the target toolchain.
5. Execute in an isolated, resource-limited environment.
6. Run differential tests and regression tests.
7. Diagnose mismatches; apply only supported fixes and retest.
8. Produce a report with evidence, compatibility notes, and limitations.

Untrusted code must run in OS-isolated workers. Network access is denied by default; filesystem access, processes, time, and resource consumption are restricted.

## Technology baseline

| Area | Baseline |
|---|---|
| Core engine and IR | C++20 |
| Orchestration and developer tooling | Python |
| Build | CMake |
| Optional local API | FastAPI |
| Optional web UI | Next.js + TypeScript |
| Local metadata and history | SQLite |
| Generated source and artifacts | Local filesystem |

Rust is one of the supported translation languages, not a required implementation language.

## Repository layout

- `core/` — engine, IR, semantic analysis, frontends, backends, transforms, verification, runtime.
- `apps/cli/` — primary command-line application.
- `apps/local-api/` — optional local API.
- `website/` — separate web application and its documentation.
- `integrations/` — MCP server/client and optional AI adapters.
- `storage/` — SQLite, filesystem, and local cache.
- `tests/` — unit, integration, differential, fuzz, regression, and route-matrix tests.
- `docs/` — architecture and engineering specifications.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Universal IR design](docs/IR_DESIGN.md)
- [Language support](docs/LANGUAGE_SUPPORT.md)
- [Verification](docs/VERIFICATION.md)
- [MCP and optional AI](docs/MCP_AND_AI.md)
- [Security](docs/SECURITY.md)
- [Roadmap](docs/ROADMAP.md)
- [Architecture decisions](docs/DECISIONS.md)
- [Website workspace](website/README.md)

## Project status

This repository is being established from the v1.0.0 architecture and roadmap. The language matrix is a target scope; implementation status must be reported per feature and route as work is completed.

## Guiding promise

**Translate with structure. Verify with evidence. Report limitations honestly.**
