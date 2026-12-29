import Link from "next/link";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export type Product = {
  _id: string;
  name: string;
  image: string;
  unit: string;
  price: number;
  discountPrice?: number;
  stock: number;
  category?: { name: string };
  store?: { name: string };
};

export default function ProductCard({ product: p }: { product: Product }) {
   const router = useRouter();

  async function addToCart() {
    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: p._id }),
    });
    if (res.status === 401) return router.push("/login");
    const data = await res.json();
    if (!res.ok) return void toast.error(data.message);
    toast.success(data.message);
    window.dispatchEvent(new Event("cart-updated"));
  }
  return (
    <motion.article whileHover={{ y: -4 }} className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E9DE] bg-white">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.image} alt={p.name} className="aspect-square w-full object-cover" />
      <div className="flex flex-1 flex-col gap-1 p-4 text-[#263C2D]">
        <p className="text-xs text-[#58675A]">{p.category?.name} · {p.store?.name}</p>
        <h2 className="line-clamp-1 font-bold">{p.name}</h2>
        <p className="text-sm text-[#58675A]">{p.unit}</p>
        <p className="font-bold text-[#315C42]">
          ৳{p.discountPrice ?? p.price}
          {p.discountPrice != null && (
            <>
              <span className="ml-2 text-sm font-normal text-gray-500 line-through">৳{p.price}</span>
              <span className="ml-2 text-xs text-red-700">
                {Math.round((1 - p.discountPrice / p.price) * 100)}% off
              </span>
            </>
          )}
        </p>
        <p className={`text-sm ${p.stock > 0 ? "text-green-700" : "text-red-700"}`}>
          {p.stock > 0 ? "In stock" : "Out of stock"}
        </p>
        <Link href={`/shop/${p._id}`} className="mt-auto rounded-xl bg-[#315C42] py-2 text-center text-sm font-bold text-white">
          View Details
        </Link>
                <button onClick={addToCart} disabled={p.stock < 1}
          className="rounded-xl border border-[#315C42] py-2 text-sm font-bold text-[#315C42] disabled:opacity-50">
          Add to Cart
        </button>
      </div>
    </motion.article>
  );
}