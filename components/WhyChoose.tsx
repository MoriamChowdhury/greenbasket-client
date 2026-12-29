"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { BadgePercent, Leaf, ShieldCheck, Truck } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const items = [
  { Icon: Leaf, title: "Fresh and Quality Products", short: "Live stock", color: "bg-[#C9B8C9]",
    text: "Local stores list their own groceries with live stock, so availability is clear before ordering." },
  { Icon: BadgePercent, title: "Affordable Prices", short: "Clear discounts", color: "bg-[#E9CDB4]",
    text: "Regular and discounted prices are shown upfront, with the delivery charge visible at checkout." },
  { Icon: Truck, title: "Fast Home Delivery", short: "Order tracking", color: "bg-[#D6CDC0]",
    text: "Groceries arrive at the chosen address, and every order status can be followed from the dashboard." },
  { Icon: ShieldCheck, title: "Secure Payment System", short: "SSLCommerz / COD", color: "bg-[#EDD99B]",
    text: "Pay online through SSLCommerz or choose Cash on Delivery." },
];

const places = ["left-[33%] top-0", "right-0 top-[33%]", "bottom-0 left-[33%]", "left-0 top-[33%]"];
const spring = { type: "spring" as const, stiffness: 60, damping: 16 };

export default function WhyChoose() {
  const [turn, setTurn] = useState(1);
  const active = ((turn % 4) + 4) % 4;
  const current = items[active];

  const goTo = (i: number) => {
    const step = (i - active + 4) % 4;
    setTurn(turn + (step === 3 ? -1 : step));
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 text-[#263F30]">
<SectionHeading eyebrow="Our Promise" title="Why Choose" before="GreenB" mark="a" after="sket?"
  text="Fresh groceries from local stores, delivered to your doorstep." />
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
          <span className="absolute inset-[17%] rounded-full border-2 border-dashed border-[#A6B99A]" />
          <span className="absolute left-1/2 top-0 z-20 -translate-x-1/2 border-x-[10px] border-t-[14px] border-x-transparent border-t-[#D99A55]" />
          <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#263F30] text-center text-xs font-black text-white sm:h-24 sm:w-24">
            GREEN<br />BASKET
          </span>

          <motion.div animate={{ rotate: -turn * 90 }} transition={spring} className="pointer-events-none absolute inset-0">
            {items.map(({ Icon, title, short, color }, i) => (
              <div key={title} className={`absolute aspect-square w-[34%] ${places[i]}`}>
                <motion.button type="button" onClick={() => goTo(i)} aria-pressed={active === i}
                  animate={{ rotate: turn * 90 }} transition={spring}
                  className={`pointer-events-auto flex h-full w-full flex-col justify-between rounded-3xl border-2 p-2.5 text-left shadow-xl sm:p-5 ${color} ${active === i ? "border-[#263F30]" : "border-white/70"}`}>
                  <Icon className="h-6 w-6 sm:h-8 sm:w-8" />
                  <span>
                    <span className="block text-[11px] font-black leading-tight sm:text-base">{title}</span>
                    <span className="hidden text-xs sm:block">{short}</span>
                  </span>
                </motion.button>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div key={active} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
          className="min-h-72 rounded-[36px] border border-[#E4E6D9] bg-[#FFFDF7] p-8 shadow-xl md:p-11">
          <span className="rounded-full bg-[#E9EFE4] px-4 py-2 text-sm font-bold">0{active + 1} / 04</span>
          <h3 className="mt-8 border-t border-[#E4E6D9] pt-8 text-3xl font-black md:text-4xl">{current.title}</h3>
          <p className="mt-4 text-lg leading-8 text-[#58675A]">{current.text}</p>
        </motion.div>
      </div>
    </section>
  );
}