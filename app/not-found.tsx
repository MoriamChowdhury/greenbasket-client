import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#F5F3E9] px-4 text-center text-[#263C2D]">
      <div>
        <p className="text-7xl">🧺</p>
        <h1 className="mt-4 text-6xl font-extrabold text-[#315C42]">404</h1>
        <p className="mt-2 text-[#58675A]">This aisle is empty. The page does not exist.</p>
        <Link href="/" className="mt-6 inline-block rounded-xl bg-[#315C42] px-8 py-3 font-bold text-white">
          Back to Home
        </Link>
      </div>
    </main>
  );
}