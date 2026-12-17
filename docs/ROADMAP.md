# POLYGON v1.0.0 Roadmap

This roadmap defines engineering workstreams and acceptance gates. It is not a statement that the features are already implemented.

## Phase 0 — Repository and engineering foundation
- Establish CMake/C++20 and Python project configuration.
- Add formatting, linting, static analysis, and CI.
- Define error model, logging, diagnostics, configuration, and test conventions.
- Add platform/toolchain detection and reproducible fixtures.

**Gate:** clean build and baseline CI on supported development platforms.

## Phase 1 — Universal IR
- Define schema, type model, symbols, control flow, memory/effect semantics, source maps, and metadata.
- Implement parser/serializer and validator.
- Add schema versioning and compatibility tests.

**Gate:** representative programs from all six languages can be represented without silently dropping unsupported semantics.

## Phase 2 — Language frontends
- Implement Python, C++, Rust, Java, JavaScript, and Go frontends.
- Resolve scopes and types to the documented degree.
- Emit source maps and diagnostics.

**Gate:** frontend conformance fixtures and explicit unsupported-feature behavior.

## Phase 3 — Language backends
- Implement six IR-to-source backends.
- Add target-specific compatibility passes and deterministic generation.
- Preserve readable output and useful source locations.

**Gate:** backend fixture suite compiles for supported constructs.

## Phase 4 — Thirty-route matrix
- Compose each frontend with each different target backend.
- Publish route-specific feature matrices.
- Add end-to-end fixtures for all 30 directed routes.

**Gate:** every route has measurable, tested coverage; unsupported cases fail honestly.

## Phase 5 — Verification engine
- Integrate target compilers and runtimes.
- Build isolated worker execution and resource controls.
- Add differential, fuzz, and regression testing.
- Produce evidence-based reports.

**Gate:** end-to-end test evidence and security review of worker boundaries.

## Phase 6 — CLI and local storage
- Deliver translate, inspect, verify, report, and config workflows.
- Add SQLite metadata and filesystem artifact management.
- Keep the primary workflow usable without a web UI.

**Gate:** documented offline CLI workflows.

## Phase 7 — MCP and optional BYOAI
- Implement POLYGON MCP Server.
- Implement optional MCP Client and separate provider/CLI adapters.
- Add permissions, consent, credential storage, and audit records.

**Gate:** core works with integrations disabled; integration tests cover opt-in paths.

## Phase 8 — Website and release engineering
- Build the separate website in `website/`.
- Publish documentation, feature compatibility, security model, and downloads/releases when available.
- Add packaging, signed artifacts, SBOM, release checks, and installation guides.

**Gate:** release candidate passes route, verification, security, and packaging gates.
