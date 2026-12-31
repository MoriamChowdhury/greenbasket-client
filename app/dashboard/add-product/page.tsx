"use client";
import Skeleton from "@/components/Skeleton";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const input = "w-full rounded-xl border border-[#E1E6DB] bg-white px-4 py-3 text-[#263C2D]";

async function api(url: string, options?: RequestInit) {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

export default function AddProductPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [categories, setCategories] = useState<{ _id: string; name: string }[]>([]);
  const [store, setStore] = useState("");
  const [loading, setLoading] = useState(false);
  const role = session?.user.role;

  useEffect(() => {
    if (isPending) return;
    if (!session) return router.replace("/login?redirect=/dashboard/add-product");
    if (role !== "manager") return router.replace("/");
    api("/api/categories").then(setCategories).catch((e) => toast.error(e.message));
    api("/api/stores/mine").then((s) => setStore(s.name)).catch((e) => toast.error(e.message));
  }, [isPending, session, role, router]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formElement = e.currentTarget;
    const form = new FormData(formElement);
    const file = form.get("file") as File;
    if (file.size > 4 * 1024 * 1024) return void toast.error("Image must be under 4 MB");

    setLoading(true);
    try {
      const { url } = await api("/api/upload", { method: "POST", headers: { "Content-Type": file.type }, body: file });
      const discount = form.get("discountPrice");
      await api("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          description: form.get("description"),
          category: form.get("category"),
          unit: form.get("unit"),
          price: Number(form.get("price")),
          discountPrice: discount ? Number(discount) : undefined,
          stock: Number(form.get("stock")),
          image: url,
        }),
      });
      toast.success("Product added");
      formElement.reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  if (isPending || role !== "manager") return <Skeleton />;

  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-[#315C42]">Add Product</h1>
      <p className="mb-6 mt-1 text-[#58675A]">Store: {store || "Not assigned"}</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" placeholder="Product name" required className={input} />
        <textarea name="description" placeholder="Description" required className={input} />
        <input name="file" type="file" accept="image/*" required className={input} />
        <select name="category" required defaultValue="" className={input}>
          <option value="" disabled>Select category</option>
          {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <input name="unit" placeholder="Unit (1 kg, 500 g)" required className={input} />
        <input name="price" type="number" min="1" step="0.01" placeholder="Price" required className={input} />
        <input name="discountPrice" type="number" min="1" step="0.01" placeholder="Discounted price (optional)" className={input} />
        <input name="stock" type="number" min="0" placeholder="Stock quantity" required className={input} />
        <button disabled={loading || !store} className="w-full rounded-xl bg-[#315C42] py-3 font-bold text-white disabled:opacity-60">
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>
    </main>
  );
}