# POLYGON System Architecture

## 1. Goals

POLYGON is a local-first code translation and verification system. It must support offline core workflows, avoid mandatory AI/cloud dependencies, preserve program meaning where the supported feature subset permits, and report uncertainty rather than silently emitting misleading code.

## 2. Operating model

- CLI is the primary interface and owns the main user workflow.
- An optional local API exposes the same engine to a browser UI.
- The web UI is a separate application under `website/`; it is not required to run translation.
- Core engine modules communicate through stable internal interfaces in a modular monolith.
- External AI, provider APIs, CLI agents, and MCP are optional integrations.

## 3. High-level pipeline

```text
CLI / Local Web UI / MCP Tool Call
              │
              ▼
        Application Layer
              │
              ▼
        Translation Orchestrator
              │
      ┌───────┴────────┐
      ▼                ▼
 Source Frontend   Project/Toolchain Context
      │
      ▼
  Universal IR
      │
      ▼
 Semantic + Compatibility Passes
      │
      ▼
 Target Backend
      │
      ▼
 Generated Program
      │
      ▼
 Verification Orchestrator
      │
      ▼
 Isolated Worker + Target Toolchain
      │
      ▼
 Evidence / Diagnostics / Report
```

## 4. Major subsystems

- **Engine:** coordinates translation jobs and lifecycle.
- **Orchestrator:** selects frontend, IR passes, backend, and verification stages.
- **IR:** versioned language-neutral representation and validation.
- **Semantic analysis:** symbols, types, scopes, control/data flow, and source metadata.
- **Frontends:** parse and lower each supported source language.
- **Backends:** emit idiomatic target code for the supported feature subset.
- **Transforms:** normalization, lowering, and target compatibility rewrites.
- **Verification:** compile/type-check, execute, compare behavior, and produce evidence.
- **Runtime:** isolated worker management, process execution, and resource controls.
- **Storage:** local SQLite metadata, filesystem artifacts, and caches.
- **Integrations:** MCP server/client and optional BYOAI adapters.

## 5. Frontend/backend strategy

Implement six independent frontends and six independent backends. Do not create 30 pairwise translators. A frontend lowers source constructs into the shared IR; a backend emits target constructs from the IR. Pairwise route behavior is composed from those reusable components and target compatibility passes.

Candidate compiler integrations:
- Python: CPython AST and symbol-table facilities.
- C++: Clang LibTooling and AST.
- Rust: rustc/Cargo tooling; MIR can inform semantic design.
- Java: javac Compiler Tree API.
- JavaScript: Babel parser and scope/type-analysis integrations as needed.
- Go: go/parser, go/ast, and go/types.

Tree-sitter may support syntax indexing and incremental parsing, but it is not a substitute for semantic compiler frontends. LLVM IR is not the universal IR because it is too low-level for preserving many high-level source semantics.

## 6. Runtime and deployment

The default deployment is one local process with isolated worker processes for untrusted compilation and execution. SQLite and project artifacts live locally. The optional local API binds to loopback by default. No server-side hosted service is needed for core use.

## 7. Quality attributes

- Deterministic builds and reproducible test fixtures.
- Explicit compatibility levels per language feature and route.
- Stable, versioned IR schema with migration policy.
- Structured diagnostics with source locations.
- Resource-bounded, network-denied-by-default execution.
- Unit, integration, differential, fuzz, and regression testing.
- Graceful degradation when a compiler or runtime is not installed.

## 8. Non-goals for v1.0.0

- Claiming complete semantic equivalence for arbitrary programs.
- Requiring a cloud account, AI model, or API key.
- Running untrusted generated code inside the main application process.
- Building 30 independent source-to-target converter implementations.
- Requiring a microservices deployment.
