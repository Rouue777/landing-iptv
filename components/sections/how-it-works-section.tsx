
"use client";

import {
    Compass,
    MessageCircle,
    Clock3,
    CheckCircle2,
} from "lucide-react";

import { StepCard } from "@/components/ui/step-card";
import { motion } from "motion/react";

const steps = [
    {
        number: "01",
        title: "Explore as possibilidades",
        description:
            "Conheça as opções de filmes, séries, esportes e animes disponíveis.",
        icon: Compass,
    },
    {
        number: "02",
        title: "Converse com nossa equipe",
        description:
            "Tire suas dúvidas, conheça os detalhes do serviço e solicite seu teste gratuito.",
        icon: MessageCircle,
    },
    {
        number: "03",
        title: "Experimente por 24 horas",
        description:
            "Nossa equipe verifica sua solicitação e, se aprovado, libera seu acesso para você conhecer a experiência.",
        icon: Clock3,
        badge: "Teste gratuito de 24h",
    },
    {
        number: "04",
        title: "Escolha seu plano",
        description:
            "Gostou da experiência? Confira os planos disponíveis, escolha o ideal para você e receba as orientações para começar.",
        icon: CheckCircle2,
    },
];

export function HowItWorksSection() {
    return (
        <section
            id="como-funciona"
            className="relative isolate w-full overflow-hidden bg-[#080b12] px-4 py-20 sm:px-6 sm:py-24 lg:py-28"
        >
            {/* Iluminação ambiente */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute left-1/2 top-0 h-[350px] w-[700px] -translate-x-1/2 rounded-full bg-sky-500/[0.05] blur-[120px]" />
                <div className="absolute bottom-0 left-0 h-[300px] w-[400px] rounded-full bg-blue-600/[0.04] blur-[110px]" />
            </div>

            <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
                {/* Cabeçalho */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mx-auto mb-16 max-w-2xl text-center"
                >
                    <span className="mb-4 inline-block text-xs font-semibold tracking-[0.25em] text-sky-400">
                        SIMPLES ASSIM
                    </span>

                    <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Comece sua experiência em poucos passos.
                    </h2>

                    <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg">
                        Conheça a PlayScreen, experimente por 24 horas e escolha a melhor
                        opção para você.
                    </p>
                </motion.div>

                {/* Etapas */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
                    {steps.map((step, index) => (
                        <StepCard
                            key={step.number}
                            {...step}
                            delay={index * 0.1}
                        />
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="mt-14 text-center"
                >
                    <h3 className="text-xl font-semibold text-white sm:text-2xl">
                        Que tal conhecer antes de contratar?
                    </h3>

                    <p className="mt-3 text-sm text-slate-400 sm:text-base">
                        Solicite seu teste gratuito de 24 horas pelo nosso atendimento.
                    </p>


                    <a
                        href="https://wa.me/5571993090095?text=Ol%C3%A1%21%20Gostaria%20de%20saber%20mais%20sobre%20a%20PlayScreen%20e%20solicitar%20meu%20teste%20gratuito%20de%2024%20horas."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-sky-400 hover:shadow-lg hover:shadow-sky-500/20"
                    >
                        <MessageCircle size={18} />
                        Solicitar teste gratuito
                    </a>

                </motion.div>
            </div>
        </section>
    );
}
