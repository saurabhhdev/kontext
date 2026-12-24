"use client";

import { useState } from "react";
import { Header } from "@/components/header/Header";
import { UrlForm } from "@/components/import/url-form";
import { GenerateSection } from "@/components/import/generate";
import { ExportSection } from "@/components/import/export";
import { ConversationPreview } from "@/components/import/preview";
import { SAMPLE_CONVERSATION } from "@/components/import/sample-data";
import type { NormalizedMessage } from "@/lib/adapters/types";
import type { StructuredContext } from "@/lib/context-schema";

export default function ImportPage() {
  const [importedMessages, setImportedMessages] = useState<NormalizedMessage[] | null>(null);
  const [importedTitle, setImportedTitle] = useState<string | undefined>(undefined);
  const [importedPlatform, setImportedPlatform] = useState<string | undefined>(undefined);
  const [isImporting, setIsImporting] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [showManualFallback, setShowManualFallback] = useState(false);

  const [consentGiven, setConsentGiven] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);
  const [context, setContext] = useState<StructuredContext | null>(null);

  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);

  const displayedMessages = importedMessages ?? SAMPLE_CONVERSATION;
  const isSample = importedMessages === null;

  const handleImportRequest = async (payload: { url: string } | { mode: "manual"; text: string }) => {
    setIsImporting(true);
    setImportError(null);
    setGenerateError(null);

    try {
      const res = await fetch("/api/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        messages?: NormalizedMessage[];
        platform?: string;
        title?: string;
        error?: string;
        code?: string;
      };

      if (!res.ok || !data.messages) {
        setImportError(data.error || "Could not import conversation.");
        if (data.code === "BLOCKED" || data.code === "PARSE_FAILED") {
          setShowManualFallback(true);
        }
        return;
      }

      setImportedMessages(data.messages);
      setImportedPlatform(data.platform);
      setImportedTitle(data.title);
      setContext(null);
      setConsentGiven(false);
      setShowManualFallback(false);
    } catch {
      setImportError("Network error while importing. Please try again or use manual paste.");
    } finally {
      setIsImporting(false);
    }
  };

  const handleGenerate = async () => {
    if (!importedMessages || !consentGiven) return;
    setIsGenerating(true);
    setGenerateError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: importedMessages,
          platform: importedPlatform,
          title: importedTitle,
          consent: true,
        }),
      });
      const data = (await res.json()) as {
        context?: StructuredContext;
        error?: string;
      };

      if (!res.ok || !data.context) {
        setGenerateError(
          data.error || "Failed to generate context. Your imported conversation is preserved."
        );
        return;
      }

      setContext(data.context);
    } catch {
      setGenerateError(
        "Network error while generating context. Your imported conversation is preserved."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setImportedMessages(null);
    setImportedPlatform(undefined);
    setImportedTitle(undefined);
    setImportError(null);
    setGenerateError(null);
    setContext(null);
    setConsentGiven(false);
    setShowManualFallback(false);
  };

  return (
    <div className="relative min-h-screen bg-[#f6f6f4] text-[#0b1120]">
      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-24 -top-24 h-96 w-96 rounded-full bg-[#6b93f8]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#0b46c4]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/3 top-1/4 h-72 w-72 rounded-full bg-white/55 blur-3xl"
      />

      <Header />

      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-20px)] max-w-[1360px] items-center justify-center px-3 pb-8 pt-24 sm:px-6 md:px-8">
        <div className="grid w-full grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Card */}
          <section className="rounded-3xl border border-[#062875]/60 bg-[#0b46c4]/95 p-1 shadow-xl lg:col-span-7 lg:min-h-[700px]">
            <div className="flex h-full flex-col justify-between gap-6 rounded-[22px] border border-[#0939a3] bg-[#f8f9fc] p-5 sm:p-7">
              <UrlForm
                isImported={!isSample}
                isLoading={isImporting}
                messageCount={displayedMessages.length}
                importedTitle={importedTitle}
                importedPlatform={importedPlatform}
                error={importError}
                showManualFallback={showManualFallback}
                onToggleManual={() => setShowManualFallback((prev) => !prev)}
                onImportUrl={(url) => handleImportRequest({ url })}
                onImportManual={(text) => handleImportRequest({ mode: "manual", text })}
                onOpenMobilePreview={() => setMobilePreviewOpen(true)}
                onReset={handleReset}
              />

              <GenerateSection
                canGenerate={!isSample}
                isGenerating={isGenerating}
                consentGiven={consentGiven}
                onConsentChange={setConsentGiven}
                onGenerate={handleGenerate}
                error={generateError}
                context={context}
              />

              <ExportSection context={context} />
            </div>
          </section>

          {/* Right Card (Desktop) */}
          <aside className="hidden rounded-3xl border border-[#062875]/60 bg-[#0b46c4]/95 p-1 shadow-xl lg:col-span-5 lg:block lg:h-[700px]">
            <ConversationPreview
              messages={displayedMessages}
              isSample={isSample}
              platform={importedPlatform}
            />
          </aside>
        </div>
      </main>

      {/* Mobile Preview Modal */}
      {mobilePreviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Conversation Preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm lg:hidden"
        >
          <div className="h-[82vh] w-full max-w-lg rounded-3xl border border-[#062875]/60 bg-[#0b46c4]/95 p-1 shadow-2xl">
            <ConversationPreview
              messages={displayedMessages}
              isSample={isSample}
              platform={importedPlatform}
              onCloseMobile={() => setMobilePreviewOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
