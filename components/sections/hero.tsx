
"use client";

import { HeroCore } from "@/components/ui/hero-core";
import { PlatformOrbit } from "@/components/ui/platform-orbit";
import { EnergyConnections } from "@/components/ui/energy-connections";
import { EnergyParticles } from "@/components/ui/energy-particles";

export function Hero() {
    return (
        <section
            id="inicio"
            className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#080b12] px-6 pt-20"
        >
            {/* Background */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-[120px]" />
            </div>

            {/* Conteúdo principal */}
            <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-2">

                {/* Texto principal */}
                <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

                    {/* Selo */}
                    <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-sky-300">
                        <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_#38bdf8]" />
                        Entretenimento sem limites
                    </span>

                    {/* Headline */}
                    <h1 className="max-w-xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Seu universo de entretenimento.
                        <span className="mt-2 block bg-gradient-to-r from-sky-300 to-blue-500 bg-clip-text text-transparent">
                            Em um só lugar.
                        </span>
                    </h1>

                    {/* Descrição */}
                    <p className="mt-6 max-w-lg text-base leading-relaxed text-gray-400 sm:text-lg">
                        Filmes, séries, esportes e muito mais em uma experiência completa,
                        prática e feita para acompanhar você.
                    </p>

                    {/* CTA */}
                    <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                        <a
                            href="#servicos"
                            className="group inline-flex items-center gap-2 rounded-lg bg-sky-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(56,189,248,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-sky-400 hover:shadow-[0_0_35px_rgba(56,189,248,0.35)]"
                        >
                            Explorar serviços
                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                                →
                            </span>
                        </a>

                        <a
                            href="#suporte"
                            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-sky-400/50 hover:bg-white/5"
                        >
                            Falar com suporte
                        </a>
                    </div>
                </div>

                {/* Área da animação */}
                <div className="relative flex w-full items-center justify-center">
                    <div className="relative aspect-square w-full max-w-[520px]">
                        <EnergyParticles />
                        <EnergyConnections />
                        <PlatformOrbit />
                        <HeroCore />
                    </div>
                </div>
            </div>
        </section>
    );
}
