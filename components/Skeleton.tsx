export default function Skeleton({ cards = 4 }: { cards?: number }) {
  return (
    <div role="status" aria-label="Loading" className="mx-auto grid w-full max-w-7xl gap-5 p-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: cards }, (_, i) => (
        <div key={i} className="h-48 animate-pulse rounded-3xl bg-[#E1E8DA]" />
      ))}
    </div>
  );
}
