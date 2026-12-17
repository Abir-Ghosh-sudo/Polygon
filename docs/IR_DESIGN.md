# Universal Intermediate Representation (IR)

## Purpose

The Universal IR is the stable semantic contract between six language frontends and six language backends. It should retain high-level meaning needed for translation, diagnostics, source mapping, and verification rather than merely representing low-level machine operations.

## Design requirements

- Versioned schema with explicit compatibility and migration rules.
- Typed nodes and validated references.
- Stable symbol identities, scopes, and module boundaries.
- Explicit control-flow representation.
- Explicit representation of values, mutability, lifetimes, ownership/borrowing where applicable, and memory operations.
- Exception/error and concurrency semantics.
- Source spans and origin metadata on nodes.
- Target-specific metadata that does not corrupt the language-neutral core.
- Unsupported or uncertain semantics represented explicitly, never silently discarded.

## Conceptual node families

1. **Program structure:** package, module, import, declaration.
2. **Symbols and types:** symbol, scope, type reference, generic parameter, type constraint.
3. **Expressions:** literal, identifier, unary/binary operation, call, member access, index, cast, lambda.
4. **Statements:** block, declaration, assignment, conditional, loop, return, break, continue, throw.
5. **Functions:** parameters, return type, calling convention, effects.
6. **Data types:** record/class, enum, interface/trait, collection, tuple, optional/result.
7. **Control flow:** basic blocks, terminators, branch edges, exception edges.
8. **Memory model:** allocation, reference, pointer, borrow, move, ownership metadata.
9. **Concurrency:** task, thread, async/await, synchronization primitives.
10. **Metadata:** source map, comments/docs, annotations, language extensions, compatibility markers.

## Type and semantic model

The IR must distinguish source-language types from inferred or normalized types. It must preserve nullability, mutability, numeric width/precision, signedness, generic constraints, and value/reference distinctions where known. If a target cannot express a source semantic directly, a compatibility pass must either use a documented safe lowering, emit an explicit limitation, or reject the translation.

## Validation

Every IR document is checked for:
- Schema version and required fields.
- Unique symbol IDs and valid symbol references.
- Type consistency and valid control-flow edges.
- Well-formed parent/child relationships.
- Source-map span validity.
- Explicit unknown/unsupported semantic markers.
- Pass invariants before and after transformations.

## Serialization

Use a documented, deterministic serialization format for persisted IR and debugging artifacts. Keep the in-memory C++ representation independent from the serialized wire format. Include schema version, producer version, source language/version, and relevant compilation context.

## Open design decisions

The exact node schema, type lattice, effect model, and serialization format must be finalized with representative cross-language fixtures before declaring IR v1 stable. Avoid prematurely freezing a schema based only on toy examples.
