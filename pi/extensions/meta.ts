/**
 * /meta — branch from the most recent assistant response.
 *
 * Navigates the session tree back to the last assistant message on the
 * active branch, creating a new branch there. Summarization of the
 * abandoned branch is disabled: /meta is for questions that are meta to
 * the current task (about the agent, its tooling, its instructions), and
 * the branch being left is not work that needs preserving. A non-LLM
 * `meta` custom entry marks the branch point so the meta prompt itself
 * is labeled once the agent settles (surviving `/reload` and restarts).
 *
 * Usage: /meta [question]
 *   /meta          → branch; you type the question next
 *   /meta <text>   → branch, then send <text> as the question
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const META_ENTRY_TYPE = "meta";

function textFromContent(content: string | Array<{ type: string; text?: string }>): string {
	return typeof content === "string"
		? content.trim()
		: content
				.filter((part): part is { type: "text"; text: string } => part.type === "text" && typeof part.text === "string")
				.map((part) => part.text)
				.join(" ")
				.trim();
}

export default function (pi: ExtensionAPI) {
	const labelFor = (text: string) => (text ? `meta: ${text}`.slice(0, 40) : "meta");

	const labelPendingMeta = (ctx: {
		sessionManager: {
			getBranch: () => Array<{
				id: string;
				type: string;
				customType?: string;
				message?: { role: string; content: string | Array<{ type: string; text?: string }> };
			}>;
			getLabel: (id: string) => string | undefined;
		};
	}) => {
		const branch = ctx.sessionManager.getBranch();
		for (let i = 0; i < branch.length; i++) {
			const marker = branch[i];
			if (marker.type !== "custom" || marker.customType !== META_ENTRY_TYPE) continue;

			for (let j = i + 1; j < branch.length; j++) {
				const entry = branch[j];
				if (entry.type === "custom" && entry.customType === META_ENTRY_TYPE) break;
				if (entry.type === "message" && entry.message?.role === "user") {
					if (!ctx.sessionManager.getLabel(entry.id)) {
						pi.setLabel(entry.id, labelFor(textFromContent(entry.message.content)));
					}
					break;
				}
			}
		}
	};

	pi.on("session_start", (_event, ctx) => { labelPendingMeta(ctx); });
	pi.on("agent_settled", (_event, ctx) => { labelPendingMeta(ctx); });

	pi.registerCommand("meta", {
		description: "Branch from the last assistant response (no summary) for a meta question",
		handler: async (args, ctx) => {
			const branch = ctx.sessionManager.getBranch();
			let targetId: string | undefined;
			for (let i = branch.length - 1; i >= 0; i--) {
				const entry = branch[i];
				if (entry.type === "message" && entry.message.role === "assistant") {
					targetId = entry.id;
					break;
				}
			}
			if (!targetId) {
				ctx.ui.notify("/meta: no assistant response on the active branch", "warning");
				return;
			}

			const question = args.trim();
			const result = await ctx.navigateTree(targetId, { summarize: false });
			if (result.cancelled) {
				ctx.ui.notify("/meta: branch cancelled", "warning");
				return;
			}
			pi.appendEntry(META_ENTRY_TYPE, question ? { targetId, question } : { targetId });
			ctx.ui.notify("/meta: using the last response as the branch point", "info");
			if (question) {
				pi.sendUserMessage(question);
			}
		},
	});
}
