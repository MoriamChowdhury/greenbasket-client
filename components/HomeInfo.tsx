"use client";

import { motion } from "motion/react";
import { CreditCard, Package, ShoppingCart, UserPlus } from "lucide-react";
import WhyChoose from "@/components/WhyChoose";
import SectionHeading from "@/components/SectionHeading";

const steps = [
  { Icon: UserPlus, title: "Create an account", text: "Register or log in to start shopping." },
  { Icon: ShoppingCart, title: "Add groceries to cart", text: "Browse or search products from local stores." },
  { Icon: CreditCard, title: "Pay online or on delivery", text: "Add a delivery address, then choose SSLCommerz or cash." },
  { Icon: Package, title: "Track your order", text: "Follow the order status from your dashboard." },
];

function Wave({ flip }: { flip?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 40" preserveAspectRatio="none"
      className={`absolute left-0 h-10 w-full fill-[#F5F3E9] ${flip ? "bottom-0 rotate-180" : "top-0"}`}>
      <path d="M0 0H1440V30C1200 -5 960 55 720 25C480 -5 240 55 0 15Z" />
    </svg>
  );
}

export default function HomeInfo() {
  return (
    <>
      <WhyChoose />

      <section className="relative bg-[#213627] px-4 py-24 text-white">
        <Wave />
        <SectionHeading dark eyebrow="Simple Steps" title="How It" before="W" mark="o" after="rks"
          text="From sign up to delivery in four steps." />

        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ Icon, title, text }, i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="h-full">
              <div className="group h-full rounded-3xl border border-white/15 bg-white/5 p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:bg-white/10">
                <div className="mb-6 flex items-center justify-between">
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-bold tracking-widest text-[#A8D5A2]">
                    STEP 0{i + 1}
                  </span>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#FFFDF7] text-[#213627] shadow-lg transition group-hover:rotate-6 group-hover:bg-[#D99A55]">
                    <Icon size={26} />
                  </span>
                </div>
                <h3 className="mb-2 font-serif text-xl font-bold">{title}</h3>
                <p className="leading-7 text-[#D5DED2]">{text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <Wave flip />
      </section>
    </>
  );
}