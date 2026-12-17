# Architecture Decision Records

## ADR-001 — Product identity
**Decision:** Product name is POLYGON. Tagline: “Any Language. Any Direction.” Positioning: Universal Code Translation & Verification Infrastructure.

## ADR-002 — v1.0.0 language scope
**Decision:** Python, C++, Rust, Java, JavaScript, and Go. Target all 30 directed routes between different languages. This is scope, not a claim of complete language coverage.

## ADR-003 — Local-first execution
**Decision:** Core translation and verification run locally and offline. No mandatory cloud, AI model, API key, or remote service.

## ADR-004 — Optional AI and MCP
**Decision:** AI is BYOAI and optional. Support separate provider API, CLI agent, and MCP adapters. Implement both a POLYGON MCP Server and optional MCP Client as independent roles.

## ADR-005 — Shared Universal IR
**Decision:** Six independent frontends and six independent backends connect through a custom, versioned Universal IR. Avoid 30 pairwise converters and avoid LLVM IR as the high-level universal representation.

## ADR-006 — Modular monolith
**Decision:** Start with a modular monolith and stable internal interfaces. Do not introduce microservices without demonstrated need.

## ADR-007 — Terminal-first product
**Decision:** CLI is the primary interface. A local API and browser UI are optional. The website lives in its own top-level `website/` directory.

## ADR-008 — Implementation baseline
**Decision:** C++20 for core engine/IR, Python for orchestration and tooling, CMake for builds, FastAPI for optional local API, Next.js + TypeScript for optional web UI, and SQLite for local metadata. Rust is a target language, not a required implementation language.

## ADR-009 — Evidence-based verification
**Decision:** Compilation, isolated execution, differential tests, fuzzing, regression tests, and transparent reports are core product capabilities. Never claim absolute correctness.

## ADR-010 — Untrusted code isolation
**Decision:** Run untrusted compilation/execution in OS-isolated, resource-limited workers with network denied by default. Timeouts and temporary directories alone are insufficient.
