# Atuin help

> **Read when:** troubleshooting directory-based history filtering or captured agent sessions.
> **Write policy:** Update only when Perry explicitly asks. Prefer verified facts; mark untested tips and include them only when they prevent significant churn.

## Directory filtering

- `cwd_filter` in `~/.config/atuin/config.toml` is a list of regexes for working directories whose commands should not be recorded. An anchored pattern such as `^/home/work/dataannotation` also matches paths with that prefix; use a boundary when only a directory and its descendants should match. Test a new filter before relying on it for privacy; it does not erase existing history.

## Agent threads

- Atuin's threads capture agent sessions separately from shell history. Search threads for previous discussions; use history and output capture to verify what commands actually did. Availability depends on the daemon and capture settings.
