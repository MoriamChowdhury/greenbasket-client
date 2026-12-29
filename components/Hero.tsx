"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const slides = [
  {
    image: "/hero/1.jpg",
    eyebrow: "FRESHNESS YOU CAN TRUST",
    title: "A little freshness,",
    highlight: "every day.",
    description: "Bring home the goodness of fresh vegetables, fruits and everyday essentials.",
    tag: "Naturally fresh",
  },
  {
    image: "/hero/2.jpg",
    eyebrow: "YOUR DAILY GROCERY PARTNER",
    title: "Good food,",
    highlight: "better living.",
    description: "Discover quality groceries from local stores and enjoy a simpler shopping experience.",
    tag: "Everyday goodness",
  },
  {
    image: "/hero/3.jpg",
    eyebrow: "FRESH TO YOUR DOORSTEP",
    title: "Shop fresh,",
    highlight: "live better.",
    description: "Everything your kitchen needs, delivered right to your doorstep with care.",
    tag: "Fresh delivery",
  },
];

const ovalShape = "48% 52% 44% 56% / 43% 48% 52% 57%";

export default function Hero() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const expandTimer = setTimeout(() => setExpanded(true), 3000);
    const nextTimer = setTimeout(() => {
      setActive((prev) => (prev + 1) % slides.length);
      setExpanded(false);
    }, 8000);

    return () => {
      clearTimeout(expandTimer);
      clearTimeout(nextTimer);
    };
  }, [active]);

  const slide = slides[active];

  return (
    <section className="relative isolate min-h-[680px] overflow-hidden bg-[#F5F7EF]">
      {/* FULL BANNER IMAGE */}
      <AnimatePresence mode="sync">
        {expanded && (
          <motion.div
            key={`full-${active}`}
            className="absolute inset-0 z-0"
            initial={{ clipPath: "ellipse(28% 36% at 77% 50%)" }}
            animate={{ clipPath: "ellipse(150% 150% at 77% 50%)" }}
            exit={{ opacity: 0 }}
            transition={{ clipPath: { duration: 3, ease: [0.76, 0, 0.24, 1] } }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.image} alt="Fresh groceries" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#142B1D]/90 via-[#142B1D]/55 to-[#142B1D]/10" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ORGANIC OVAL IMAGE */}
      <AnimatePresence mode="sync">
        {!expanded && (
          <motion.div
            key={`oval-${active}`}
            initial={{ clipPath: "circle(0% at 77% 50%)", opacity: 0 }}
            animate={{ clipPath: "circle(100% at 77% 50%)", opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-[5%] top-[10%] z-10 hidden h-[80%] w-[49%] overflow-hidden md:block"
            style={{ borderRadius: ovalShape }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.image} alt="Fresh grocery collection" className="h-full w-full object-cover" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* OVAL BORDER */}
      {!expanded && (
        <div
          className="pointer-events-none absolute right-[4.5%] top-[9%] z-20 hidden h-[82%] w-[50%] border border-[#A6B99A]/60 md:block"
          style={{ borderRadius: ovalShape }}
        />
      )}

      {/* CONTENT */}
      <div className="relative z-30 mx-auto flex min-h-[680px] max-w-[1400px] items-center px-6 py-20 sm:px-10 lg:px-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl md:max-w-[45%]"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#D99A55]" />
              <span className={`text-xs font-bold tracking-[0.22em] ${expanded ? "text-[#CFE3BB]" : "text-[#315C42]"}`}>
                {slide.eyebrow}
              </span>
            </div>

            <h1 className={`text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-[68px] ${expanded ? "text-white" : "text-[#263F30]"}`}>
              {slide.title}
              <span className={`mt-2 block font-serif font-medium italic ${expanded ? "text-[#CFE3BB]" : "text-[#4F7144]"}`}>
                {slide.highlight}
              </span>
            </h1>

            <p className={`mt-7 max-w-md text-base leading-8 sm:text-lg ${expanded ? "text-white/90" : "text-[#58675A]"}`}>
              {slide.description}
            </p>

            <Link
              href="/shop"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#D99A55] px-8 py-4 text-sm font-bold text-[#263F30] shadow-lg transition hover:-translate-y-1 hover:bg-[#E8AD6C]"
            >
              Shop Now
              <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
            </Link>

            <div className="mt-12 flex items-center gap-4">
              {slides.map((item, index) => (
                <button
                  key={item.image}
                  onClick={() => {
                    setActive(index);
                    setExpanded(false);
                  }}
                  aria-label={`Slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    active === index ? "w-10 bg-[#D99A55]" : expanded ? "w-2 bg-white/50" : "w-2 bg-[#A6B99A]"
                  }`}
                />
              ))}
              
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* FLOATING FRESHNESS CARD */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-24 right-8 z-40 hidden rounded-2xl border border-white/70 bg-white/90 px-5 py-4 shadow-xl backdrop-blur-md md:block"
      >
        <p className="text-sm font-bold text-[#315C42]">🌿 {slide.tag}</p>
        <p className="mt-1 text-xs text-[#58675A]">GreenBasket · Everyday goodness</p>
      </motion.div>
    </section>
  );
}