import Link from "next/link";
import { APP_CONFIG } from "@/lib/config";

export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-2 z-50 flex justify-center px-2 sm:top-3">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center gap-1 rounded-2xl border border-[#062875]/60 bg-[#0b46c4]/95 p-1 shadow-lg shadow-[#062875]/20 backdrop-blur-md"
      >
        <Link
          href="/"
          aria-label="Kontext home"
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1 transition-colors hover:bg-[#eef2f9] md:h-14 md:w-14"
        >
          <img
            src="/brand/logo.svg"
            alt="Kontext logo"
            className="h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12"
          />
        </Link>

        <div className="flex items-center gap-1 rounded-2xl border border-[#062875]/50 bg-[#0939a3]/90 p-1">
          <Link
            href="/#how-it-works"
            className="hidden h-10 items-center justify-center rounded-xl border border-[#1254db]/70 px-3 text-sm font-medium text-white transition-colors hover:border-[#041b52] hover:bg-[#1658e0] sm:flex sm:h-10 sm:px-4 sm:text-base md:h-12 md:px-5 md:text-lg"
          >
            How it works
          </Link>
          <Link
            href="/#features"
            className="hidden h-10 items-center justify-center rounded-xl border border-[#1254db]/70 px-3 text-sm font-medium text-white transition-colors hover:border-[#041b52] hover:bg-[#1658e0] sm:flex sm:h-10 sm:px-4 sm:text-base md:h-12 md:px-5 md:text-lg"
          >
            Features
          </Link>
          <a
            href={APP_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository"
            className="flex h-10 items-center justify-center rounded-xl border border-[#1254db]/70 px-3 text-white transition-colors hover:border-[#041b52] hover:bg-[#1658e0] md:h-12 md:px-4"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current md:h-6 md:w-6"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
        </div>

        <Link
          href="/import"
          className="flex h-12 items-center justify-center rounded-xl bg-[#070b14] px-4 text-sm font-light text-white transition-colors hover:bg-[#1e293b] sm:px-5 sm:text-xl md:h-14 md:px-6"
        >
          Import Context
        </Link>
      </nav>
    </header>
  );
}
