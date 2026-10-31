/**
 * /meta — branch from the most recent assistant response.
 *
 * Navigates the session tree back to the last assistant message on the
 * active branch, creating a new branch there. Summarization of the
 * abandoned branch is disabled: /meta is for questions that are meta to
 * the current task (about the agent, its tooling, its instructions), and
 * the branch being left is not work that needs preserving. The new user
 * question is labeled, keeping the label on the meta branch rather than
 * on the response it branches from.
 *
 * Usage: /meta [question]
 *   /meta          → branch; you type the question next
 *   /meta <text>   → branch, then send <text> as the question
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
	let awaitingMetaQuestion = false;

	pi.on("message_end", (event, ctx) => {
		if (!awaitingMetaQuestion || event.message.role !== "user") return;
		awaitingMetaQuestion = false;

		const content = event.message.content;
		const text = typeof content === "string"
			? content.trim()
			: content.filter((part) => part.type === "text").map((part) => part.text).join(" ").trim();
		const label = text ? `meta: ${text}`.slice(0, 40) : "meta";
		const entry = [...ctx.sessionManager.getBranch()].reverse().find(
			(candidate) => candidate.type === "message" && candidate.message.role === "user",
		);
		if (entry) pi.setLabel(entry.id, label);
	});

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
			ctx.ui.notify("/meta: using the last response as the branch point", "info");
			awaitingMetaQuestion = true;
			if (question) {
				pi.sendUserMessage(question);
			}
		},
	});
}
