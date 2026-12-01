
"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { getWhatsAppLink, whatsappMessages } from "@/lib/whatsapp";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Preços", href: "#precos" },
];

const supportLink = getWhatsAppLink(whatsappMessages.support);

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080b12]/80 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10"
        aria-label="Navegação principal"
      >
        {/* Logo */}
        <a href="#inicio" className="flex shrink-0 items-center gap-2">
          <Image
            src="/logos/favicon.jpg"
            alt="PlayScreen"
            width={44}
            height={44}
            className="rounded-full object-cover"
            priority
          />

          <span className="text-xl font-bold tracking-tight">
            <span className="text-white">Play</span>
            <span className="text-sky-400">Screen</span>
          </span>
        </a>

        {/* Navegação desktop */}
        <div className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-gray-400 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}

          <a
            href={supportLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
          >
            Suporte
          </a>
        </div>

        {/* Menu mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="text-white md:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Menu mobile */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/10 bg-[#080b12] px-6 py-6 md:hidden"
        >
          <div className="flex flex-col gap-6">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-gray-300 transition-colors hover:text-sky-400"
              >
                {item.label}
              </Link>
            ))}

            <a
              href={supportLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white"
            >
              Falar com suporte
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
