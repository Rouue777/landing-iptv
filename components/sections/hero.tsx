
"use client";

import { HeroCore } from "@/components/ui/hero-core";
import { PlatformOrbit } from "@/components/ui/platform-orbit";
import { EnergyConnections } from "@/components/ui/energy-connections";
import { EnergyParticles } from "@/components/ui/energy-particles";
import { getWhatsAppLink, whatsappMessages } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative flex h-screen min-h-[600px] w-full items-center justify-center overflow-hidden bg-[#080b12] px-5 sm:px-6"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        {/* Imagem cinematográfica */}
        <div className="absolute inset-0 bg-[url('/logos/background.jpg')] bg-cover bg-center opacity-20" />

        {/* Iluminação central */}
        <div className="absolute left-1/2 top-[40%] h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-[140px]" />

        {/* Iluminação inferior */}
        <div className="absolute bottom-0 left-1/2 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      {/* Conteúdo principal */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-center">

        {/* Núcleo principal */}
        <div className="relative flex w-full items-center justify-center">
          <div className="relative aspect-square w-full max-w-[min(68vh,600px)]">
            <EnergyParticles />
            <EnergyConnections />
            <PlatformOrbit />
            <HeroCore />
          </div>
        </div>

        {/* Texto abaixo do núcleo */}
        <div className="relative z-20 mt-6 flex w-full flex-col items-center text-center">



          {/* Headline */}
          <h1 className="max-w-2xl text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl"
            id="hero-title">
            Um universo de entretenimento{" "}
            <span className="bg-gradient-to-r from-sky-300 to-blue-500 bg-clip-text text-transparent">
              em um só lugar.
            </span>
          </h1>

          {/* CTA */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="#servicos"
              className="group inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(56,189,248,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-sky-400 hover:shadow-[0_0_35px_rgba(56,189,248,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
            >
              Explorar serviços
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href={getWhatsAppLink(whatsappMessages.support)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-sky-400/50 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
            >
              Falar com suporte
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
