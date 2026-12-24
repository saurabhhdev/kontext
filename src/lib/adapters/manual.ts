import type { AdapterResult, NormalizedMessage } from "./types";

const SPEAKER_LINE_REGEX =
  /^(You|User|Human|Me|ChatGPT|Claude|Assistant|AI|Gemini)\s*:\s*(.*)$/i;

const USER_LABELS = new Set(["you", "user", "human", "me"]);

export function parseManualConversation(rawText: string): AdapterResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return {
      ok: false,
      code: "EMPTY_CONVERSATION",
      error: "Please paste at least one message before importing.",
    };
  }

  const lines = trimmed.split(/\r?\n/);
  const messages: NormalizedMessage[] = [];
  let currentRole: "user" | "assistant" | null = null;
  let buffer: string[] = [];

  const flush = () => {
    const content = buffer.join("\n").trim();
    if (content && currentRole) {
      messages.push({ role: currentRole, content });
    }
    buffer = [];
  };

  for (const line of lines) {
    const match = SPEAKER_LINE_REGEX.exec(line.trim());
    if (match) {
      flush();
      const label = match[1].toLowerCase();
      currentRole = USER_LABELS.has(label) ? "user" : "assistant";
      if (match[2]) {
        buffer.push(match[2]);
      }
    } else {
      if (!currentRole) {
        currentRole = "user";
      }
      buffer.push(line);
    }
  }
  flush();

  if (messages.length === 0) {
    return {
      ok: false,
      code: "EMPTY_CONVERSATION",
      error: "Could not find any non-empty messages in the pasted text.",
    };
  }

  return {
    ok: true,
    platform: "manual",
    title: "Pasted Conversation",
    messages,
  };
}
