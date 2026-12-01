
"use client";

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/557194054208?text=Ol%C3%A1%21%20Gostaria%20de%20conhecer%20melhor%20a%20PlayScreen."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco pelo WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.25)] transition-all duration-300 hover:scale-110 hover:bg-[#20bd5a] hover:shadow-[0_8px_35px_rgba(37,211,102,0.4)] active:scale-95 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
    >
      {/* Efeito de iluminação */}
      <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Logo WhatsApp */}
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="relative z-10 h-7 w-7 transition-transform duration-300 group-hover:scale-110 sm:h-8 sm:w-8"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.496.099-.198.05-.372-.025-.521-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.064 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.438-9.884 9.893-9.884 2.64 0 5.122 1.03 6.986 2.896a9.825 9.825 0 0 1 2.892 6.99c-.003 5.45-4.44 9.89-9.888 9.89m8.413-18.302A11.815 11.815 0 0 0 12.012 0C5.495 0 .19 5.3.187 11.816c0 2.08.544 4.11 1.58 5.9L.09 24l6.44-1.69a11.87 11.87 0 0 0 5.476 1.35h.005c6.516 0 11.82-5.3 11.823-11.817a11.78 11.78 0 0 0-3.37-8.36" />
      </svg>

      {/* Tooltip desktop */}
      <span className="pointer-events-none absolute right-[calc(100%+12px)] hidden translate-x-2 whitespace-nowrap rounded-lg border border-white/10 bg-[#111c2b] px-3 py-2 text-xs font-medium text-white opacity-0 shadow-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Fale conosco
      </span>
    </a>
  );
}
