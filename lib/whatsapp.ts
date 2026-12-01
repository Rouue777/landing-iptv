
const WHATSAPP_NUMBER = "557194054208";

export function getWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  hero:
    "Olá! Fiquei curioso... como é possível reunir tantas opções de entretenimento em um só lugar? Quero conhecer melhor a PlayScreen!",

  support:
    "Olá! Tudo bem? Gostaria de conhecer melhor a PlayScreen. Tenho algumas dúvidas sobre o serviço e gostaria de receber ajuda.",

  content: (title: string) =>
    `Olá! Quero assistir ${title} pela PlayScreen!  Como faço para começar?`,

  plan: (planName: string, price: number) =>
    `Olá! Tenho interesse no ${planName} da PlayScreen, no valor de R$ ${price.toFixed(2).replace(".", ",")}. Gostaria de saber como faço para contratar!`,
};
