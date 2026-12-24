import type { StructuredContext } from "@/lib/context-schema";

function formatList(items: string[], emptyFallback = "- None explicitly stated."): string {
  if (items.length === 0) return emptyFallback;
  return items.map((item) => `- ${item}`).join("\n");
}

export function contextToMarkdown(ctx: StructuredContext): string {
  const decisionsSection =
    ctx.decisions.length === 0
      ? "- None explicitly stated."
      : ctx.decisions
          .map(
            (d) =>
              `- **${d.decision}**${d.rationale ? ` — *Rationale:* ${d.rationale}` : ""}`
          )
          .join("\n");

  const lines = [
    `# Context Transfer: ${ctx.project}`,
    "",
    `> Source: ${ctx.meta.sourcePlatform} (${ctx.meta.messageCount} messages) · Generated: ${ctx.meta.generatedAt} · Provider: ${ctx.meta.provider}${ctx.meta.isMock ? " (Local Mock Mode)" : ""}`,
    "",
    "## Goal",
    ctx.goal,
    "",
    "## Requirements",
    formatList(ctx.requirements),
    "",
    "## Decisions",
    decisionsSection,
    "",
    "## Constraints",
    formatList(ctx.constraints),
    "",
    "## Current State",
    ctx.currentState,
    "",
    "## Open Questions",
    formatList(ctx.openQuestions),
    "",
    "## Next Steps",
    formatList(ctx.nextSteps),
    "",
  ];

  return lines.join("\n");
}

export function contextToJson(ctx: StructuredContext): string {
  return JSON.stringify(ctx, null, 2);
}
