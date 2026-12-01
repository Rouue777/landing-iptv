
"use client";

import { motion } from "motion/react";

interface ContentCardProps {
  title: string;
  image: string;
  category?: string;
  href: string;
}

export function ContentCard({
  title,
  image,
  category,
  href,
}: ContentCardProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Quero assistir ${title} pela PlayScreen. Falar pelo WhatsApp.`}
      whileHover={{ y: -8, scale: 1.025 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative block w-[150px] shrink-0 cursor-pointer overflow-hidden rounded-xl border border-white/[0.08] bg-[#111827] shadow-lg transition-all duration-300 hover:border-sky-400/30 hover:shadow-[0_12px_35px_rgba(56,189,248,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 sm:w-[180px] md:w-[200px] lg:w-[210px]"
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Gradiente cinematográfico */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-[#080b12]/20 to-transparent opacity-90" />

        {/* Iluminação no hover */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sky-500/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Informações do conteúdo */}
        <div className="absolute inset-x-0 bottom-0 p-3">
          {category && (
            <span className="inline-block rounded-full border border-sky-300/20 bg-sky-400/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-sky-300 backdrop-blur-sm">
              {category}
            </span>
          )}

          <h3 className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-white drop-shadow-md">
            {title}
          </h3>
        </div>
      </div>
    </motion.a>
  );
}
