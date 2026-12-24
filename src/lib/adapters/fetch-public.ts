import { APP_CONFIG } from "@/lib/config";
import { isPrivateOrLocalHostname } from "@/lib/validation/url";

export type FetchPublicResult =
  | { ok: true; html: string; finalUrl: string }
  | {
      ok: false;
      code: "BLOCKED" | "EXPIRED_OR_PRIVATE" | "TIMEOUT" | "TOO_LARGE" | "FETCH_ERROR";
      error: string;
    };

const MAX_REDIRECTS = 3;

export async function fetchPublicPage(initialUrl: string): Promise<FetchPublicResult> {
  let currentUrl = initialUrl;

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    let response: Response;
    try {
      response = await fetch(currentUrl, {
        method: "GET",
        redirect: "manual",
        signal: AbortSignal.timeout(APP_CONFIG.fetchTimeoutMs),
        headers: {
          "User-Agent":
            "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Accept:
            "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });
    } catch (err) {
      if (err instanceof Error && err.name === "TimeoutError") {
        return {
          ok: false,
          code: "TIMEOUT",
          error:
            "The share page took too long to respond. Try again or paste the conversation manually.",
        };
      }
      return {
        ok: false,
        code: "FETCH_ERROR",
        error:
          "Could not reach the share page. Check your connection or paste the conversation manually.",
      };
    }

    // Handle redirects safely
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) {
        return {
          ok: false,
          code: "FETCH_ERROR",
          error: "Received an invalid redirect from the share host.",
        };
      }

      let nextUrl: URL;
      try {
        nextUrl = new URL(location, currentUrl);
      } catch {
        return {
          ok: false,
          code: "FETCH_ERROR",
          error: "Received a malformed redirect URL.",
        };
      }

      if (
        nextUrl.protocol !== "https:" ||
        isPrivateOrLocalHostname(nextUrl.hostname)
      ) {
        return {
          ok: false,
          code: "BLOCKED",
          error: "Redirect target is not permitted.",
        };
      }

      // If redirected to a login page, report expired/private
      if (
        nextUrl.pathname.includes("/auth") ||
        nextUrl.pathname.includes("/login")
      ) {
        return {
          ok: false,
          code: "EXPIRED_OR_PRIVATE",
          error:
            "This conversation requires sign-in or is no longer public. Use manual paste as a fallback.",
        };
      }

      currentUrl = nextUrl.toString();
      continue;
    }

    if (response.status === 404 || response.status === 410) {
      return {
        ok: false,
        code: "EXPIRED_OR_PRIVATE",
        error:
          "This shared conversation could not be found. It may have expired or been made private.",
      };
    }

    if (
      response.status === 401 ||
      response.status === 403 ||
      response.status === 429
    ) {
      return {
        ok: false,
        code: "BLOCKED",
        error:
          "The platform blocked automated access to this share link. Copy the conversation text and use Manual Paste below.",
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        code: "FETCH_ERROR",
        error: `Share host returned status ${response.status}. Try manual paste instead.`,
      };
    }

    const contentLength = response.headers.get("content-length");
    if (contentLength && Number(contentLength) > APP_CONFIG.maxFetchBytes) {
      return {
        ok: false,
        code: "TOO_LARGE",
        error: "The shared page exceeds the 2 MB size limit.",
      };
    }

    if (!response.body) {
      return {
        ok: false,
        code: "FETCH_ERROR",
        error: "Empty response from share host.",
      };
    }

    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          totalBytes += value.byteLength;
          if (totalBytes > APP_CONFIG.maxFetchBytes) {
            await reader.cancel();
            return {
              ok: false,
              code: "TOO_LARGE",
              error: "The shared page exceeds the 2 MB size limit.",
            };
          }
          chunks.push(value);
        }
      }
    } catch {
      return {
        ok: false,
        code: "FETCH_ERROR",
        error: "Failed while reading the shared page.",
      };
    }

    const decoder = new TextDecoder("utf-8", { fatal: false });
    const html = decoder.decode(Buffer.concat(chunks));
    return { ok: true, html, finalUrl: currentUrl };
  }

  return {
    ok: false,
    code: "FETCH_ERROR",
    error: "Too many redirects while fetching the share link.",
  };
}
