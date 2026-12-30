"use client";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";

type Data = { average: number; list: { _id: string; name: string; rating: number; comment: string }[] };
const stars = (n: number) => "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));

export default function Reviews({ productId }: { productId: string }) {
  const [data, setData] = useState<Data>({ average: 0, list: [] });
  const [sending, setSending] = useState(false);

  const load = useCallback(
    () => fetch(`/api/reviews/${productId}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setData)
      .catch(() => {}),
    [productId],
  );
  useEffect(() => { load(); }, [load]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    try {
      const res = await fetch(`/api/reviews/${productId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await res.json();
      if (!res.ok) return void toast.error(result.message);
      toast.success(result.message);
      form.reset();
      load();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="mt-8 space-y-4 rounded-3xl bg-[#FFFDF7] p-6 shadow">
      <h2 className="text-2xl font-extrabold text-[#315C42]">Reviews</h2>
      <p>
        <span className="text-xl text-[#B7791F]">{stars(data.average)}</span> {data.average.toFixed(1)} ({data.list.length})
      </p>

      <form onSubmit={submit} className="space-y-3">
        <select name="rating" aria-label="Rating" defaultValue="5" className="rounded-xl border bg-white px-4 py-2">
          {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} star</option>)}
        </select>
        <textarea name="comment" required maxLength={500} placeholder="Write a review" aria-label="Review"
          className="w-full rounded-xl border bg-white px-4 py-3" />
        <button disabled={sending} className="rounded-xl bg-[#315C42] px-6 py-2 font-bold text-white disabled:opacity-60">
          {sending ? "Submitting..." : "Submit Review"}
        </button>
      </form>

      {data.list.length === 0 && <p className="text-[#58675A]">No reviews yet.</p>}
      {data.list.map((r) => (
        <div key={r._id} className="border-t pt-3">
          <p className="font-bold">{r.name} <span className="text-[#B7791F]">{stars(r.rating)}</span></p>
          <p className="text-[#58675A]">{r.comment}</p>
        </div>
      ))}
    </section>
  );
}