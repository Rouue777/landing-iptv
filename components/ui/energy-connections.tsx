
"use client";

import { motion } from "motion/react";
import { streamingPlatforms } from "@/data/streaming-platforms";

export function EnergyConnections() {
  const total = streamingPlatforms.length;

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <filter id="energy-glow">
          <feGaussianBlur stdDeviation="0.7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {streamingPlatforms.map((platform, index) => {
        const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
        const radius = 43;

        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        const curve = 5;
        const tangentX = -sin * curve;
        const tangentY = cos * curve;

        const startX = 50 + (radius - 7) * cos;
        const startY = 50 + (radius - 7) * sin;

        const endX = 50 + 17 * cos;
        const endY = 50 + 17 * sin;

        const control1X = 50 + 32 * cos + tangentX;
        const control1Y = 50 + 32 * sin + tangentY;

        const control2X = 50 + 22 * cos + tangentX;
        const control2Y = 50 + 22 * sin + tangentY;

        const path = `
          M ${startX} ${startY}
          C ${control1X} ${control1Y},
            ${control2X} ${control2Y},
            ${endX} ${endY}
        `;

        return (
          <g key={platform.id} filter="url(#energy-glow)">
            {/* Linha de conexão permanente */}
            <path
              d={path}
              stroke="#38bdf8"
              strokeWidth="0.35"
              opacity="0.25"
              strokeLinecap="round"
            />

            {/* Primeiro fluxo de energia */}
            <motion.path
              d={path}
              pathLength={100}
              stroke="#7dd3fc"
              strokeWidth="0.9"
              strokeLinecap="round"
              strokeDasharray="2 98"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: -100 }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "linear",
                delay: index * 0.3,
              }}
            />

            {/* Segundo fluxo de energia */}
            <motion.path
              d={path}
              pathLength={100}
              stroke="#38bdf8"
              strokeWidth="0.6"
              strokeLinecap="round"
              strokeDasharray="1.5 98.5"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: -100 }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "linear",
                delay: index * 0.3 + 1.2,
              }}
            />
          </g>
        );
      })}
    </svg>
  );
}
