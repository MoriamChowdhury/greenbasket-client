"use client";
import Skeleton from "@/components/Skeleton";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";

type Item = { _id: string; name: string; description: string; unit: string; price: number;
  discountPrice?: number; stock: number; image: string };
const input = "w-full rounded-lg border px-3 py-2";

export default function MyStorePage() {
  const [items, setItems] = useState<Item[] | null>(null);
  const [edit, setEdit] = useState("");
  const load = useCallback(
    () => fetch("/api/products/mine").then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setItems).catch(() => { setItems([]); toast.error("Could not load products"); }),
    [],
  );
  useEffect(() => { load(); }, [load]);

  async function send(id: string, method: string, body?: object) {
    const res = await fetch(`/api/products/${id}`, {
      method, headers: { "Content-Type": "application/json" }, body: body && JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) return void toast.error(data.message);
    toast.success(method === "DELETE" ? "Deleted" : "Updated");
    setEdit("");
    load();
  }

  function save(e: FormEvent<HTMLFormElement>, id: string) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    send(id, "PATCH", { ...f, price: Number(f.price), stock: Number(f.stock),
      discountPrice: f.discountPrice ? Number(f.discountPrice) : null });
  }

  if (!items) return <Skeleton />;
  if (!items.length) return <p>No products available.</p>;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {items.map((p) => (
        <div key={p._id} className="rounded-2xl bg-white p-4 shadow">
          {edit === p._id ? (
            <form onSubmit={(e) => save(e, p._id)} className="space-y-2">
              {(["name", "description", "unit", "price", "discountPrice", "stock"] as const).map((key) => (
                <label key={key} className="block text-sm">{key}
                  <input name={key} defaultValue={p[key] ?? ""} required={key !== "discountPrice"}
                    type={["price", "discountPrice", "stock"].includes(key) ? "number" : "text"}
                    min="0" step="any" className={input} />
                </label>
              ))}
              <button className="mr-4 font-bold text-[#315C42]">Save</button>
              <button type="button" onClick={() => setEdit("")}>Cancel</button>
            </form>
          ) : (
            <div className="flex gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} className="h-24 w-24 rounded-xl object-cover" />
              <div>
                <h2 className="font-bold">{p.name}</h2>
                <p className="text-sm">৳{p.discountPrice ?? p.price} · {p.unit} · Stock: {p.stock}</p>
                <button onClick={() => setEdit(p._id)} className="mr-4 font-bold text-[#315C42]">Edit</button>
                <button onClick={() => confirm("Delete this product?") && send(p._id, "DELETE")} className="font-bold text-red-600">Delete</button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}