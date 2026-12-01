"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ContentCard } from "@/components/ui/content-card";
import { getWhatsAppLink, whatsappMessages } from "@/lib/whatsapp";

interface Content {
  id: number;
  title: string;
  image: string;
  category?: string;
}

interface ContentCarouselProps {
  items: Content[];
}

export function ContentCarousel({ items }: ContentCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!carouselRef.current) return;

    const amount = carouselRef.current.clientWidth * 0.8;

    carouselRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="group/carousel relative w-full">
      {/* Botão anterior */}
      <button
        onClick={() => scroll("left")}
        aria-label="Ver conteúdos anteriores"
        className="absolute left-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#111827]/90 text-white shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-sky-400/40 hover:bg-sky-500/20 md:flex md:opacity-0 md:group-hover/carousel:opacity-100"
      >
        <ChevronLeft size={22} />
      </button>

      {/* Lista de conteúdos */}
      <motion.div
        ref={carouselRef}
        className="flex gap-3 overflow-x-auto scroll-smooth pb-6 scrollbar-none snap-x snap-mandatory sm:gap-4"
      >
        {items.map((item) => (
          <div key={item.id} className="snap-start">
            <ContentCard
              title={item.title}
              image={item.image}
              category={item.category}
              href={getWhatsAppLink(whatsappMessages.content(item.title))}
            />
          </div>
        ))}
      </motion.div>

      {/* Botão próximo */}
      <button
        onClick={() => scroll("right")}
        aria-label="Ver próximos conteúdos"
        className="absolute right-2 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#111827]/90 text-white shadow-xl backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-sky-400/40 hover:bg-sky-500/20 md:flex md:opacity-0 md:group-hover/carousel:opacity-100"
      >
        <ChevronRight size={22} />
      </button>
    </div>
  );
}