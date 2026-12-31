"use client";
import Skeleton from "@/components/Skeleton";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import ProductCard, { type Product } from "@/components/ProductCard";

export default function WishlistPage() {
  const [items, setItems] = useState<Product[] | null>(null);
  const load = useCallback(
    () => fetch("/api/wishlist")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setItems)
      .catch(() => { setItems([]); toast.error("Could not load wishlist"); }),
    [],
  );
  useEffect(() => { load(); }, [load]);

  async function remove(id: string) {
    const res = await fetch(`/api/wishlist/${id}`, { method: "DELETE" });
    if (!res.ok) return void toast.error("Could not remove");
    load();
  }

  if (!items) return <Skeleton />;
  if (!items.length) return <p>Your wishlist is empty.</p>;

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((p) => (
        <div key={p._id} className="flex flex-col gap-2">
          <ProductCard product={p} />
          <button onClick={() => remove(p._id)} className="font-bold text-red-600">Remove</button>
        </div>
      ))}
    </div>
  );
}