
"use client";

import { motion } from "motion/react";

export function HeroCore() {
  return (
    <div
      className="relative flex aspect-square w-full items-center justify-center"
      role="img"
      aria-label="Identidade visual da PlayScreen, representada por um núcleo central com anéis orbitais"
    >
      {/* Iluminação externa */}
      <motion.div
        className="absolute h-[75%] w-[75%] rounded-full bg-sky-500/10 blur-[90px]"
        aria-hidden="true"
        animate={{
          scale: [0.95, 1.08, 0.95],
          opacity: [0.45, 0.7, 0.45],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Anel externo */}
      <motion.div
        className="absolute h-[94%] w-[94%] rounded-full border border-sky-400/10"
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-sky-300/70 shadow-[0_0_12px_3px_rgba(56,189,248,0.5)]" />
      </motion.div>

      {/* Segundo anel */}
      <motion.div
        className="absolute h-[78%] w-[78%] rounded-full border border-sky-400/15"
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute right-[12%] top-[8%] h-1.5 w-1.5 rounded-full bg-sky-200 shadow-[0_0_10px_3px_rgba(56,189,248,0.5)]" />
      </motion.div>

      {/* Terceiro anel */}
      <motion.div
        className="absolute h-[62%] w-[62%] rounded-full border border-sky-300/20"
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute bottom-[8%] left-[15%] h-1 w-1 rounded-full bg-sky-300 shadow-[0_0_10px_3px_rgba(56,189,248,0.5)]" />
      </motion.div>

      {/* Anel interno */}
      <motion.div
        className="absolute h-[46%] w-[46%] rounded-full border border-sky-400/20"
        aria-hidden="true"
        animate={{ rotate: -360 }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
      />

      {/* Núcleo central */}
      <motion.div
        className="relative z-10 flex h-32 w-32 items-center justify-center rounded-full border border-sky-300/40 bg-gradient-to-br from-sky-400/20 via-[#0b1728] to-[#080b12] shadow-[inset_0_0_25px_rgba(56,189,248,0.12)] sm:h-40 sm:w-40"
        animate={{
          scale: [1, 1.035, 1],
          boxShadow: [
            "0 0 25px rgba(56,189,248,0.15), inset 0 0 25px rgba(56,189,248,0.08)",
            "0 0 45px rgba(56,189,248,0.3), inset 0 0 30px rgba(56,189,248,0.16)",
            "0 0 25px rgba(56,189,248,0.15), inset 0 0 25px rgba(56,189,248,0.08)",
          ],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Borda interna */}
        <div className="absolute inset-2 rounded-full border border-white/5"
        aria-hidden="true" />

        {/* Logo circular com pulsação suave */}
        <motion.div
          className="relative z-10 aspect-square w-[68%] overflow-hidden rounded-full border border-sky-300/20 bg-[#080b12] shadow-[0_0_18px_rgba(56,189,248,0.2)]"
          animate={{
            scale: [1, 1.025, 1],
            opacity: [0.92, 1, 0.92],
            boxShadow: [
              "0 0 12px rgba(56,189,248,0.15)",
              "0 0 24px rgba(56,189,248,0.35)",
              "0 0 12px rgba(56,189,248,0.15)",
            ],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <img
            src="/logos/Playscreen.jpg"
            alt="PlayScreen"
            className="h-full w-full rounded-full object-cover object-center"
          />
        </motion.div>
      </motion.div>

      {/* Pontos luminosos */}
      <div className="absolute left-[15%] top-[28%] h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_12px_4px_rgba(56,189,248,0.5)] " aria-hidden="true"/>

      <div className="absolute right-[17%] top-[20%] h-1 w-1 rounded-full bg-sky-200 shadow-[0_0_10px_3px_rgba(56,189,248,0.5)]" aria-hidden="true"/>

      <div className="absolute bottom-[18%] right-[25%] h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_12px_4px_rgba(56,189,248,0.4)]" aria-hidden="true"/>
    </div>
  );
}
