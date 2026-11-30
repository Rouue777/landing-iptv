
"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const navigation = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Preços", href: "#precos" },
  { label: "Suporte", href: "#suporte" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080b12]/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

        {/* Logo provisória */}
        <a href="#inicio" className="flex items-center gap-2">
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
        </div>

        {/* Acesso */}
        <div className="hidden md:block">

        </div>

        {/* Menu mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          className="text-white md:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Menu mobile expandido */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#080b12] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-6">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-gray-300 hover:text-sky-400"
              >
                {item.label}
              </Link>
            ))}


          </div>
        </div>
      )}
    </header>
  );
}
