import * as cheerio from "cheerio";
import type { AdapterResult, NormalizedMessage } from "./types";

function formatTimestamp(raw: unknown): string | undefined {
  if (typeof raw === "number" && Number.isFinite(raw)) {
    const ms = raw < 1e12 ? raw * 1000 : raw;
    const d = new Date(ms);
    if (!Number.isNaN(d.getTime())) {
      return d.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      });
    }
  }
  if (typeof raw === "string" && raw.trim()) {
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
  return undefined;
}

function extractTextFromParts(parts: unknown): string {
  if (!Array.isArray(parts)) return "";
  return parts
    .map((p) => {
      if (typeof p === "string") return p;
      if (p && typeof p === "object" && "text" in p && typeof (p as { text?: unknown }).text === "string") {
        return (p as { text: string }).text;
      }
      return "";
    })
    .filter(Boolean)
    .join("\n")
    .trim();
}

function tryParseNextData(html: string): { title?: string; messages: NormalizedMessage[] } | null {
  const $ = cheerio.load(html);
  const nextDataRaw = $("script#__NEXT_DATA__").text();
  if (!nextDataRaw) return null;

  try {
    const data = JSON.parse(nextDataRaw) as Record<string, unknown>;
    const props = data?.props as Record<string, unknown> | undefined;
    const pageProps = props?.pageProps as Record<string, unknown> | undefined;
    const serverResponse = pageProps?.serverResponse as Record<string, unknown> | undefined;
    const payload = (serverResponse?.data ?? pageProps?.sharedConversation ?? serverResponse) as
      | Record<string, unknown>
      | undefined;

    if (!payload) return null;

    const title = typeof payload.title === "string" ? payload.title.trim() : undefined;
    const messages: NormalizedMessage[] = [];

    // Format A: linear_conversation array
    const linear = payload.linear_conversation;
    if (Array.isArray(linear)) {
      for (const item of linear) {
        const msg = (item as Record<string, unknown>)?.message as Record<string, unknown> | undefined;
        if (!msg) continue;
        const author = (msg.author as Record<string, unknown> | undefined)?.role;
        if (author !== "user" && author !== "assistant") continue;
        const contentObj = msg.content as Record<string, unknown> | undefined;
        const text = extractTextFromParts(contentObj?.parts);
        if (!text) continue;
        messages.push({
          role: author,
          content: text,
          timestamp: formatTimestamp(msg.create_time),
        });
      }
    }

    // Format B: mapping dictionary
    if (messages.length === 0 && payload.mapping && typeof payload.mapping === "object") {
      const mapping = Object.values(payload.mapping as Record<string, Record<string, unknown>>);
      for (const node of mapping) {
        const msg = node?.message as Record<string, unknown> | undefined;
        if (!msg) continue;
        const author = (msg.author as Record<string, unknown> | undefined)?.role;
        if (author !== "user" && author !== "assistant") continue;
        const contentObj = msg.content as Record<string, unknown> | undefined;
        const text = extractTextFromParts(contentObj?.parts);
        if (!text) continue;
        messages.push({
          role: author,
          content: text,
          timestamp: formatTimestamp(msg.create_time),
        });
      }
    }

    if (messages.length > 0) {
      return { title, messages };
    }
  } catch {
    return null;
  }

  return null;
}

export function parseChatGptHtml(html: string): AdapterResult {
  const lower = html.toLowerCase();
  if (
    lower.includes("just a moment...") ||
    lower.includes("cf-browser-verification") ||
    lower.includes("enable javascript and cookies to continue")
  ) {
    return {
      ok: false,
      code: "BLOCKED",
      error:
        "ChatGPT blocked automated fetching with a browser check. Copy the conversation and use Manual Paste below.",
    };
  }

  if (
    lower.includes("shared link not found") ||
    lower.includes("unable to load conversation") ||
    lower.includes("conversation not found")
  ) {
    return {
      ok: false,
      code: "EXPIRED_OR_PRIVATE",
      error: "This ChatGPT share link is expired, deleted, or private.",
    };
  }

  const fromNextData = tryParseNextData(html);
  if (fromNextData && fromNextData.messages.length > 0) {
    return {
      ok: true,
      platform: "chatgpt",
      title: fromNextData.title,
      messages: fromNextData.messages,
    };
  }

  // Fallback: semantic DOM extraction
  const $ = cheerio.load(html);
  const rawTitle = $("h1").first().text().trim() || $("title").text().replace(/\s*\|\s*ChatGPT.*$/i, "").trim();
  const messages: NormalizedMessage[] = [];

  $("[data-message-author-role]").each((_, el) => {
    const roleAttr = $(el).attr("data-message-author-role");
    if (roleAttr !== "user" && roleAttr !== "assistant") return;
    const text = $(el).text().replace(/\s+\n/g, "\n").trim();
    if (!text) return;
    const timeEl = $(el).find("time").first();
    const ts = formatTimestamp(timeEl.attr("datetime") || timeEl.text());
    messages.push({
      role: roleAttr,
      content: text,
      ...(ts ? { timestamp: ts } : {}),
    });
  });

  if (messages.length === 0) {
    return {
      ok: false,
      code: "PARSE_FAILED",
      error:
        "Could not extract messages from this ChatGPT share page (the page may require client-side rendering). Copy the text and use Manual Paste below.",
    };
  }

  return {
    ok: true,
    platform: "chatgpt",
    ...(rawTitle ? { title: rawTitle } : {}),
    messages,
  };
}
