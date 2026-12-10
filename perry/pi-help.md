# pi help

> **Read when:** `pi.md` preferences aren't enough — context usage, model overrides, local commands, or session maintenance.
> **Write policy:** Update only when Perry explicitly asks. Prefer verified facts; mark any untested tip as untested and include it only if it prevents real churn.

## Context Usage & Window Caps

- **Reading the footer:** `X% / Y` (e.g. `4.0% / 2.0M`) is the **current prompt window**, not cumulative session tokens. Run `/session` to see both cumulative token totals and current context-window usage.
- **Capping `contextWindow` (`~/.config/pi/models.json`):** `providers.<provider>.modelOverrides.<modelId>.contextWindow` only changes Pi's compaction trigger (`contextTokens > contextWindow - reserveTokens`) and footer percentage—not the provider's actual limit.
  - Overrides require exact model IDs (no wildcards).
  - Useful on auto-routers like `openrouter/auto` (capped at `500000`) to bound worst-case input cost and compact before narrower upstream models overflow.
  - Keep caps well above `reserveTokens` (16K) + `keepRecentTokens` (20K) + prompt overhead; overly tight caps cause compaction churn and prompt-cache misses.

## Tool output

- For minified assets, use bounded matches such as `rg -o '.{0,80}needle.{0,120}' bundle.js | head -20`. Ordinary grep output (even with a line limit) can return an entire one-line bundle.

## Trust and asynchronous work

- Project trust gates project settings and executable resources, not tool permissions. `AGENTS.md` and `CLAUDE.md` still load without trust; use OS isolation for untrusted work.
- `pi-async` (`~/.agents/pi/bin/pi-async.mjs`, linked in `~/.local/bin`) wraps Pi RPC for non-interactive work. Its `prompt()` resolves on acceptance; `waitForSettled()` waits for completion. Suspending a TUI and using `bg` does not provide an interactive input channel.
- OpenRouter auto-router pricing repairs: use the `openrouter-cost-fix` skill rather than manually patching extension rates or session totals.

## Chrome DevTools MCP

- `pi mcp list` checks the MCP server connection, not access to the regular Chrome window.
- For tab inventories, filter `list_pages` inside codemode before returning results: prefer titles only, or strip query strings and fragments if links are needed. Raw sign-in URLs can contain account hints and OAuth parameters.

## Local Slash Commands vs. Skills

- **Skills** expand into model context and cost tokens. For zero-token local actions, write an extension in `~/.agents/pi/extensions/` using `pi.registerCommand()`.
- Example: `/thanks` (`~/.agents/pi/extensions/thanks.ts`) calls `ctx.shutdown()` to exit cleanly without a model call.
- Run `/reload` to pick up new or edited extensions in a running session.
