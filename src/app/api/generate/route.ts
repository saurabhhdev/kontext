import { NextResponse } from "next/server";
import { GenerateRequestSchema } from "@/lib/context-schema";
import { checkRateLimit } from "@/lib/validation/rate-limit";
import { generateStructuredContext } from "@/lib/model/provider";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "local";
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`generate:${ip}`, 15, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        code: "RATE_LIMITED",
        error: `Too many generation requests. Please wait ${rate.retryAfterSeconds}s and try again.`,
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

  const parsed = GenerateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        code: "VALIDATION_ERROR",
        error:
          parsed.error.issues[0]?.message ||
          "Invalid conversation payload for context generation.",
      },
      { status: 400 }
    );
  }

  try {
    const context = await generateStructuredContext({
      messages: parsed.data.messages,
      platform: parsed.data.platform,
      title: parsed.data.title,
    });
    return NextResponse.json({ context });
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Context generation failed. Your imported conversation is preserved.";
    return NextResponse.json(
      {
        code: "GENERATION_FAILED",
        error: message,
      },
      { status: 502 }
    );
  }
}
