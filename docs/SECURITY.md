# Security Architecture

## Threat model

POLYGON processes source code and may compile or execute user-supplied or generated programs. Treat source files, generated code, build scripts, compiler plugins, dependency hooks, MCP payloads, and AI suggestions as untrusted inputs.

## Worker isolation

Untrusted compilation and execution must happen outside the main POLYGON process in OS-isolated workers. A temporary directory and timeout alone are not a security boundary.

Required controls include:
- OS sandboxing or container/jail isolation appropriate to the platform.
- CPU, memory, wall-clock, process-count, and output-size limits.
- Restricted filesystem view and isolated temporary workspace.
- Network denied by default.
- Minimal environment variables and no inherited secrets.
- Controlled compiler/toolchain invocation without shell-string interpolation.
- Process-tree termination and cleanup after completion.
- Explicit policy for dependencies and package downloads; no implicit network installation.

## Application security

- Validate paths and prevent traversal and symlink escapes.
- Validate serialized IR and all external input schemas.
- Use safe process APIs and argument arrays.
- Protect local API with loopback binding and origin/CSRF protections where applicable.
- Avoid exposing arbitrary filesystem or shell tools through MCP.
- Require approval for risky actions and make permissions visible.
- Redact secrets from logs and diagnostic artifacts.

## MCP and BYOAI

MCP tools use allowlisted operations, strict schemas, bounded inputs/outputs, authorization, and audit records. External AI/provider calls are opt-in and disclose the data being sent. Credentials belong in OS-managed secret storage, not configuration files or source control.

## Cryptography and transport

Use established platform cryptographic libraries and secure defaults for network transports. Where network communication is enabled, use TLS with certificate validation. Design crypto agility and a migration path for post-quantum algorithms as standards and platform support mature; do not invent cryptographic primitives or claim post-quantum security without an implemented, reviewed, interoperable design.

## Security validation

Include tests for path traversal, malformed IR, malicious filenames, process escape attempts, resource exhaustion, environment leakage, network denial, MCP authorization, and secret redaction. Document platform-specific isolation limitations.
