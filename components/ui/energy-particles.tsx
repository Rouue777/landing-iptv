
"use client";

import { motion } from "motion/react";

const particles = Array.from({ length: 24 }, (_, index) => {
  const angle = (index / 24) * Math.PI * 2;
  const radius = 30 + (index % 4) * 5;

  return {
    id: index,
    x: 50 + Math.cos(angle) * radius,
    y: 50 + Math.sin(angle) * radius,
    size: index % 3 === 0 ? 3 : 2,
    duration: 4 + (index % 4),
    delay: (index % 8) * 0.4,
  };
});

export function EnergyParticles() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-sky-300"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            boxShadow: "0 0 10px 2px rgba(56,189,248,0.35)",
          }}
          animate={{
            x: [0, 6, -4, 0],
            y: [0, -8, 6, 0],
            opacity: [0.2, 0.7, 0.3, 0.2],
            scale: [0.8, 1.15, 0.9, 0.8],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
