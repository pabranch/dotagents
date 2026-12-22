# tuios preferences

> **Read when:** discussing tuios terminology or opening, rearranging, configuring, or troubleshooting tuios.

- Say **pane** for what tuios calls a window (a tmux pane). A tuios **workspace** corresponds to a tmux window.
- Place supporting work (servers, logs, tests, or other agents) in a horizontal split directly below the current agent pane.
- When rearranging an existing supporting pane, preserve its running process and unrelated panes. Confirm the final placement and return focus to the agent pane.
- For an automation-only shell intended for `tuios run`, use `tuios-agent-shell`; its Atuin output-capture trade-off is in `tuios-help.md`.

For lessons learned, config gotchas, and tips when preferences alone aren't enough, read `tuios-help.md`.
