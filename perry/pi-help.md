# pi help

> **Read when:** `pi.md` preferences aren't enough — context usage, model overrides, local commands, or session maintenance.
> **Write policy:** Update only when Perry explicitly asks. Prefer verified facts; mark any untested tip as untested and include it only if it prevents real churn.

## Context Usage & Window Caps

- **Reading the footer:** `X% / Y` (e.g. `4.0% / 2.0M`) is the **current prompt window**, not cumulative session tokens. Run `/session` to see both cumulative token totals and current context-window usage.
- **Capping `contextWindow` (`~/.config/pi/models.json`):** `providers.<provider>.modelOverrides.<modelId>.contextWindow` only changes Pi's compaction trigger (`contextTokens > contextWindow - reserveTokens`) and footer percentage—not the provider's actual limit.
  - Overrides require exact model IDs (no wildcards).
  - Useful on auto-routers like `openrouter/auto` (capped at `500000`) to bound worst-case input cost and compact before narrower upstream models overflow.
  - Keep caps well above `reserveTokens` (16K) + `keepRecentTokens` (20K) + prompt overhead; overly tight caps cause compaction churn and prompt-cache misses.

## Local Slash Commands vs. Skills

- **Skills** expand into model context and cost tokens. For zero-token local actions, write an extension in `~/.agents/pi/extensions/` using `pi.registerCommand()`.
- Example: `/thanks` (`~/.agents/pi/extensions/thanks.ts`) calls `ctx.shutdown()` to exit cleanly without a model call.
- Run `/reload` to pick up new or edited extensions in a running session.
