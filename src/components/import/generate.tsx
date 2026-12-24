"use client";

import { AlertCircle, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import type { StructuredContext } from "@/lib/context-schema";

interface GenerateSectionProps {
  canGenerate: boolean;
  isGenerating: boolean;
  consentGiven: boolean;
  onConsentChange: (checked: boolean) => void;
  onGenerate: () => Promise<void>;
  error: string | null;
  context: StructuredContext | null;
}

export function GenerateSection({
  canGenerate,
  isGenerating,
  consentGiven,
  onConsentChange,
  onGenerate,
  error,
  context,
}: GenerateSectionProps) {
  return (
    <div className="space-y-3">
      {/* External AI processing disclosure */}
      <label className="flex items-start gap-2.5 rounded-xl border border-[#0b46c4]/25 bg-white px-3 py-2 text-xs text-[#374151]">
        <input
          type="checkbox"
          checked={consentGiven}
          onChange={(e) => onConsentChange(e.target.checked)}
          disabled={!canGenerate || isGenerating}
          className="mt-0.5 h-4 w-4 rounded border-[#062875] accent-[#0b46c4]"
        />
        <span>
          I approve sending the imported conversation text to the configured server-side
          model to extract structured context. Nothing is stored or logged by default.
        </span>
      </label>

      <button
        type="button"
        onClick={onGenerate}
        disabled={!canGenerate || !consentGiven || isGenerating}
        className="w-full rounded-2xl border border-[#1254db] bg-[#070b14] p-1 shadow-md transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span className="flex flex-col items-center justify-center rounded-xl border border-[#334155] bg-[#070b14] px-5 py-4 text-center transition-colors hover:bg-[#1e293b]">
          <span className="flex items-center gap-2 text-base font-bold text-white sm:text-lg">
            {isGenerating ? (
              <Loader2 className="h-5 w-5 animate-spin text-[#6b93f8]" aria-hidden="true" />
            ) : (
              <Sparkles className="h-5 w-5 text-[#6b93f8]" aria-hidden="true" />
            )}
            <span>
              {isGenerating ? "Generating Context..." : "Generate Context"}
            </span>
          </span>
          <span className="mt-1 text-xs text-white/75 sm:text-sm">
            Create a clean, structured context from this conversation
          </span>
        </span>
      </button>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-900 sm:text-sm"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {context && (
        <div className="space-y-3 rounded-2xl border border-[#1e463a]/35 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1e463a] sm:text-sm">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Context Generated Successfully! Ready to export below.</span>
            </div>
            <span className="rounded-md bg-[#c7ebda] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#1e463a]">
              {context.meta.isMock
                ? "MOCK MODE (LOCAL)"
                : context.meta.provider}
            </span>
          </div>

          <div className="max-h-52 space-y-2 overflow-y-auto rounded-xl border border-[#0b46c4]/20 bg-[#f8f9fc] p-3 text-xs text-[#0b1120]">
            <div>
              <span className="font-bold">Project:</span> {context.project}
            </div>
            <div>
              <span className="font-bold">Goal:</span> {context.goal}
            </div>
            <div>
              <span className="font-bold">Current State:</span> {context.currentState}
            </div>
            {context.decisions.length > 0 && (
              <div>
                <span className="font-bold">Decisions ({context.decisions.length}):</span>{" "}
                {context.decisions.map((d) => d.decision).join(" · ")}
              </div>
            )}
            {context.constraints.length > 0 && (
              <div>
                <span className="font-bold">Constraints ({context.constraints.length}):</span>{" "}
                {context.constraints.join(" · ")}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
