"use client";

import { useEffect, useState, type FormEvent } from "react";
import ProductCard, { type Product } from "@/components/ProductCard";

type Result = { key: string; products: Product[]; pages: number; error?: boolean };
const input = "rounded-xl border border-[#E1E6DB] bg-white px-4 py-2 text-[#263C2D]";
const button = "rounded-xl bg-[#315C42] px-5 py-2 font-bold text-white";
const grid = "grid gap-5 sm:grid-cols-2 lg:grid-cols-4";

export default function ShopPage() {
  const [filters, setFilters] = useState({ search: "", category: "", sort: "", min: "", max: "", page: 1 });
  const [result, setResult] = useState<Result>({ key: "none", products: [], pages: 0 });
  const [categories, setCategories] = useState<{ _id: string; name: string }[]>([]);

  const key = new URLSearchParams({ ...filters, page: String(filters.page) }).toString();
  const loading = result.key !== key;

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => (r.ok ? r.json() : []))
      .then(setCategories)
      .catch(() => {});
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/products?${key}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setResult({ key, products: d.products, pages: d.pages }))
      .catch(() => {
        if (!controller.signal.aborted) setResult({ key, products: [], pages: 0, error: true });
      });
    return () => controller.abort();
  }, [key]);

  const update = (change: Partial<typeof filters>) => setFilters((f) => ({ ...f, page: 1, ...change }));

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    update({ search: String(new FormData(e.currentTarget).get("search")) });
  }

  function handlePrice(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    update({ min: String(form.get("min")), max: String(form.get("max")) });
  }

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10">
      <h1 className="section-title mb-8 text-[#315C42]">Shop</h1>

      <div className="mb-8 flex flex-wrap gap-3">
        <form onSubmit={handleSearch} className="flex flex-1 gap-2">
          <input name="search" placeholder="Search products" aria-label="Search products" className={`${input} min-w-0 flex-1`} />
          <button className={button}>Search</button>
        </form>

        <select aria-label="Category" value={filters.category} onChange={(e) => update({ category: e.target.value })} className={input}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>

        <select aria-label="Sort" value={filters.sort} onChange={(e) => update({ sort: e.target.value })} className={input}>
          <option value="">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>

        <form onSubmit={handlePrice} className="flex flex-wrap gap-2">
          <input name="min" type="number" min="0" placeholder="Min ৳" aria-label="Minimum price" className={`${input} w-28`} />
          <input name="max" type="number" min="0" placeholder="Max ৳" aria-label="Maximum price" className={`${input} w-28`} />
          <button className={button}>Apply</button>
        </form>
      </div>

      {loading ? (
        <div className={grid}>
          {[1, 2, 3, 4].map((n) => <div key={n} className="h-96 animate-pulse rounded-2xl bg-[#E9EFE4]" />)}
        </div>
      ) : result.error ? (
        <p className="py-20 text-center text-red-700">Could not load products. Please refresh.</p>
      ) : result.products.length === 0 ? (
        <p className="py-20 text-center text-[#58675A]">No products found.</p>
      ) : (
        <div className={grid}>
          {result.products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}

      {!loading && result.pages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-4">
          <button disabled={filters.page === 1} onClick={() => update({ page: filters.page - 1 })} className={`${input} disabled:opacity-40`}>
            Previous
          </button>
          <span>{filters.page} / {result.pages}</span>
          <button disabled={filters.page >= result.pages} onClick={() => update({ page: filters.page + 1 })} className={`${input} disabled:opacity-40`}>
            Next
          </button>
        </div>
      )}
    </main>
  );
}