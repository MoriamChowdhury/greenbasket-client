"use client";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";

const input = "w-full rounded-lg border bg-white px-3 py-2";
const button = "rounded-lg bg-[#315C42] px-5 py-2 font-bold text-white disabled:opacity-60";

export default function StoresPage() {
  const [busy, setBusy] = useState("");

  async function add(e: FormEvent<HTMLFormElement>, url: string) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(url);
    const res = await fetch(url, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    setBusy("");
    if (!res.ok) return void toast.error((await res.json()).message);
    toast.success("Added");
    form.reset();
  }

  return (
    <div className="max-w-md space-y-8">
      <form onSubmit={(e) => add(e, "/api/categories")} className="space-y-3">
        <h2 className="text-xl font-bold">Add Category</h2>
        <input name="name" placeholder="Category name" required className={input} />
        <button disabled={!!busy} className={button}>{busy === "/api/categories" ? "Adding..." : "Add"}</button>
      </form>
      <form onSubmit={(e) => add(e, "/api/stores")} className="space-y-3">
        <h2 className="text-xl font-bold">Add Store</h2>
        <input name="name" placeholder="Store name" required className={input} />
        <input name="address" placeholder="Address" required className={input} />
        <input name="managerEmail" type="email" placeholder="Manager email" required className={input} />
        <button disabled={!!busy} className={button}>{busy === "/api/stores" ? "Adding..." : "Add"}</button>
      </form>
    </div>
  );
}