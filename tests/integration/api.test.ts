import { beforeEach, describe, expect, it } from "bun:test";
import { POST as importPost } from "@/app/api/import/route";
import { POST as generatePost } from "@/app/api/generate/route";
import { resetRateLimitForTests } from "@/lib/validation/rate-limit";

describe("API integration tests", () => {
  beforeEach(() => {
    resetRateLimitForTests();
  });

  it("POST /api/import rejects unsupported URLs with 400", async () => {
    const req = new Request("http://localhost/api/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: "https://example.com/not-supported" }),
    });
    const res = await importPost(req);
    expect(res.status).toBe(400);
    const data = (await res.json()) as { code: string };
    expect(data.code).toBe("UNSUPPORTED_URL");
  });

  it("POST /api/import supports manual paste fallback", async () => {
    const req = new Request("http://localhost/api/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        mode: "manual",
        text: "You: We must use TypeScript.\nAssistant: Confirmed, TypeScript and Zod.",
      }),
    });
    const res = await importPost(req);
    expect(res.status).toBe(200);
    const data = (await res.json()) as { platform: string; messages: unknown[] };
    expect(data.platform).toBe("manual");
    expect(data.messages).toHaveLength(2);
  });

  it("POST /api/generate requires explicit consent", async () => {
    const req = new Request("http://localhost/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [{ role: "user", content: "Hello" }],
        consent: false,
      }),
    });
    const res = await generatePost(req);
    expect(res.status).toBe(400);
  });

  it("POST /api/generate returns validated structured context in mock mode", async () => {
    const req = new Request("http://localhost/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        platform: "manual",
        title: "Test Project",
        consent: true,
        messages: [
          { role: "user", content: "We decided to use Next.js without a database." },
          { role: "assistant", content: "Great, keeping everything in browser memory for v1." },
        ],
      }),
    });
    const res = await generatePost(req);
    expect(res.status).toBe(200);
    const data = (await res.json()) as {
      context: { project: string; meta: { isMock: boolean } };
    };
    expect(data.context.project).toBe("Test Project");
    expect(data.context.meta.isMock).toBe(true);
  });
});
