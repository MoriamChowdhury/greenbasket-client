"use client";
import { motion } from "motion/react";

export default function OrderLoader() {
  return (
    <div role="status" className="fixed inset-0 z-[60] grid place-items-center bg-[#F5F3E9]/90 backdrop-blur-sm">
      <div className="text-center">
        <div className="flex h-12 items-end justify-center gap-3 text-3xl">
          {["🥕", "🍅", "🥦"].map((item, i) => (
            <motion.span key={item} animate={{ y: [0, -28, 0], rotate: [0, 20, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}>
              {item}
            </motion.span>
          ))}
        </div>
        <motion.div className="mt-1 text-7xl" animate={{ rotate: [-6, 6, -6] }}
          transition={{ duration: 1, repeat: Infinity }}>
          🧺
        </motion.div>
        <p className="mt-4 font-bold text-[#315C42]">Packing your basket...</p>
      </div>
    </div>
  );
}