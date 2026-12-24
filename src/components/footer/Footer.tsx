import Link from "next/link";
import { APP_CONFIG } from "@/lib/config";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[#062875]/20 bg-[#f6f6f4] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-4 text-center text-sm text-[#4b5563] sm:text-base">
        <div className="flex items-center gap-2.5">
          <img
            src="/brand/logo.svg"
            alt="Kontext logo"
            className="h-9 w-9 rounded-xl border border-[#062875]/20"
          />
          <span className="italic">Kontext — Portable AI conversation context.</span>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium text-[#0b1120]">
          <Link href="/import" className="underline-offset-4 hover:underline">
            Import Context
          </Link>
          <a
            href={APP_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:underline"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
