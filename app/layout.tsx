
import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://landing-iptv-9xoj.vercel.app/"),

  title: {
    default: "PlayScreen | Seu entretenimento em um só lugar",
    template: "%s | PlayScreen",
  },

  description:
    "Conheça a PlayScreen e descubra uma experiência de entretenimento para TV, celular e computador. Escolha seu plano e fale com nossa equipe.",

  applicationName: "PlayScreen",

  keywords: [
    "PlayScreen",
    "entretenimento",
    "filmes",
    "séries",
    "esportes",
    "animes",
    "TV",
    "celular",
    "computador",
  ],

  openGraph: {
    title: "PlayScreen | Seu entretenimento em um só lugar",
    description:
      "Descubra a experiência PlayScreen e aproveite seus conteúdos favoritos em diferentes dispositivos.",
    siteName: "PlayScreen",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/logos/Playscreen.jpg",
        width: 1200,
        height: 630,
        alt: "PlayScreen - Seu entretenimento em um só lugar",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "PlayScreen | Seu entretenimento em um só lugar",
    description:
      "Descubra a experiência PlayScreen em diferentes dispositivos.",
    images: ["/logos/Playscreen.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} antialiased`}>
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
