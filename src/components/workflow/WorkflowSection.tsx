"use client";

import { useState } from "react";
import { Cpu } from "lucide-react";

const STEPS = [
  {
    id: "step-01",
    short: "Paste link",
    num: "01",
    stepLabel: "STEP 01",
    title: "Paste Public Share Link",
    description: "Bring your existing AI conversation into Kontext.",
    bg: "bg-[#ffffff]",
    img: "/illustrations/step-1.svg",
    alt: "Illustration of pasting a public share link and importing a conversation",
  },
  {
    id: "step-02",
    short: "Export",
    num: "02",
    stepLabel: "STEP 02",
    title: "Export Your Context",
    description: "Turn the conversation into clean reusable formats.",
    bg: "bg-[#f8f9fc]",
    img: "/illustrations/step-2.svg",
    alt: "Illustration of generating structured context from the conversation",
  },
  {
    id: "step-03",
    short: "Continue",
    num: "03",
    stepLabel: "STEP 03",
    title: "Continue Anywhere",
    description: "Take the context into your next AI session.",
    bg: "bg-[#f3f5fa]",
    img: "/illustrations/step-3.svg",
    alt: "Illustration of exporting Markdown and JSON context to continue anywhere",
  },
] as const;

export function WorkflowSection() {
  const [activeStep, setActiveStep] = useState<string>("step-01");

  const handleSelect = (id: string) => {
    setActiveStep(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="relative z-10 border-t border-dotted border-[#062875]/25 bg-[#f6f6f4] shadow-[0_-30px_70px_rgba(11,17,32,0.12)]">
      <section
        id="how-it-works"
        className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:px-8"
      >
        {/* Eyebrow pill */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-dotted border-[#0b46c4]/50 bg-white px-3.5 py-1 font-mono text-xs font-medium text-[#0b46c4]">
            <span className="h-2 w-2 rounded-full bg-[#0b46c4]" aria-hidden="true" />
            <span>HOW IT WORKS / THREE-STEP WORKFLOW</span>
          </div>
        </div>

        {/* Heading & Subtitle */}
        <div className="mx-auto mt-6 max-w-4xl text-center">
          <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-[#0b1120] sm:text-4xl lg:text-5xl">
            From raw conversation link to{" "}
            <span className="text-[#0b46c4]">continuation-ready context.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4b5563] sm:text-lg">
            Extract authentic decisions, preserve constraints, and move your context
            between AI tools in three simple steps.
          </p>
        </div>

        {/* Sticky step switcher */}
        <div className="mt-8 flex justify-center">
          <nav
            aria-label="Workflow steps"
            className="inline-flex items-center gap-1 rounded-2xl border border-[#062875]/50 bg-[#0b46c4]/95 p-1 shadow-lg shadow-[#062875]/20 backdrop-blur-md"
          >
            {STEPS.map((step) => {
              const isActive = activeStep === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleSelect(step.id)}
                  className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                    isActive
                      ? "border-white bg-white text-[#0b1120]"
                      : "border-[#1254db]/70 bg-[#0939a3]/85 text-white hover:bg-[#1658e0]"
                  }`}
                >
                  <span
                    className={`font-mono font-bold ${
                      isActive ? "text-[#0b46c4]" : "text-white/80"
                    }`}
                  >
                    {step.num}
                  </span>
                  <span>{step.short}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* 3-step cards + center connector */}
        <div className="relative mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {STEPS.map((step, index) => (
            <div key={step.id} className="relative flex flex-col">
              <article
                id={step.id}
                onMouseEnter={() => setActiveStep(step.id)}
                className={`relative flex min-h-[360px] flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-[#0b46c4]/30 p-4 sm:p-5 ${step.bg} ${
                  activeStep === step.id ? "ring-2 ring-[#0b46c4]/35" : ""
                }`}
              >
                {/* Watermark number */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-2 select-none font-mono text-[100px] font-bold leading-none text-[#0b46c4]/12 sm:text-[120px]"
                >
                  {step.num}
                </span>

                {/* Illustration */}
                <div className="relative z-10 overflow-hidden rounded-xl border border-[#0b46c4]/15">
                  <img
                    src={step.img}
                    alt={step.alt}
                    className="h-[230px] w-full object-cover sm:h-[250px]"
                  />
                </div>

                {/* Copy */}
                <div className="relative z-10 mt-4">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#0b46c4]">
                    {step.stepLabel}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#0b1120] sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
                    {step.description}
                  </p>
                </div>
              </article>

              {/* Center connector badge after Step 01 */}
              {index === 0 && (
                <div
                  aria-hidden="true"
                  className="my-2 flex h-24 flex-col items-center justify-center md:pointer-events-none md:absolute md:-right-12 md:top-[155px] md:z-20 md:my-0 md:h-auto"
                >
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#0b46c4]/40 bg-white shadow-md sm:h-[72px] sm:w-[72px]">
                    <div className="absolute inset-1.5 rounded-full border border-dashed border-[#0b46c4]/50" />
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b46c4] text-white shadow-sm">
                      <Cpu className="h-4 w-4" />
                    </div>
                  </div>
                  <span className="mt-1.5 whitespace-nowrap rounded-full border border-[#0b46c4]/25 bg-white/95 px-2.5 py-0.5 font-mono text-[7px] font-semibold tracking-[0.14em] text-[#4b5563] shadow-sm">
                    CONTEXT EXTRACTION ENGINE
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
