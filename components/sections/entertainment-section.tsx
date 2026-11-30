
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Film,
  Tv,
  Trophy,
  Clapperboard,
} from "lucide-react";

import { ContentCarousel } from "@/components/ui/content-carousel";
import { entertainmentData } from "@/data/entertainment";

const categories = [
  {
    id: "filmes",
    label: "Filmes",
    icon: Film,
    title: "Filmes para todos os momentos",
    description: "Explore grandes sucessos do cinema.",
  },
  {
    id: "series",
    label: "Séries",
    icon: Tv,
    title: "Histórias que prendem sua atenção",
    description: "Descubra séries de diferentes gêneros.",
  },
  {
    id: "esportes",
    label: "Esportes",
    icon: Trophy,
    title: "A emoção acontece aqui",
    description: "Acompanhe o universo dos esportes.",
  },
  {
    id: "animes",
    label: "Animes",
    icon: Clapperboard,
    title: "Um universo de histórias",
    description: "Explore grandes títulos do mundo dos animes.",
  },
] as const;

type CategoryId = keyof typeof entertainmentData;

export function EntertainmentSection() {
  const [activeCategory, setActiveCategory] =
    useState<CategoryId>("filmes");

  const selectedCategory = categories.find(
    (category) => category.id === activeCategory
  )!;

  const contents = entertainmentData[activeCategory];

  return (
    <section
      id="servicos"
      className="relative isolate w-full overflow-hidden bg-[#080b12] px-5 pb-24 pt-20 sm:px-6 sm:py-24 lg:pt-28"
    >
      {/* Iluminação de transição */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#080b12] via-sky-950/5 to-transparent" />

      {/* Iluminação ambiente */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[350px] w-[700px] -translate-x-1/2 rounded-full bg-sky-500/[0.06] blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-[300px] w-[400px] rounded-full bg-blue-600/[0.04] blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">

        {/* Cabeçalho */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.3em] text-sky-400">
            Seu entretenimento
          </span>

          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Tudo o que você quer assistir,
            <span className="block bg-gradient-to-r from-sky-300 to-blue-500 bg-clip-text text-transparent">
              em um só lugar.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Filmes, séries, esportes e animes: explore diferentes opções de entretenimento e encontre seu próximo favorito.
          </p>
        </div>

        {/* Navegação de categorias */}
        <div className="mb-10 flex justify-center">
          <div className="flex max-w-full gap-2 overflow-x-auto rounded-full border border-white/[0.08] bg-white/[0.03] p-1.5 scrollbar-none">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-3 text-sm font-medium transition-all duration-300 sm:px-6 ${isActive
                      ? "text-white"
                      : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                    }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-category"
                      className="absolute inset-0 rounded-full border border-sky-300/30 bg-gradient-to-r from-sky-500 to-blue-600 shadow-[0_0_25px_rgba(56,189,248,0.25)]"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}

                  <Icon
                    size={17}
                    className="relative z-10"
                  />

                  <span className="relative z-10">
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Catálogo da categoria selecionada */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="mb-2 block text-[10px] font-bold uppercase tracking-[0.25em] text-sky-400">
                  Seleção PlayScreen
                </span>

                <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {selectedCategory.title}
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
                  {selectedCategory.description}
                </p>
              </div>

              <span className="w-fit rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-300">
                {contents.length} conteúdos
              </span>
            </div>

            <ContentCarousel items={contents} />
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
