# Glances

> **Read when:** checking host resource usage or setting up or troubleshooting the Glances MCP server.

Glances is **optional**. Use its read-only MCP tools for live metrics, history, and alerts when available. If absent or disconnected, use native monitoring tools for the requested check; install or enable Glances only when Perry asks.

## Work Mac setup (Glances 5)

The work dotfiles repo tracks `~/.config/glances/glances.conf`, `~/Library/LaunchAgents/com.github.nicolargo.glances.plist`, and Pi's `~/.pi/agent/mcp.json` entry. Homebrew supplies Glances and its MCP dependency. The launch agent keeps the Web UI and REST API on loopback, with Streamable HTTP MCP at `http://localhost:61208/mcp` (not the legacy `/mcp/sse` endpoint). Pi uses codemode. Use the [Glances 5 MCP docs](https://glances.readthedocs.io/en/latest/api/mcp.html); verify the version in the documentation header before applying it.

- **Restore:** Before loading the plist, check its absolute paths and provision both global fnox secrets with the age provider: `GLANCES_PASSWORD` (the Basic Auth password for `glances`) and `GLANCES_OUTPUTS__PASSWORD` (the matching hash from Glances 5's `glances --set-password`). Neither belongs in git. The agent injects only the hash via `fnox exec`; Pi's header command resolves only the plaintext password.
- **Start or diagnose:** Load the plist with `launchctl bootstrap "gui/$(id -u)" ~/Library/LaunchAgents/com.github.nicolargo.glances.plist` if it isn't loaded. Check `~/Library/Logs/glances.log` and the plist's mise-managed fnox path if startup fails. Expected log noise: Docker unavailable, missing `pySMART` or `chevron`, and psutil per-process gaps on macOS.
- **Verify:** An unauthenticated POST to `/mcp` should return 401. `pi mcp list` should show `glances` connected with four tools. Run `/reload` in an open Pi session after changing its MCP config.
