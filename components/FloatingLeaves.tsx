"use client";
import { motion, useReducedMotion } from "motion/react";

const items = [
  { icon: "🍃", pos: "left-[8%] top-[18%]", time: 4 },
  { icon: "🥕", pos: "right-[10%] top-[14%]", time: 5 },
  { icon: "🥦", pos: "left-[12%] bottom-[14%]", time: 6 },
  { icon: "🍅", pos: "right-[8%] bottom-[20%]", time: 4.5 },
];

export default function FloatingLeaves() {
  const still = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((item) => (
        <motion.span
          key={item.icon}
          className={`absolute text-4xl md:text-6xl ${item.pos}`}
          animate={still ? undefined : { y: [0, -18, 0], x: [0, 10, 0], rotate: [-10, 12, -10] }}
          transition={{ duration: item.time, repeat: Infinity, ease: "easeInOut" }}
        >
          {item.icon}
        </motion.span>
      ))}
    </div>
  );
}