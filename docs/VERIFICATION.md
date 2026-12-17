# Verification and Correctness Strategy

## Principle

Translation output is not considered trustworthy merely because code was generated. POLYGON reports what it actually validated, using compiler and runtime evidence.

## Pipeline

1. **Source validation:** parse, resolve imports where possible, and report source errors.
2. **IR validation:** validate schema, symbols, types, control flow, and semantic markers.
3. **Generation checks:** ensure backend output is structurally complete and source maps are emitted.
4. **Target compilation/type-checking:** use the actual target compiler or runtime toolchain.
5. **Isolated execution:** run only in a constrained worker with time, memory, process, and filesystem limits.
6. **Differential testing:** run source and translated programs against the same generated or user-provided inputs and compare observable outputs.
7. **Property and fuzz testing:** generate inputs for supported constructs and test invariants.
8. **Regression testing:** retain every confirmed bug as a reproducible fixture.
9. **Diagnosis and repair:** explain mismatches; apply only bounded, supported transformations or fixes; rerun all affected checks.
10. **Evidence report:** summarize checks, environment, versions, test cases, mismatches, and unsupported constructs.

## Differential testing concerns

Comparison must account for language differences such as output formatting, numeric precision, map iteration order, exception behavior, Unicode, integer overflow, floating-point edge cases, and undefined or implementation-dependent behavior. Normalize only where the language semantics justify it; never normalize away a real behavior difference.

## Test layers

- Unit tests for IR nodes, passes, frontends, and backends.
- Integration tests for complete translation pipelines.
- Route-matrix tests for all 30 directed routes.
- Differential tests with paired source/target fixtures.
- Fuzz tests for parsers, IR validators, and supported construct combinations.
- Regression tests for every fixed defect.
- Security tests for worker isolation and resource enforcement.
- Benchmarks for parse, lower, transform, generate, compile, and verify stages.

## Result states

Use explicit statuses such as:
- **Verified for tested inputs**
- **Compiled, behavior not fully verified**
- **Generated with warnings**
- **Partially supported**
- **Rejected: unsupported construct**
- **Verification failed**

Never claim absolute correctness or universal semantic equivalence. Include the exact test scope and known limitations in every report.
