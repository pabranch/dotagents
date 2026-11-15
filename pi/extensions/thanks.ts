import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  pi.registerCommand("thanks", {
    description: "Say thanks and exit Pi without a model call",
    handler: async (_args, ctx) => {
      ctx.shutdown();
    },
  });
}
