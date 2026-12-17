# Language Support and Route Matrix

## v1.0.0 target languages

Python, C++, Rust, Java, JavaScript, and Go.

The target is all 30 directed translations between distinct languages. A route is considered supported only for the feature subset documented in its compatibility matrix and backed by tests.

## Frontends and backends

| Language | Frontend direction | Backend direction |
|---|---|---|
| Python | Python → Universal IR | Universal IR → Python |
| C++ | C++ → Universal IR | Universal IR → C++ |
| Rust | Rust → Universal IR | Universal IR → Rust |
| Java | Java → Universal IR | Universal IR → Java |
| JavaScript | JavaScript → Universal IR | Universal IR → JavaScript |
| Go | Go → Universal IR | Universal IR → Go |

## Route matrix

Each row is a source language; each column is a target language. A dash means same-language conversion is not part of the cross-language route count.

| Source \ Target | Python | C++ | Rust | Java | JavaScript | Go |
|---|---:|---:|---:|---:|---:|---:|
| Python | — | ✓ | ✓ | ✓ | ✓ | ✓ |
| C++ | ✓ | — | ✓ | ✓ | ✓ | ✓ |
| Rust | ✓ | ✓ | — | ✓ | ✓ | ✓ |
| Java | ✓ | ✓ | ✓ | — | ✓ | ✓ |
| JavaScript | ✓ | ✓ | ✓ | ✓ | — | ✓ |
| Go | ✓ | ✓ | ✓ | ✓ | ✓ | — |

**Legend:** ✓ = v1.0.0 route target, not an assertion of completed implementation.

## Initial feature tiers

The initial engineering target is a carefully bounded subset:
- **Foundation:** literals, variables/constants, arithmetic, comparisons, boolean logic, basic functions, conditionals, loops, basic arrays/lists/maps, and simple modules.
- **Constrained / explicit diagnostics:** classes and interfaces, generics, exceptions, closures, async/concurrency, pointers, ownership/borrowing, and advanced collection semantics.
- **Initially unsupported unless proven safe:** reflection, runtime metaprogramming, unsafe operations, compiler plugins, macros with arbitrary expansion, and language-specific runtime introspection.

## Compatibility reporting

Every source-target route must publish a machine-readable and human-readable matrix including:
- Feature and source construct.
- Support level: exact, lowered, emulated, partial, unsupported.
- Required assumptions and runtime dependencies.
- Known semantic differences.
- Test fixture IDs and verification evidence.
- Relevant diagnostics and source locations.

Do not use a single overall “supported” label to conceal partial feature coverage. Unsupported constructs must produce actionable diagnostics rather than silently disappearing.
