"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ShieldCheck, ShoppingCart, Store, Truck } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import type { Product } from "@/components/ProductCard";
import Reviews from "@/components/Reviews";

type Details = Product & { description: string; store?: { name: string; address?: string } };

const box = "flex items-center gap-3 rounded-2xl border border-[#E5E9DE] bg-[#F8F8F2] p-4 text-sm";

export default function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [product, setProduct] = useState<Details | null>(null);
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (isPending) return;
    if (!session) return router.replace(`/login?redirect=/shop/${id}`);
    fetch(`/api/products/${id}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setProduct)
      .catch(() => setError("Product not found"));
  }, [id, isPending, session, router]);

  async function addToCart() {
    setAdding(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: id }),
      });
      const data = await res.json();
      if (!res.ok) return void toast.error(data.message);
      toast.success(data.message);
      window.dispatchEvent(new Event("cart-updated"));
    } catch {
      toast.error("Something went wrong");
    } finally {
      setAdding(false);
    }
  }

  if (error) return <p className="min-h-screen p-10 text-center text-red-700">{error}</p>;
  if (!session || !product) return <p className="min-h-screen p-10 text-center">Loading...</p>;

  const off = product.discountPrice != null
    ? Math.round((1 - product.discountPrice / product.price) * 100)
    : 0;

  return (
    <main className="min-h-screen bg-[#F5F3E9] px-4 py-10 text-[#263C2D]">
      <div className="mx-auto max-w-6xl">
        <Link href="/shop" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#315C42]">
          <ArrowLeft size={16} /> Back to Shop
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="grid gap-8 rounded-[30px] border border-[#E4E6D9] bg-[#FFFDF7] p-5 shadow-xl md:grid-cols-2 md:p-8">
          <div className="relative overflow-hidden rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={product.image} alt={product.name}
              className="aspect-square w-full object-cover transition duration-500 hover:scale-105" />
            {off > 0 && (
              <span className="absolute left-4 top-4 rounded-full bg-[#D99A55] px-4 py-1 text-sm font-bold">
                {off}% OFF
              </span>
            )}
          </div>

          <div className="flex flex-col justify-center gap-5">
            <span className="w-fit rounded-full bg-[#E9EFE4] px-4 py-1 text-xs font-bold text-[#315C42]">
              {product.category?.name}
            </span>
            <h1 className="text-4xl font-extrabold text-[#315C42]">{product.name}</h1>
            <p className="leading-7 text-[#58675A]">{product.description}</p>

            <div className="flex flex-wrap items-end gap-3">
              <span className="text-4xl font-extrabold">৳{product.discountPrice ?? product.price}</span>
              {off > 0 && <span className="text-lg text-gray-500 line-through">৳{product.price}</span>}
              <span className="text-[#58675A]">/ {product.unit}</span>
            </div>

            <p className={`font-semibold ${product.stock > 0 ? "text-green-700" : "text-red-700"}`}>
              ● {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </p>

            <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} onClick={addToCart}
              disabled={adding || product.stock < 1}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#315C42] py-4 font-bold text-white disabled:opacity-60">
              <ShoppingCart size={20} /> {adding ? "Adding..." : "Add to Cart"}
            </motion.button>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className={box}><Truck className="text-[#315C42]" /> Home delivery</div>
              <div className={box}><ShieldCheck className="text-[#315C42]" /> Quality products</div>
            </div>

            <div className={box}>
              <Store className="text-[#315C42]" />
              <span><b>{product.store?.name}</b><br />{product.store?.address}</span>
            </div>
          </div>
        </motion.div>

        <Reviews productId={id} />
      </div>
    </main>
  );
}