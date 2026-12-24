"use client";

import { useState } from "react";
import { Braces, Check, Download, FileText } from "lucide-react";
import type { StructuredContext } from "@/lib/context-schema";
import { contextToJson, contextToMarkdown } from "@/lib/context-export";

interface ExportSectionProps {
  context: StructuredContext | null;
}

async function copyWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function ExportSection({ context }: ExportSectionProps) {
  const [copiedFormat, setCopiedFormat] = useState<"md" | "json" | null>(null);
  const disabled = !context;

  const handleCopy = async (format: "md" | "json") => {
    if (!context) return;
    const content =
      format === "md" ? contextToMarkdown(context) : contextToJson(context);
    const ok = await copyWithFallback(content);
    if (ok) {
      setCopiedFormat(format);
      setTimeout(() => setCopiedFormat(null), 2000);
    }
  };

  const handleDownload = (format: "md" | "json") => {
    if (!context) return;
    if (format === "md") {
      triggerDownload(
        "kontext-export.md",
        contextToMarkdown(context),
        "text/markdown;charset=utf-8"
      );
    } else {
      triggerDownload(
        "kontext-export.json",
        contextToJson(context),
        "application/json;charset=utf-8"
      );
    }
  };

  return (
    <div className="space-y-3">
      <hr className="border-[#0b46c4]/20" />
      <h2 className="text-base font-bold text-[#0b1120] sm:text-lg">
        Export Generated Context
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          disabled={disabled}
          onClick={() => handleCopy("md")}
          className="rounded-2xl border border-[#062875]/60 bg-[#0b46c4]/95 p-1 text-white shadow-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="flex items-center justify-center gap-2 rounded-xl border border-[#1254db]/70 bg-[#0939a3]/90 px-4 py-3 text-xs font-bold transition-colors hover:bg-[#1658e0] sm:text-sm">
            {copiedFormat === "md" ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <FileText className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copiedFormat === "md" ? "Copied Markdown!" : "Copy Markdown"}</span>
          </span>
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => handleCopy("json")}
          className="rounded-2xl border border-[#062875]/60 bg-[#0b46c4]/95 p-1 text-white shadow-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="flex items-center justify-center gap-2 rounded-xl border border-[#1254db]/70 bg-[#0939a3]/90 px-4 py-3 text-xs font-bold transition-colors hover:bg-[#1658e0] sm:text-sm">
            {copiedFormat === "json" ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Braces className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copiedFormat === "json" ? "Copied JSON!" : "Copy JSON"}</span>
          </span>
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => handleDownload("md")}
          className="rounded-2xl border border-[#062875]/60 bg-[#0b46c4]/95 p-1 text-white shadow-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="flex items-center justify-center gap-2 rounded-xl border border-[#1254db]/70 bg-[#0939a3]/90 px-4 py-3 text-xs font-bold transition-colors hover:bg-[#1658e0] sm:text-sm">
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Markdown</span>
          </span>
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => handleDownload("json")}
          className="rounded-2xl border border-[#062875]/60 bg-[#0b46c4]/95 p-1 text-white shadow-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="flex items-center justify-center gap-2 rounded-xl border border-[#1254db]/70 bg-[#0939a3]/90 px-4 py-3 text-xs font-bold transition-colors hover:bg-[#1658e0] sm:text-sm">
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download JSON</span>
          </span>
        </button>
      </div>
    </div>
  );
}
