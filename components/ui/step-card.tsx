
"use client";

import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";

interface StepCardProps {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
  delay?: number;
}

export function StepCard({
  number,
  title,
  description,
  icon: Icon,
  badge,
  delay = 0,
}: StepCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1420]/80 p-6 transition-colors duration-300 hover:border-sky-400/30 hover:bg-[#111c2b]"
    >
      {/* Número da etapa */}
      <span className="absolute right-6 top-5 text-4xl font-bold text-white/[0.06]">
        {number}
      </span>

      {/* Ícone */}
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/[0.08] text-sky-400 transition-colors duration-300 group-hover:bg-sky-400/[0.15]">
        <Icon size={23} strokeWidth={1.8} />
      </div>

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col">
        <h3 className="mb-3 text-lg font-semibold text-white">
          {title}
        </h3>

        <p className="text-sm leading-7 text-slate-400">
          {description}
        </p>

        {badge && (
          <span className="mt-5 w-fit rounded-full border border-sky-400/20 bg-sky-400/[0.08] px-3 py-1 text-xs font-medium text-sky-300">
            {badge}
          </span>
        )}
      </div>
    </motion.article>
  );
}
