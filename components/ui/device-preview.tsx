
"use client";

import { motion, AnimatePresence } from "motion/react";

import type { DeviceExperience } from "@/data/product-experience";

interface DevicePreviewProps {
  device: DeviceExperience;
}

export function DevicePreview({ device }: DevicePreviewProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={device.id}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="w-full"
        role="tabpanel"
        aria-label={`Demonstração para ${device.label}`}
      >
        <div className="mx-auto mb-6 max-w-2xl px-2 text-center sm:mb-8">
          <h3 className="text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl lg:text-3xl">
            {device.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {device.description}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-5xl">
          {/* Iluminação ambiente */}
          <div className="pointer-events-none absolute inset-0 rounded-full bg-sky-500/[0.06] blur-[70px] sm:blur-[100px]" />

          {/* Mockup com fade nas bordas */}
          <motion.img
            src={device.image}
            alt={device.imageAlt}
            className="relative z-10 mx-auto block h-auto w-full object-contain"
            style={{
              maskImage:
                "radial-gradient(ellipse at center, black 65%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 65%, transparent 100%)",
            }}
            loading="lazy"
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
