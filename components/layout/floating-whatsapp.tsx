
"use client";

import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
    return (
        <a
            href="https://wa.me/5571993090095?text=Ol%C3%A1%21%20Gostaria%20de%20conhecer%20melhor%20a%20PlayScreen."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fale conosco pelo WhatsApp"
            className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.25)] transition-all duration-300 hover:scale-110 hover:bg-[#20bd5a] hover:shadow-[0_8px_35px_rgba(37,211,102,0.4)] active:scale-95 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
        >
            {/* Efeito de iluminação */}
            <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Ícone */}
            <MessageCircle
                size={26}
                strokeWidth={2}
                className="relative z-10 transition-transform duration-300 group-hover:rotate-[-8deg] sm:h-7 sm:w-7"
            />

            {/* Tooltip desktop */}
            <span className="pointer-events-none absolute right-[calc(100%+12px)] hidden translate-x-2 whitespace-nowrap rounded-lg border border-white/10 bg-[#111c2b] px-3 py-2 text-xs font-medium text-white opacity-0 shadow-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
                Fale conosco
            </span>
        </a>
    );
}
