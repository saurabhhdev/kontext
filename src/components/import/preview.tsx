"use client";

import { X } from "lucide-react";
import type { NormalizedMessage } from "@/lib/adapters/types";

interface ConversationPreviewProps {
  messages: NormalizedMessage[];
  isSample: boolean;
  platform?: string;
  onCloseMobile?: () => void;
}

function getAssistantLabel(platform?: string): string {
  if (platform === "claude") return "Claude";
  if (platform === "manual") return "Assistant";
  return "ChatGPT";
}

export function ConversationPreview({
  messages,
  isSample,
  platform,
  onCloseMobile,
}: ConversationPreviewProps) {
  const assistantLabel = getAssistantLabel(platform);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[22px] border border-[#0939a3] bg-[#f8f9fc]">
      <div className="flex items-center justify-between border-b border-[#0b46c4]/20 px-5 py-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#0b46c4]">
          CONVERSATION PREVIEW
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-medium text-gray-600">
            {isSample
              ? "Sample Preview"
              : `Imported • ${(platform || "chat").toUpperCase()}`}
          </span>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close Preview"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#0b46c4]/35 bg-white text-[#0b1120] transition-colors hover:bg-[#eef2f9]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {messages.map((msg, idx) => {
          const isUser = msg.role === "user";
          return (
            <div key={idx} className="flex items-start gap-3">
              <div
                aria-hidden="true"
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                  isUser ? "bg-[#0b46c4]" : "bg-[#070b14]"
                }`}
              >
                {isUser ? "U" : "AI"}
              </div>
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-black">
                    {isUser ? "You" : assistantLabel}
                  </span>
                  {msg.timestamp && (
                    <span className="text-[10px] text-gray-500">
                      {msg.timestamp}
                    </span>
                  )}
                </div>
                <div className="whitespace-pre-wrap break-words rounded-2xl border border-gray-200/80 bg-white p-3.5 text-xs leading-relaxed text-black/90 shadow-sm sm:text-sm">
                  {msg.content}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
