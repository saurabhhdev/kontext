import Link from "next/link";
import { Header } from "@/components/header/Header";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#f6f6f4] text-[#0b1120]">
      <Header />
      <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-4 text-center">
        <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#0b46c4]">
          404 / NOT FOUND
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-[#4b5563] sm:text-base">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-xl bg-[#070b14] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e293b]"
        >
          Back to Home
        </Link>
      </main>
    </div>
  );
}
