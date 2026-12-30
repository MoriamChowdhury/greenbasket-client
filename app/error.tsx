"use client";
import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-[#F5F3E9] px-4 text-center text-[#263C2D]">
      <div>
        <p className="text-7xl">🥀</p>
        <h1 className="mt-4 text-3xl font-extrabold text-[#315C42]">Something went wrong</h1>
        <p className="mt-2 text-[#58675A]">Please try again or go back to the home page.</p>
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={reset} className="rounded-xl bg-[#315C42] px-6 py-3 font-bold text-white">Try Again</button>
          <Link href="/" className="rounded-xl border border-[#315C42] px-6 py-3 font-bold text-[#315C42]">Home</Link>
        </div>
      </div>
    </main>
  );
}