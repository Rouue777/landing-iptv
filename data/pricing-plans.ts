export interface PricingPlan {
  id: "15-days" | "30-days" | "3-months";
  name: string;
  duration: string;
  price: number;
  description: string;
  highlight?: boolean;
  badge?: string;
  pricePerMonth?: number;
}

export const pricingPlans: PricingPlan[] = [
  {
    id: "15-days",
    name: "Plano 15 dias",
    duration: "15 dias",
    price: 15,
    description: "Ideal para conhecer a experiência PlayScreen.",
  },
  {
    id: "30-days",
    name: "Plano 30 dias",
    duration: "30 dias",
    price: 25,
    description: "Mais tempo para aproveitar seus conteúdos favoritos.",
  },
  {
    id: "3-months",
    name: "Plano 3 meses",
    duration: "3 meses",
    price: 60,
    description: "Mais economia para aproveitar por mais tempo.",
    highlight: true,
    badge: "Melhor custo-benefício",
    pricePerMonth: 20,
  },
];