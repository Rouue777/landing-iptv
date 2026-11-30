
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
    "PlayScreen: seu universo de entretenimento em um só lugar. Conheça nossos serviços e descubra novas experiências.",

  applicationName: "PlayScreen",

  openGraph: {
    title: "PlayScreen | Seu entretenimento em um só lugar",
    description:
      "Descubra o universo de entretenimento da PlayScreen.",
    siteName: "PlayScreen",
    locale: "pt_BR",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "PlayScreen | Seu entretenimento em um só lugar",
    description:
      "Descubra o universo de entretenimento da PlayScreen.",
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
