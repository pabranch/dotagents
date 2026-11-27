# mise help

> **Read when:** selecting a locally built tool or troubleshooting a mise-managed llama.cpp installation.
> **Write policy:** Update only when Perry explicitly asks. Prefer verified facts; mark untested tips and include them only when they prevent significant churn.

## Local tool builds

- mise supports a local installation as a tool version: `mise use -g 'llama.cpp@path:~/.local/opt/llama.cpp-cuda'`. For a project-only override, use `mise use --env local` instead of `-g`.
- `mise which llama-server` verifies the selected path. A path version selects existing files; it does not build or update them. Shared libraries may need separate runtime configuration; see [llama-cpp-help.md](llama-cpp-help.md).
- After changing an active tool, an existing shell may retain its old PATH until mise refreshes at the next prompt. Verify in a fresh shell or with `mise exec`.
