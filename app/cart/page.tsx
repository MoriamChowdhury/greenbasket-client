"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import type { Product } from "@/components/ProductCard";

type Item = { product: Product; quantity: number };

export default function CartPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [items, setItems] = useState<Item[] | null>(null);
  const [busy, setBusy] = useState(false);
  const userId = session?.user.id;

  const load = useCallback(
    () =>
      fetch("/api/cart")
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((d) => setItems(d.items))
        .catch(() => {
          setItems([]);
          toast.error("Could not load cart. Use a Normal User account.");
        }),
    [],
  );

  useEffect(() => {
    if (isPending) return;
    if (!userId) return router.replace("/login?redirect=/cart");
    load();
  }, [isPending, userId, router, load]);

  async function change(productId: string, quantity?: number) {
    setBusy(true);
    try {
      const res = await fetch(`/api/cart/${productId}`, {
        method: quantity ? "PATCH" : "DELETE",
        headers: { "Content-Type": "application/json" },
        body: quantity ? JSON.stringify({ quantity }) : undefined,
      });
      const data = await res.json();
      if (!res.ok) return void toast.error(data.message);
      await load();
      window.dispatchEvent(new Event("cart-updated"));
    } catch {
      toast.error("Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  if (!userId || !items) return <p className="min-h-screen p-10 text-center">Loading...</p>;

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const total = items.reduce((sum, i) => sum + (i.product.discountPrice ?? i.product.price) * i.quantity, 0);

  return (
    <main className="min-h-screen bg-[#F5F3E9] px-4 py-10 text-[#263C2D]">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-3xl font-extrabold text-[#315C42]">My Cart</h1>

        {items.length === 0 ? (
          <div className="rounded-3xl bg-[#FFFDF7] p-12 text-center">
            <p className="mb-4 text-[#58675A]">Your cart is empty.</p>
            <Link href="/shop" className="rounded-xl bg-[#315C42] px-6 py-3 font-bold text-white">Go to Shop</Link>
          </div>
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
            <div className="space-y-4">
              {items.map(({ product: p, quantity }) => (
                <div key={p._id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#E4E6D9] bg-[#FFFDF7] p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} className="h-24 w-24 rounded-xl object-cover" />
                  <div className="mr-auto">
                    <h2 className="font-bold">{p.name}</h2>
                    <p className="text-sm text-[#58675A]">{p.store?.name} · {p.unit}</p>
                    <p className="font-bold text-[#315C42]">৳{p.discountPrice ?? p.price}</p>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-[#E1E6DB] px-3 py-2">
                    <button aria-label="Decrease" disabled={busy || quantity <= 1} onClick={() => change(p._id, quantity - 1)} className="disabled:opacity-40">
                      <Minus size={16} />
                    </button>
                    <span className="w-6 text-center font-bold">{quantity}</span>
                    <button aria-label="Increase" disabled={busy || quantity >= p.stock} onClick={() => change(p._id, quantity + 1)} className="disabled:opacity-40">
                      <Plus size={16} />
                    </button>
                  </div>
                  <button aria-label="Remove" disabled={busy} onClick={() => change(p._id)} className="text-red-600">
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>

            <aside className="space-y-4 rounded-2xl border border-[#E4E6D9] bg-[#FFFDF7] p-6">
              <h2 className="text-xl font-bold">Cart Summary</h2>
              <p className="flex justify-between"><span>Total quantity</span><b>{count}</b></p>
              <p className="flex justify-between text-lg"><span>Total price</span><b>৳{total.toFixed(2)}</b></p>
              <Link href="/checkout" className="block rounded-xl bg-[#315C42] py-3 text-center font-bold text-white">
                Proceed to Checkout
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}