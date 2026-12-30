"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBasket, Store } from "lucide-react";
import toast from "react-hot-toast";

export type Product = {
  _id: string; name: string; image: string; unit: string; price: number;
  discountPrice?: number; stock: number; category?: { name: string }; store?: { name: string };
};

export default function ProductCard({ product: p }: { product: Product }) {
  const router = useRouter();
  const off = p.discountPrice != null ? Math.round((1 - p.discountPrice / p.price) * 100) : 0;

  async function addToCart() {
    const res = await fetch("/api/cart", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: p._id }),
    });
    if (res.status === 401) return router.push("/login");
    const data = await res.json();
    if (!res.ok) return void toast.error(data.message);
    toast.success(data.message);
    window.dispatchEvent(new Event("cart-updated"));
  }

  async function save() {
    const res = await fetch(`/api/wishlist/${p._id}`, { method: "POST" });
    if (res.status === 401) return router.push("/login");
    const data = await res.json();
    if (res.ok) toast.success(data.message);
    else toast.error(data.message);
  }

  return (
    <article className="group flex h-full flex-col rounded-[2rem] rounded-tr-md border border-[#E1E6DB] bg-[#FFFDF7] p-3 text-[#263C2D] transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
      <div className="relative overflow-hidden rounded-[1.5rem] rounded-tr-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={p.name} className="aspect-square w-full object-cover transition duration-700 group-hover:scale-110" />
        {off > 0 && <span className="absolute left-3 top-3 rounded-full bg-[#D99A55] px-3 py-1 text-xs font-black">{off}% OFF</span>}
        <button onClick={save} aria-label="Save to wishlist" title="Save to wishlist"
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-red-600 transition hover:scale-110">
          <Heart size={18} />
        </button>
        <span className={`absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold ${p.stock > 0 ? "text-green-700" : "text-red-700"}`}>
          ● {p.stock > 0 ? "In stock" : "Out of stock"}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2 pt-4">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#4F7144]">{p.category?.name}</p>
        <h3 className="mt-1 line-clamp-1 text-lg font-extrabold">{p.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-[#58675A]"><Store size={13} /> {p.store?.name} · {p.unit}</p>

        <div className="my-4 flex items-center justify-between border-t border-dashed border-[#C9D4C0] pt-4">
          <p className="text-2xl font-black text-[#315C42]">
            ৳{p.discountPrice ?? p.price}
            {off > 0 && <del className="ml-2 text-sm font-normal text-gray-500">৳{p.price}</del>}
          </p>
          <button onClick={addToCart} disabled={p.stock < 1} aria-label="Add to Cart" title="Add to Cart"
            className="grid h-12 w-12 place-items-center rounded-full bg-[#315C42] text-white transition group-hover:rotate-12 hover:bg-[#D99A55] disabled:opacity-40">
            <ShoppingBasket size={20} />
          </button>
        </div>

        <Link href={`/shop/${p._id}`} className="mt-auto rounded-full border border-[#315C42] py-2 text-center text-sm font-bold text-[#315C42] transition hover:bg-[#315C42] hover:text-white">
          View Details
        </Link>
      </div>
    </article>
  );
}