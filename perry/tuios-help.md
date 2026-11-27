# tuios help

> **Read when:** `tuios.md` preferences aren't enough — troubleshooting, keybindings, or config gotchas.
> **Write policy:** Update only when Perry explicitly asks. Prefer verified facts; mark any untested tip as untested and include it only if it prevents real churn.

## Zoom & Calm Mode

- **Reduce other panes visible while zoomed:** `appearance.zoom_size` (default `95`, range `50`–`100`). Set with `tuios set-config appearance.zoom_size <N>` (persists to `~/.config/tuios/config.toml`; add `--no-save` to test temporarily). `98` leaves a slim edge; `100` hides surrounding panes.
- **Calm mode:** `appearance.calm` (`true`/`false`, default `false`) disables motion/blinking and limits dock messages to those needing attention.

## Resizing Gotcha ("no border could move")

- `tuios resize-window` and `ctrl+space H/J/K/L` only move borders in **tiled** mode.
- Panes left in stacked/tiled positions after toggling to floating still *look* tiled, so `resize-window` fails with `no border could move`.
- Check with `tuios session-info --json` (`"tiling_mode": "floating"`). Restore with `tuios set-layout --tiling true` or `ctrl+space t t`.
- `prefix_toggle_tiling = []` in `~/.config/tuios/config.toml` unbinds `ctrl+space space` to prevent accidental toggles.

## Workspaces

- Switch directly (no prefix chord): `alt+1`–`9`
- Move focused pane and follow: `alt+shift+1`–`9`
- Send focused pane without following: `ctrl+alt+1`–`9`
