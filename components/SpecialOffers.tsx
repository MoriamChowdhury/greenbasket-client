"use client";
import Link from "next/link";
import type { Product } from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";

const off = (p: Product) => Math.round((1 - (p.discountPrice ?? p.price) / p.price) * 100);
const card = "group relative overflow-hidden rounded-[34px] transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl";
const zoom = "object-cover shadow-xl transition duration-700 group-hover:scale-110 group-hover:-rotate-3";
const button = "inline-block rounded-full bg-[#173B2B] font-extrabold text-white transition hover:-translate-y-1 hover:bg-[#D99A55] hover:text-[#173B2B]";

export default function SpecialOffers({ products }: { products: Product[] | null }) {
  const [main, ...rest] = products ?? [];

  return (
    <section className="mx-auto max-w-[1500px] px-4 py-14 text-[#173B2B]">
      <SectionHeading eyebrow="Best Deals" title="Special" before="Off" mark="e" after="rs"
        text="Discounted groceries from local stores, just for you." />

      {!products ? (
        <div className="h-[38rem] animate-pulse rounded-3xl bg-[#E9EFE4]" />
      ) : !main ? (
        <p className="text-center">No offers right now.</p>
      ) : (
        <div className={`grid gap-6 ${rest.length ? "lg:grid-cols-[1.35fr_1fr]" : ""}`}>
          <article className={`${card} flex min-h-[38rem] flex-col bg-[#DCE5D2] sm:block`}>
            <span className="absolute -right-20 top-20 h-[26rem] w-[26rem] rounded-full bg-white/40" />
            <div className="relative p-8 sm:flex sm:min-h-[38rem] sm:w-1/2 sm:flex-col sm:items-start sm:justify-center md:p-14">
              <span className="inline-block rounded-full bg-[#173B2B] px-5 py-3 text-xs font-black tracking-widest text-white">✦ DEAL OF THE WEEK</span>
              <h3 className="mt-7 text-4xl font-black leading-tight xl:text-5xl">{main.name}</h3>
              <p className="mt-4 text-[#3F5542]">{main.unit} · {main.store?.name}</p>
              <p className="mt-6 text-4xl font-black">
                ৳{main.discountPrice} <del className="ml-2 text-lg font-normal text-[#58675A]">৳{main.price}</del>
              </p>
              <Link href="/shop" className={`${button} mt-7 px-9 py-4 text-sm`}>Shop Now →</Link>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={main.image} alt={main.name}
              className={`${zoom} h-72 w-full origin-bottom sm:absolute sm:bottom-0 sm:right-6 sm:h-[85%] sm:w-[46%]`} />
            <span className="absolute right-8 top-8 z-10 grid h-24 w-24 rotate-12 place-items-center rounded-full bg-[#D99A55] text-center text-xl font-black shadow-lg">
              {off(main)}%<br />OFF
            </span>
          </article>

          {rest.length > 0 && (
            <div className="grid gap-6">
              {rest.slice(0, 2).map((p) => (
                <article key={p._id} className={`${card} flex min-h-72 items-center justify-between gap-4 bg-[#FBF9F2] p-8`}>
                  <div>
                    <p className="text-xs font-black tracking-[0.2em] text-[#5F7153]">{p.category?.name?.toUpperCase()}</p>
                    <h3 className="mt-4 text-3xl font-black leading-tight">{p.name}</h3>
                    <p className="mt-2 text-sm text-[#58675A]">{p.unit}</p>
                    <p className="mt-4 text-2xl font-black">
                      ৳{p.discountPrice} <del className="ml-1 text-sm font-normal text-[#58675A]">৳{p.price}</del>
                    </p>
                    <Link href="/shop" className={`${button} mt-4 px-6 py-3 text-xs`}>Shop Now</Link>
                  </div>
                  <span className="absolute right-5 top-5 z-10 rounded-full bg-[#E8EECF] px-4 py-2 text-xs font-black">{off(p)}% OFF</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} className={`${zoom} h-40 w-[45%] shrink-0 sm:h-52`} />
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}