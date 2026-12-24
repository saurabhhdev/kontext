import * as cheerio from "cheerio";
import type { AdapterResult, NormalizedMessage } from "./types";

function normalizeTimestamp(raw: unknown): string | undefined {
  if (typeof raw !== "string" || !raw.trim()) return undefined;
  const d = new Date(raw);
  if (!Number.isNaN(d.getTime())) {
    return d.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  }
  return raw.trim();
}

function tryParseClaudeEmbeddedJson(html: string): { title?: string; messages: NormalizedMessage[] } | null {
  const $ = cheerio.load(html);
  const scripts = $("script")
    .map((_, el) => $(el).html() || "")
    .get();

  for (const script of scripts) {
    if (!script.includes("chat_messages")) continue;
    const match = /"chat_messages"\s*:\s*(\[[\s\S]*?\])\s*[,}]/.exec(script);
    if (!match) continue;
    try {
      const parsed = JSON.parse(match[1]) as Array<Record<string, unknown>>;
      const messages: NormalizedMessage[] = [];
      for (const item of parsed) {
        const sender = item.sender;
        const role = sender === "human" || sender === "user" ? "user" : sender === "assistant" ? "assistant" : null;
        if (!role) continue;
        const text =
          typeof item.text === "string"
            ? item.text.trim()
            : Array.isArray(item.content)
              ? item.content
                  .map((c) => (c && typeof c === "object" && "text" in c ? String((c as { text: unknown }).text) : ""))
                  .join("\n")
                  .trim()
              : "";
        if (!text) continue;
        const ts = normalizeTimestamp(item.created_at);
        messages.push({ role, content: text, ...(ts ? { timestamp: ts } : {}) });
      }
      if (messages.length > 0) {
        const titleMatch = /"name"\s*:\s*"([^"]+)"/.exec(script);
        return { title: titleMatch?.[1], messages };
      }
    } catch {
      continue;
    }
  }
  return null;
}

export function parseClaudeHtml(html: string): AdapterResult {
  const lower = html.toLowerCase();
  if (
    lower.includes("just a moment...") ||
    lower.includes("cf-browser-verification") ||
    lower.includes("attention required! | cloudflare")
  ) {
    return {
      ok: false,
      code: "BLOCKED",
      error:
        "Claude blocked automated fetching with a browser check. Copy the conversation and use Manual Paste below.",
    };
  }

  if (
    lower.includes("chat not found") ||
    lower.includes("this conversation is no longer shared") ||
    lower.includes("sign in to claude")
  ) {
    return {
      ok: false,
      code: "EXPIRED_OR_PRIVATE",
      error: "This Claude share link is expired, private, or requires sign-in.",
    };
  }

  const fromJson = tryParseClaudeEmbeddedJson(html);
  if (fromJson && fromJson.messages.length > 0) {
    return {
      ok: true,
      platform: "claude",
      ...(fromJson.title ? { title: fromJson.title } : {}),
      messages: fromJson.messages,
    };
  }

  const $ = cheerio.load(html);
  const title = $("h1").first().text().trim() || $("title").text().replace(/\s*-\s*Claude.*$/i, "").trim();
  const messages: NormalizedMessage[] = [];

  $("[data-testid='user-message'], [data-testid='assistant-message'], .font-user-message, .font-claude-message").each(
    (_, el) => {
      const testId = $(el).attr("data-testid") || "";
      const className = $(el).attr("class") || "";
      const isUser =
        testId.includes("user") || className.includes("font-user-message");
      const text = $(el).text().replace(/\s+\n/g, "\n").trim();
      if (!text) return;
      messages.push({
        role: isUser ? "user" : "assistant",
        content: text,
      });
    }
  );

  if (messages.length === 0) {
    return {
      ok: false,
      code: "PARSE_FAILED",
      error:
        "Could not extract messages from this Claude share page. Copy the conversation text and use Manual Paste below.",
    };
  }

  return {
    ok: true,
    platform: "claude",
    ...(title ? { title } : {}),
    messages,
  };
}
