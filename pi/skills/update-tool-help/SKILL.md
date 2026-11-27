---
name: update-tool-help
description: Review agent sessions and update tool guidance.
disable-model-invocation: true
---

# Update tool guidance

1. Read `~/.agents/pi/update-tool-help.state`. An empty or absent file means no prior review; otherwise it contains one UTC ISO 8601 cutoff. If invalid, stop and report it. Capture the current UTC time as this review's cutoff **before** inventorying sources.
2. Inventory local Pi JSONL sessions recursively under `${PI_CODING_AGENT_DIR:-$HOME/.config/pi}/sessions` and available Atuin threads across harnesses and machines. Review sessions active since the previous cutoff, inclusive, or all available sessions on the first run. Include ongoing sessions through the captured cutoff; later activity will be reviewed next time. Enumerate every source completely; if a source is unavailable, its listing is truncated, or timestamps cannot be established, record a coverage gap.
3. Review the relevant exchanges and outcomes in every inventoried session, not just titles or user messages. Reconcile continuations and superseded decisions; verify claims against current configuration or documentation where practical. If any session cannot be reviewed sufficiently, record it as a gap.
4. Update `~/.agents/perry/<tool>.md` for preferences and `<tool>-help.md` for reusable lessons, following existing write policies. Create files only when useful, link new help files from the relevant preference file, and avoid duplication. Include untested tips only when they prevent significant churn, marked untested.
5. Only if all sources and sessions in scope were reviewed without gaps, replace the state file with the captured cutoff and a newline. Otherwise leave it unchanged. Report the reviewed sessions and sources, changes, cutoff status, and all coverage gaps. Late-arriving synced threads may predate the cutoff; report that limitation rather than claiming exhaustive historical coverage.
