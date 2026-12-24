const FEATURES = [
  {
    num: "01",
    title: "Conversation extraction",
    description:
      "Turn a public AI conversation into portable context in seconds.",
  },
  {
    num: "02",
    title: "Decisions preserved",
    description:
      "Keep the choices, rationale, and important outcomes that shape your work.",
  },
  {
    num: "03",
    title: "Constraints retained",
    description:
      "Carry requirements, boundaries, and technical details into the next session.",
  },
  {
    num: "04",
    title: "Clean export formats",
    description:
      "Use a structured format that is easy to read, save, and reuse.",
  },
  {
    num: "05",
    title: "Tool-independent context",
    description:
      "Move your work between AI tools without starting the conversation over.",
  },
  {
    num: "06",
    title: "Ready to continue",
    description:
      "Pick up your project with clear, complete context wherever you work next.",
  },
  {
    num: "07",
    title: "Privacy-first design",
    description:
      "Your conversations are never stored or shared by default, and your context stays under your control.",
  },
] as const;

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative z-10 border-t border-[#062875]/20 bg-[#f6f6f4] px-4 pb-28 pt-20 text-[#0b1120] sm:px-6 sm:pt-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-[#0b46c4]">
            WHAT YOU KEEP
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0b1120] sm:text-4xl lg:text-5xl">
            Context that stays <span className="text-[#0b46c4]">useful.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[#4b5563]">
            Every extracted conversation is shaped to help you continue, not just
            look back.
          </p>
        </div>

        <ol className="mt-12 space-y-2.5">
          {FEATURES.map((item) => (
            <li
              key={item.num}
              className="grid gap-2.5 rounded-xl border border-[#0b46c4] bg-[#0b46c4] p-4 text-white sm:grid-cols-[62px_1fr] sm:items-center sm:gap-4 sm:px-5 sm:py-4"
            >
              <span className="font-mono text-sm tracking-[0.18em] text-white/75">
                {item.num}
              </span>
              <div>
                <h3 className="text-lg font-semibold leading-snug sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-sm leading-relaxed text-white/85">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
