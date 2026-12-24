import { z } from "zod";
import { APP_CONFIG } from "@/lib/config";

export const NormalizedMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(20000),
  timestamp: z.string().trim().max(100).optional(),
});

export const GenerateRequestSchema = z
  .object({
    messages: z
      .array(NormalizedMessageSchema)
      .min(1, "At least one message is required.")
      .max(
        APP_CONFIG.maxMessagesForGeneration,
        `Conversations are capped at ${APP_CONFIG.maxMessagesForGeneration} messages.`
      ),
    platform: z.enum(["chatgpt", "claude", "manual"]).optional(),
    title: z.string().trim().max(200).optional(),
    consent: z.literal(true, {
      errorMap: () => ({
        message: "Explicit consent is required before processing conversation content.",
      }),
    }),
  })
  .refine(
    (data) =>
      data.messages.reduce((sum, m) => sum + m.content.length, 0) <=
      APP_CONFIG.maxTotalCharsForGeneration,
    {
      message: `Total conversation text exceeds the ${APP_CONFIG.maxTotalCharsForGeneration.toLocaleString()} character limit.`,
    }
  );

export const DecisionItemSchema = z.object({
  decision: z.string().trim().min(1),
  rationale: z.string().trim().min(1),
});

export const StructuredContextPayloadSchema = z.object({
  project: z.string().trim().min(1),
  goal: z.string().trim().min(1),
  requirements: z.array(z.string().trim().min(1)),
  decisions: z.array(DecisionItemSchema),
  constraints: z.array(z.string().trim().min(1)),
  currentState: z.string().trim().min(1),
  openQuestions: z.array(z.string().trim().min(1)),
  nextSteps: z.array(z.string().trim().min(1)),
});

export const StructuredContextSchema = StructuredContextPayloadSchema.extend({
  meta: z.object({
    sourcePlatform: z.string(),
    messageCount: z.number().int().nonnegative(),
    generatedAt: z.string(),
    provider: z.string(),
    isMock: z.boolean(),
  }),
});

export type StructuredContextPayload = z.infer<
  typeof StructuredContextPayloadSchema
>;
export type StructuredContext = z.infer<typeof StructuredContextSchema>;
