import { describe, expect, it } from "bun:test";
import { validatePublicShareUrl } from "@/lib/validation/url";

describe("validatePublicShareUrl", () => {
  it("accepts valid ChatGPT share URLs", () => {
    const res = validatePublicShareUrl("https://chatgpt.com/share/6aaf6956-af60-83ee-1234/");
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.platform).toBe("chatgpt");
      expect(res.url).toBe("https://chatgpt.com/share/6aaf6956-af60-83ee-1234");
    }
  });

  it("accepts valid Claude share URLs", () => {
    const res = validatePublicShareUrl("https://claude.ai/share/abc-123-def");
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.platform).toBe("claude");
    }
  });

  it("rejects non-HTTPS URLs", () => {
    const res = validatePublicShareUrl("http://chatgpt.com/share/abc-123");
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.code).toBe("INVALID_URL");
  });

  it("rejects private and loopback addresses", () => {
    expect(validatePublicShareUrl("https://127.0.0.1/share/abc").ok).toBe(false);
    expect(validatePublicShareUrl("https://localhost/share/abc").ok).toBe(false);
    expect(validatePublicShareUrl("https://192.168.1.10/share/abc").ok).toBe(false);
  });

  it("rejects unsupported platforms and non-share paths", () => {
    const otherSite = validatePublicShareUrl("https://example.com/share/abc");
    expect(otherSite.ok).toBe(false);
    if (!otherSite.ok) expect(otherSite.code).toBe("UNSUPPORTED_URL");

    const chatgptRoot = validatePublicShareUrl("https://chatgpt.com/c/12345");
    expect(chatgptRoot.ok).toBe(false);
    if (!chatgptRoot.ok) expect(chatgptRoot.code).toBe("UNSUPPORTED_URL");
  });
});
