# tuios help

> **Read when:** `tuios.md` preferences aren't enough — troubleshooting, keybindings, or config gotchas.

## Zoom & Calm Mode

- **Reduce other panes visible while zoomed:** `appearance.zoom_size` (default `95`, range `50`–`100`). Set with `tuios set-config appearance.zoom_size <N>` (persists to `~/.config/tuios/config.toml`; add `--no-save` to test temporarily). `98` leaves a slim edge; `100` hides surrounding panes.
- **Calm mode:** `appearance.calm` (`true`/`false`, default `false`) disables motion/blinking and limits dock messages to those needing attention.

## Resizing Gotcha ("no border could move")

- `tuios resize-window` and `ctrl+space H/J/K/L` only move borders in **tiled** mode.
- Panes left in stacked/tiled positions after toggling to floating still *look* tiled, so `resize-window` fails with `no border could move`.
- Check with `tuios session-info --json` (`"tiling_mode": "floating"`). Restore with `tuios set-layout --tiling true` or `ctrl+space t t`.
- `prefix_toggle_tiling = []` in `config.toml` unbinds the built-in tiling toggle so `ctrl+space space` is free for `tuios-float-toggle` (a `[[keybindings.command]]` entry cannot override a built-in action).

## Centred Float Toggle (`ctrl+space space`)

- **Why a script:** built-in per-pane float (`ctrl+space t f`, `window_prefix_float`) removes the pane's leaf from the BSP tree and re-inserts it splitting the last leaf at 50% on un-float — it does not remember the old slot.
- **Script:** `~/.config/dotfiles/tuios/bin/tuios-float-toggle` (tracked in `cfg`), symlinked at `~/.local/bin/tuios-float-toggle`.
- **Binding:** `[[keybindings.command]]` in `config.toml` binds `prefix+space` to run it with `-s "$TUIOS_SESSION" -w "$TUIOS_ACTIVE_PANE_ID"`.
- **Behavior:** floats the focused pane centred at full height and width up to **120** cols (`--max-width`), recording its neighbour/side/ratio/rect under `~/.local/state/tuios-float-toggle/<pane-id>.json`. Toggling again re-tiles beside that neighbour via `move-window --beside` and nudges with `resize-window` to match the recorded rect. Treated as modal while floating; if the neighbour closed meanwhile, it warns and leaves the pane where the tiler inserts it.
- **Gotcha:** exact floating geometry isn't exposed as a daemon verb, so the script uses a short-lived `tuios gui-bridge` client. Neighbouring panes may shift by 1 cell while floating and re-normalize on restore.

## Dock

- Battery indicator: `~/.config/dotfiles/tuios/dock/tuios-battery` paired with `[dock.custom.battery]` and `[dock.custom.battery-low]` in `config.toml` (each dock component has a fixed background).

## Config Path (macOS)

- `~/.config/tuios` is a symlink to `~/Library/Application Support/tuios`, which is the directory tuios reads and watches.
- The directory also contains runtime state (`daemon.log`, `sessions/`, `sidebar.json`, `worktrees/`, etc.). In `cfg`, track only `Library/Application Support/tuios/config.toml` with `-f` (Git refuses paths under a symlinked directory, and `/[A-Z]*/` ignores `Library/`).

## Workspaces

- Switch directly (no prefix chord): `alt+1`–`9`
- Move focused pane and follow: `alt+shift+1`–`9`
- Send focused pane without following: `ctrl+alt+1`–`9`

## Automation-only shells

- `id=$(tuios-agent-shell --name build)` splits below the current pane without changing focus; use `tuios run -w "$id" -- <command>` there. `--help` lists session, target, cwd and other options. Outside a pane it opens a new pane; `--new` does so explicitly. For another session, pass `-s` to both commands. Wait for the first prompt before `tuios run`.
- The launcher skips Atuin's PTY proxy **only in the new shell**, retaining Atuin command history but losing proxy-based output capture there. Human/shared panes keep their normal proxy. Its `ATUIN_PTY_PROXY_FAILED` workaround relies on an internal Atuin flag; verify with `tuios doctor shell` after Atuin upgrades. The per-pane environment is not restored after a daemon restart.
- One-shot commands need no shell workaround: `tuios new-window --wait -- <command>` returns their exit status.

## Agent workflow and runtime

- **This Mac's daemon socket:** `XDG_RUNTIME_DIR` is `~/.tuios-runtime`; `~/.bashrc` sets it for new shells. If an agent's environment doesn't inherit it, prefix tuios commands with `XDG_RUNTIME_DIR="$HOME/.tuios-runtime"` so they reach the existing daemon instead of probing the old `/tmp` socket.
- **Restart impact:** `tuios restart-server` stops every running program in every pane. Sessions return with fresh shells, not resumed processes; Pi conversations may need explicit resuming. Preview with `tuios restart-server --dry-run`.
- **Isolated Pi work:** from the target Git repo, `tuios worktree new BRANCH --agent pi --detach` creates an isolated worktree/session without attaching. Without `--detach`, it attaches to the new session and the command remains active with the agent.
