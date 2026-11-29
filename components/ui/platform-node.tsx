
"use client";

import { motion } from "motion/react";

type PlatformNodeProps = {
  name: string;
  initials: string;
  index: number;
};

export function PlatformNode({ name, initials, index }: PlatformNodeProps) {
  const entranceDelay = index * 0.12;

  return (
    <motion.div
      className="group flex flex-col items-center gap-2"
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -4, 0],
      }}
      transition={{
        opacity: {
          duration: 0.7,
          delay: entranceDelay,
          ease: "easeOut",
        },
        scale: {
          duration: 0.7,
          delay: entranceDelay,
          ease: "easeOut",
        },
        y: {
          duration: 4 + (index % 3),
          repeat: Infinity,
          ease: "easeInOut",
          delay: entranceDelay,
        },
      }}
      whileHover={{ scale: 1.08 }}
    >
      <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-sky-400/30 bg-[#0b1728]/90 shadow-[0_0_20px_rgba(56,189,248,0.12)] transition-all duration-300 group-hover:border-sky-300 group-hover:shadow-[0_0_30px_rgba(56,189,248,0.3)] sm:h-16 sm:w-16">
        <div className="absolute inset-1 rounded-full border border-white/5" />

        <span className="relative text-lg font-bold text-white">
          {initials}
        </span>
      </div>

      <span className="text-[10px] font-medium tracking-wide text-gray-400 transition-colors group-hover:text-sky-300 sm:text-xs">
        {name}
      </span>
    </motion.div>
  );
}
