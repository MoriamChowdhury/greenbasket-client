"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import type { Product } from "@/components/ProductCard";
import OrderLoader from "@/components/OrderLoader";

type Item = { product: Product; quantity: number };
const input = "w-full rounded-xl border border-[#E1E6DB] bg-white px-4 py-3";
const button = "w-full rounded-xl bg-[#315C42] py-3 font-bold text-white disabled:opacity-60";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [items, setItems] = useState<Item[] | null>(null);
  const [delivery, setDelivery] = useState({ name: "", phone: "", address: "" });
  const [step, setStep] = useState<"address" | "review" | "done">("address");
  const [method, setMethod] = useState("cod");
  const [loading, setLoading] = useState(false);
  const userId = session?.user.id;

  useEffect(() => {
    if (isPending) return;
    if (!userId) return router.replace("/login?redirect=/checkout");
    fetch("/api/cart")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setItems(d.items))
      .catch(() => setItems([]));
  }, [isPending, userId, router]);

  function handleAddress(e: FormEvent) {
    e.preventDefault();
    setStep("review");
  }

  async function placeOrder() {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200)); // loader dekhanor jonno
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...delivery, paymentMethod: method }),
      });
      const data = await res.json();
      if (!res.ok) return void toast.error(data.message);
      if (data.url) return void (window.location.href = data.url);
      setStep("done");
      window.dispatchEvent(new Event("cart-updated"));
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  if (!userId || !items) return <p className="min-h-screen p-10 text-center">Loading...</p>;

  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const payable = items.reduce((s, i) => s + (i.product.discountPrice ?? i.product.price) * i.quantity, 0);
  const charge = new Set(items.map((i) => i.product.store?.name)).size * 60;

  return (
    <main className="min-h-screen bg-[#F5F3E9] px-4 py-10 text-[#263C2D]">
      {loading && <OrderLoader />}
      <div className="mx-auto max-w-xl space-y-4 rounded-3xl bg-[#FFFDF7] p-6 shadow-xl">
        {step === "done" ? (
          <div className="text-center">
            <h1 className="mb-4 text-2xl font-extrabold text-[#315C42]">Order placed successfully</h1>
            <Link href="/shop" className="font-bold text-[#315C42]">Continue shopping</Link>
          </div>
        ) : items.length === 0 ? (
          <p className="text-center">Your cart is empty. <Link href="/shop" className="font-bold">Go to Shop</Link></p>
        ) : step === "address" ? (
          <form onSubmit={handleAddress} className="space-y-4">
            <h1 className="text-2xl font-extrabold text-[#315C42]">Delivery Address</h1>
            <input required placeholder="Customer name" value={delivery.name}
              onChange={(e) => setDelivery({ ...delivery, name: e.target.value })} className={input} />
            <input required type="tel" pattern="01[3-9][0-9]{8}" placeholder="Contact number (01XXXXXXXXX)" value={delivery.phone}
              onChange={(e) => setDelivery({ ...delivery, phone: e.target.value })} className={input} />
            <textarea required placeholder="Delivery address" value={delivery.address}
              onChange={(e) => setDelivery({ ...delivery, address: e.target.value })} className={input} />
            <button className={button}>Continue to Checkout</button>
          </form>
        ) : (
          <>
            <h1 className="text-2xl font-extrabold text-[#315C42]">Checkout</h1>
            <p className="text-sm text-[#58675A]">{delivery.name}, {delivery.phone}<br />{delivery.address}</p>
            <p className="flex justify-between"><span>Subtotal</span><span>৳{subtotal.toFixed(2)}</span></p>
            <p className="flex justify-between"><span>Discount</span><span>−৳{(subtotal - payable).toFixed(2)}</span></p>
            <p className="flex justify-between"><span>Delivery charge</span><span>৳{charge}</span></p>
            <p className="flex justify-between text-lg font-bold"><span>Total</span><span>৳{(payable + charge).toFixed(2)}</span></p>
            <select aria-label="Payment method" value={method} onChange={(e) => setMethod(e.target.value)} className={input}>
              <option value="cod">Cash on Delivery</option>
              <option value="online">Online Payment (SSLCommerz)</option>
            </select>
            <button onClick={placeOrder} disabled={loading} className={button}>
              {loading ? "Placing order..." : "Place Order"}
            </button>
            <button onClick={() => setStep("address")} className="w-full text-sm font-semibold">Edit address</button>
          </>
        )}
      </div>
    </main>
  );
}