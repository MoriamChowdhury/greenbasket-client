"use client";
import Skeleton from "@/components/Skeleton";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import Hero from "@/components/Hero";
import ProductCard, { type Product } from "@/components/ProductCard";
import SpecialOffers from "@/components/SpecialOffers";
import HomeInfo from "@/components/HomeInfo";
import SectionHeading from "@/components/SectionHeading";

const faqs = [
  ["How can I pay?", "Cash on Delivery or online payment through SSLCommerz."],
  ["What is the delivery charge?", "৳60 for each store in your order."],
  ["Can I cancel an order?", "Pending Cash on Delivery orders can be cancelled from My Orders."],
];

function Section({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  return (
    <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }} className="mx-auto max-w-7xl px-4 py-12">
      {heading}
      {children}
    </motion.section>
  );
}

function useProducts(query: string) {
  const [list, setList] = useState<Product[] | null>(null);
  useEffect(() => {
    fetch(`/api/products${query}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setList(d.products))
      .catch(() => setList([]));
  }, [query]);
  return list;
}

export default function HomePage() {
  const featured = useProducts("");
  const offers = useProducts("?offer=1");

  return (
    <main className="bg-[#F5F3E9] text-[#263C2D]">
      <Hero />

      <Section
        heading={
          <SectionHeading eyebrow="Curated Picks" title="Featured" before="Pr" mark="o" after="ducts"
            text="Everyday essentials and fresh picks from local stores." />
        }
      >
        {!featured ? (
          <Skeleton />
        ) : featured.length === 0 ? (
          <p className="text-center">No products available.</p>
        ) : (
          <>
            <div className="mb-5 flex justify-end">
              <Link href="/shop" className="group flex items-center gap-2 font-bold text-[#315C42]">
                View All
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#315C42] text-xl text-white transition group-hover:translate-x-1 group-hover:bg-[#D99A55]">
                  ›
                </span>
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.slice(0, 8).map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          </>
        )}
      </Section>

      <SpecialOffers products={offers} />

      <HomeInfo />

      <Section
        heading={
          <SectionHeading eyebrow="Need Help" title="Frequently Asked" before="Questi" mark="o" after="ns"
            text="Quick answers about payment, delivery and orders." />
        }
      >
        <div className="mx-auto max-w-2xl space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-2xl border border-[#E5E9DE] bg-white p-6">
              <summary className="cursor-pointer font-bold">{q}</summary>
              <p className="mt-2 text-[#58675A]">{a}</p>
            </details>
          ))}
        </div>
      </Section>
    </main>
  );
}