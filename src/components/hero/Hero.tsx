import Link from "next/link";

interface AgentBrand {
  name: string;
  icon: React.ReactNode;
}

const AI_AGENTS: AgentBrand[] = [
  {
    name: "ChatGPT",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.896zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
      </svg>
    ),
  },
  {
    name: "Claude",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path d="M12 1.5a1.1 1.1 0 0 1 1.07.85l1.62 6.84 5.98-3.68a1.1 1.1 0 0 1 1.52 1.52l-3.68 5.98 6.84 1.62a1.1 1.1 0 0 1 0 2.14l-6.84 1.62 3.68 5.98a1.1 1.1 0 0 1-1.52 1.52l-5.98-3.68-1.62 6.84a1.1 1.1 0 0 1-2.14 0l-1.62-6.84-5.98 3.68a1.1 1.1 0 0 1-1.52-1.52l3.68-5.98-6.84-1.62a1.1 1.1 0 0 1 0-2.14l6.84-1.62-3.68-5.98a1.1 1.1 0 0 1 1.52-1.52l5.98 3.68 1.62-6.84A1.1 1.1 0 0 1 12 1.5z" transform="scale(0.86) translate(2 2)" />
      </svg>
    ),
  },
  {
    name: "Gemini",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path d="M12 2C12.3 7.4 16.6 11.7 22 12C16.6 12.3 12.3 16.6 12 22C11.7 16.6 7.4 12.3 2 12C7.4 11.7 11.7 7.4 12 2Z" />
      </svg>
    ),
  },
  {
    name: "Perplexity",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path d="M12 2v20M5 6l7 6 7-6M5 18l7-6 7 6M5 6v12M19 6v12" />
      </svg>
    ),
  },
  {
    name: "Grok",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Cursor",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.7 8 12 11.7 5.3 8 12 4.3zM5 9.8l6 3.3v6.6l-6-3.3V9.8zm8 9.9v-6.6l6-3.3v6.6l-6 3.3z" />
      </svg>
    ),
  },
  {
    name: "Mistral",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path d="M3 4h4v4H3V4zm14 0h4v4h-4V4zM3 8h8v4H3V8zm10 0h8v4h-8V8zM3 12h18v4H3v-4zm0 4h4v4H3v-4zm7 0h4v4h-4v-4zm7 0h4v4h-4v-4z" />
      </svg>
    ),
  },
  {
    name: "Copilot",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 shrink-0" aria-hidden="true">
        <path d="M12 3c-3.3 0-6 2.1-6.8 5-.5.2-1.2.8-1.2 2v4c0 1.2.7 1.8 1.2 2C6 18.9 8.7 21 12 21s6-2.1 6.8-5c.5-.2 1.2-.8 1.2-2v-4c0-1.2-.7-1.8-1.2-2C18 5.1 15.3 3 12 3zm-3.5 7.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm7 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z" />
      </svg>
    ),
  },
];

export function Hero() {
  return (
    <section className="sticky top-0 z-0 flex h-[100svh] w-full flex-col items-center justify-between overflow-hidden bg-[#f6f6f4]">
      {/* Cool periwinkle & cobalt ambient radial glows matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-[460px] w-[460px] rounded-full opacity-65 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #6b93f8 0%, #a5bffb 45%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 h-[500px] w-[500px] rounded-full opacity-65 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #6b93f8 0%, #c7d8fd 55%, transparent 75%)",
        }}
      />

      {/* Orbital background curves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1729 1156"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
      >
        <path
          d="M-80 960C340 620 1120 420 1820 880"
          stroke="#062875"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
        <path
          d="M120 -60C520 420 1180 620 1790 210"
          stroke="#0b46c4"
          strokeOpacity="0.3"
          strokeWidth="1.5"
        />
        <path
          d="M-40 240C480 560 1180 560 1760 220"
          stroke="#6b93f8"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <ellipse
          cx="864"
          cy="560"
          rx="620"
          ry="340"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
      </svg>

      {/* Main hero content */}
      <div className="relative z-10 flex h-full w-full max-w-6xl flex-col items-center justify-between px-4 pb-14 pt-28 sm:pb-20 sm:pt-32">
        {/* Headline block */}
        <div className="mt-6 flex flex-col items-center text-center sm:mt-12">
          <h1 className="max-w-4xl text-4xl font-bold uppercase leading-[0.98] tracking-tight text-[#0b1120] sm:text-6xl md:text-7xl">
            YOUR CONVERSATIONS.
            <br />
            YOUR CONTEXT.{" "}
            <span className="text-[#0b46c4]">ANY AI.</span>
          </h1>
          <p className="mt-4 max-w-xl text-base font-normal text-[#4b5563] sm:mt-5 sm:text-lg md:text-xl">
            Import your conversations and continue them with any AI, effortlessly.
          </p>
          <div className="mt-6 flex items-center gap-3 sm:hidden">
            <Link
              href="/import"
              className="rounded-xl border border-[#062875]/60 bg-[#070b14] px-5 py-2.5 text-sm font-medium text-white shadow-md"
            >
              Import Context
            </Link>
          </div>
        </div>

        {/* AI Agent Brand Marquee Strip (video-inspired) */}
        <div className="relative w-full max-w-5xl py-6">
          {/* Subtle flowing orbital lines behind the logo strip */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 120"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
            preserveAspectRatio="none"
          >
            <path
              d="M0 30 Q 250 95, 500 55 T 1000 40"
              stroke="#062875"
              strokeOpacity="0.3"
              strokeWidth="1"
              strokeDasharray="2 5"
            />
            <path
              d="M0 80 Q 300 15, 620 65 T 1000 75"
              stroke="#0b46c4"
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="2 6"
            />
            <path
              d="M0 55 Q 350 110, 700 35 T 1000 60"
              stroke="#0b1120"
              strokeOpacity="0.18"
              strokeWidth="1"
            />
          </svg>

          <p className="mb-4 text-center font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#4b5563]">
            Works across your AI workflow
          </p>

          <div
            aria-label="Supported and target AI platforms"
            className="relative overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
            }}
          >
            <div className="animate-marquee items-center gap-10 py-2 sm:gap-14">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1 ? "true" : undefined}
                  className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
                >
                  {AI_AGENTS.map((agent) => (
                    <div
                      key={`${dup}-${agent.name}`}
                      className="flex items-center gap-2.5 text-[#0b1120]/80 transition-colors hover:text-[#0b46c4]"
                    >
                      {agent.icon}
                      <span className="text-lg font-semibold tracking-tight sm:text-xl">
                        {agent.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
