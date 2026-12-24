import { describe, expect, it } from "bun:test";
import { parseChatGptHtml } from "@/lib/adapters/chatgpt";
import { parseClaudeHtml } from "@/lib/adapters/claude";
import { parseManualConversation } from "@/lib/adapters/manual";

describe("parseChatGptHtml", () => {
  it("extracts messages from __NEXT_DATA__ linear_conversation", () => {
    const html = `
      <html>
        <head><title>API Design | ChatGPT</title></head>
        <body>
          <script id="__NEXT_DATA__" type="application/json">
            {
              "props": {
                "pageProps": {
                  "serverResponse": {
                    "data": {
                      "title": "API Design",
                      "linear_conversation": [
                        {
                          "message": {
                            "author": { "role": "user" },
                            "content": { "parts": ["Should we use REST or GraphQL?"] },
                            "create_time": 1726780000
                          }
                        },
                        {
                          "message": {
                            "author": { "role": "assistant" },
                            "content": { "parts": ["For v1, REST with Zod validation is simpler."] },
                            "create_time": 1726780060
                          }
                        }
                      ]
                    }
                  }
                }
              }
            }
          </script>
        </body>
      </html>
    `;
    const res = parseChatGptHtml(html);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.platform).toBe("chatgpt");
      expect(res.title).toBe("API Design");
      expect(res.messages).toHaveLength(2);
      expect(res.messages[0].role).toBe("user");
      expect(res.messages[1].role).toBe("assistant");
    }
  });

  it("detects blocked Cloudflare pages", () => {
    const res = parseChatGptHtml("<html><title>Just a moment...</title></html>");
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.code).toBe("BLOCKED");
  });
});

describe("parseClaudeHtml", () => {
  it("extracts messages from DOM fallback", () => {
    const html = `
      <html>
        <head><title>Migration Plan - Claude</title></head>
        <body>
          <div data-testid="user-message">Let's keep API keys server-side.</div>
          <div data-testid="assistant-message">Agreed. We will use Next.js route handlers.</div>
        </body>
      </html>
    `;
    const res = parseClaudeHtml(html);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.platform).toBe("claude");
      expect(res.title).toBe("Migration Plan");
      expect(res.messages).toHaveLength(2);
    }
  });
});

describe("parseManualConversation", () => {
  it("parses labeled speaker turns", () => {
    const raw = `You: Build a context exporter.\nAssistant: We will export Markdown and JSON.`;
    const res = parseManualConversation(raw);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.platform).toBe("manual");
      expect(res.messages).toEqual([
        { role: "user", content: "Build a context exporter." },
        { role: "assistant", content: "We will export Markdown and JSON." },
      ]);
    }
  });

  it("rejects empty input", () => {
    const res = parseManualConversation("   \n  ");
    expect(res.ok).toBe(false);
  });
});
