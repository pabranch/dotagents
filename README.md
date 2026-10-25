# Perry's global agent-configuration repo

Referenced from [`AGENTS.md`](AGENTS.md) for anything working in this repo.

This directory `~/.agents` is the git clone; any worktrees are incidental.

This is **not a software project** — if `package.json`, `go.mod`, CI configs or
similar build/test/lint/CI elements ever appear here, that claim no longer
holds; stop and reassess this file.

## Commits

Git history is cheap to rewrite here, so commit any change to this repository as soon as it is made. Don't batch edits or leave them staged; a follow-up commit that fixes or reverts the previous one is fine. Do not push unless explicitly asked.

## Files

- `setup.sh` — source for environment overrides (e.g. `LLAMA_ARG_MODELS_DIR`).
- `someday.md` — human scratchpad: random thoughts, no intent to act. Never treat as tasks, a backlog, or work to be done.
- `.gitignore` — ignores only `.skill-lock.json`.
