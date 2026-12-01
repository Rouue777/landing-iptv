
"use client";

import { useState } from "react";

import {
  deviceExperiences,
  type DeviceType,
} from "@/data/product-experience";

import { pricingPlans } from "@/data/pricing-plans";

import { DeviceTabs } from "@/components/ui/device-tabs";
import { DevicePreview } from "@/components/ui/device-preview";
import { PricingCard } from "@/components/ui/pricing-card";

export function ProductExperienceSection() {
  const [activeDevice, setActiveDevice] =
    useState<DeviceType>("tv");

  const selectedDevice = deviceExperiences.find(
    (device) => device.id === activeDevice
  )!;

  return (
    <section
      id="experiencia"
      className="relative isolate w-full overflow-hidden bg-[#080b12] px-4 py-16 sm:px-6 sm:py-24 lg:py-28"
    >
      {/* Iluminação ambiente */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[280px] w-[500px] -translate-x-1/2 rounded-full bg-sky-500/[0.06] blur-[100px] sm:h-[350px] sm:w-[700px] sm:blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[250px] w-[300px] rounded-full bg-blue-600/[0.04] blur-[90px] sm:h-[300px] sm:w-[400px] sm:blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Cabeçalho */}
        <div className="mx-auto mb-8 max-w-3xl text-center sm:mb-10">
          <span className="mb-3 inline-block text-[10px] font-semibold uppercase tracking-[0.25em] text-sky-400 sm:text-xs sm:tracking-[0.3em]">
            Experiência PlayScreen
          </span>

          <h2 className="text-[2rem] font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Seu entretenimento,
            <span className="block bg-gradient-to-r from-sky-300 to-blue-500 bg-clip-text text-transparent">
              em qualquer tela.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Uma experiência completa para aproveitar seus
            conteúdos favoritos na TV, no celular ou no computador.
          </p>
        </div>

        {/* Seleção de dispositivos */}
        <div className="mb-8 sm:mb-10">
          <DeviceTabs
            activeDevice={activeDevice}
            onDeviceChange={setActiveDevice}
          />
        </div>

        {/* Demonstração */}
        <DevicePreview device={selectedDevice} />

        {/* Planos */}
        <div id="precos" className="mt-16 scroll-mt-24 sm:mt-24">
          <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-12">
            <span className="mb-3 inline-block text-[10px] font-semibold uppercase tracking-[0.25em] text-sky-400 sm:text-xs sm:tracking-[0.3em]">
              Escolha seu plano
            </span>

            <h3 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Entretenimento que cabe no seu bolso.
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              Escolha o período ideal para começar sua experiência
              com a PlayScreen.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-xl text-center text-xs leading-relaxed text-slate-500 sm:mt-8">
            Após escolher seu plano, você será direcionado ao WhatsApp
            para receber atendimento e concluir a contratação.
          </p>
        </div>
      </div>
    </section>
  );
}
