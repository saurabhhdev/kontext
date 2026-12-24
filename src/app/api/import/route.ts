import { NextResponse } from "next/server";
import { z } from "zod";
import { validatePublicShareUrl } from "@/lib/validation/url";
import { checkRateLimit } from "@/lib/validation/rate-limit";
import { fetchPublicPage } from "@/lib/adapters/fetch-public";
import { parseChatGptHtml } from "@/lib/adapters/chatgpt";
import { parseClaudeHtml } from "@/lib/adapters/claude";
import { parseManualConversation } from "@/lib/adapters/manual";

const ImportRequestSchema = z.union([
  z.object({
    url: z.string().trim().min(1, "Please enter a public share link."),
  }),
  z.object({
    mode: z.literal("manual"),
    text: z.string().trim().min(1, "Please paste conversation text.").max(100000),
  }),
]);

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "local";
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`import:${ip}`, 20, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        code: "RATE_LIMITED",
        error: `Too many import requests. Please wait ${rate.retryAfterSeconds}s and try again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { code: "INVALID_JSON", error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = ImportRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        code: "VALIDATION_ERROR",
        error: parsed.error.issues[0]?.message || "Invalid import request.",
      },
      { status: 400 }
    );
  }

  if ("mode" in parsed.data) {
    const result = parseManualConversation(parsed.data.text);
    if (!result.ok) {
      return NextResponse.json(
        { code: result.code, error: result.error },
        { status: 422 }
      );
    }
    return NextResponse.json({
      platform: result.platform,
      title: result.title,
      messages: result.messages,
    });
  }

  const urlCheck = validatePublicShareUrl(parsed.data.url);
  if (!urlCheck.ok) {
    return NextResponse.json(
      { code: urlCheck.code, error: urlCheck.error },
      { status: 400 }
    );
  }

  const fetched = await fetchPublicPage(urlCheck.url);
  if (!fetched.ok) {
    const statusMap: Record<typeof fetched.code, number> = {
      BLOCKED: 403,
      EXPIRED_OR_PRIVATE: 404,
      TOO_LARGE: 413,
      TIMEOUT: 504,
      FETCH_ERROR: 502,
    };
    return NextResponse.json(
      { code: fetched.code, error: fetched.error },
      { status: statusMap[fetched.code] }
    );
  }

  const adapterResult =
    urlCheck.platform === "chatgpt"
      ? parseChatGptHtml(fetched.html)
      : parseClaudeHtml(fetched.html);

  if (!adapterResult.ok) {
    const status =
      adapterResult.code === "BLOCKED"
        ? 403
        : adapterResult.code === "EXPIRED_OR_PRIVATE"
          ? 404
          : 422;
    return NextResponse.json(
      { code: adapterResult.code, error: adapterResult.error },
      { status }
    );
  }

  return NextResponse.json({
    platform: adapterResult.platform,
    title: adapterResult.title,
    messages: adapterResult.messages,
  });
}
