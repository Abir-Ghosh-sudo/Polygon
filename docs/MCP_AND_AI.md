# MCP and Optional AI Integrations

## Core rule

POLYGON's core translation and verification must not require an AI model, provider API, API key, internet access, or cloud service. AI is an optional enhancement, not a dependency.

## MCP roles

POLYGON may implement both roles independently:

### POLYGON MCP Server

Expose carefully scoped POLYGON capabilities as MCP tools/resources so an external MCP-compatible host can request translation, inspect compatibility, run verification, and retrieve reports.

### POLYGON MCP Client

Allow POLYGON to connect to external MCP servers for optional tools or context. Client support does not mean POLYGON automatically controls or embeds an AI host.

## Optional BYOAI adapters

Keep integration paths separate:
- Provider API adapters (user supplies and authorizes credentials).
- CLI agent adapters (invoke supported local command-line tools with explicit permissions).
- MCP client integrations (connect to configured MCP servers).

MCP is a protocol, not an AI model and not a guarantee of free or unauthenticated access. A remote provider or MCP server may require its own account, credentials, or network access.

## Safe AI responsibilities

AI may assist with:
- Explaining unsupported constructs.
- Suggesting candidate IR transformations.
- Proposing code repairs after a failed verification step.
- Explaining diagnostics and test mismatches.

AI output is untrusted. It must pass schema validation, policy checks, compilation, isolated execution, and the same verification pipeline as any other generated change. AI cannot mark a translation verified by assertion.

## Permissions and credentials

- Explicit user consent before connecting external tools or invoking paid services.
- Least-privilege tool scopes.
- Validate all tool inputs and outputs.
- Store credentials only in an OS-appropriate secret store; never in source, logs, or project files.
- Show which external integration is being called and what data is shared.
- Keep network access disabled for the core engine and sandbox workers by default.
