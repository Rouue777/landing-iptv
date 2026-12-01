
import { getWhatsAppLink, whatsappMessages } from "@/lib/whatsapp";
import type { PricingPlan } from "@/data/pricing-plans";

interface PricingCardProps {
  plan: PricingPlan;
}

export function PricingCard({ plan }: PricingCardProps) {
  const whatsappLink = getWhatsAppLink(
    whatsappMessages.plan(plan.name, plan.price)
  );

  return (
    <article
      className={`relative flex h-full flex-col rounded-2xl border p-5 transition-all duration-300 sm:p-6 ${
        plan.highlight
          ? "border-sky-400/50 bg-gradient-to-b from-sky-500/[0.12] to-[#111827] shadow-[0_0_30px_rgba(56,189,248,0.10)] sm:shadow-[0_0_40px_rgba(56,189,248,0.10)]"
          : "border-white/10 bg-white/[0.03] hover:border-white/20"
      }`}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-1/2 max-w-[90%] -translate-x-1/2 whitespace-nowrap rounded-full border border-sky-300/30 bg-sky-500 px-3 py-1 text-[10px] font-semibold text-white shadow-lg sm:px-4 sm:text-xs">
          {plan.badge}
        </span>
      )}

      <div className="mb-5 sm:mb-6">
        <h3 className="text-lg font-semibold text-white">
          {plan.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {plan.description}
        </p>
      </div>

      <div className="mb-5 sm:mb-6">
        <div className="flex items-baseline gap-1">
          <span className="text-sm font-medium text-slate-400">
            R$
          </span>

          <span className="text-4xl font-bold tracking-tight text-white">
            {plan.price.toFixed(2).replace(".", ",")}
          </span>
        </div>

        <p className="mt-2 text-sm text-slate-400">
          {plan.duration} de acesso
        </p>

        {plan.pricePerMonth && (
          <p className="mt-1 text-sm font-medium text-sky-300">
            Equivale a R$ {plan.pricePerMonth.toFixed(2).replace(".", ",")}/mês
          </p>
        )}
      </div>

      <div className="mt-auto border-t border-white/10 pt-5">
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex min-h-12 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 active:scale-[0.98] ${
            plan.highlight
              ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/20 hover:brightness-110"
              : "border border-white/10 bg-white/[0.05] text-white hover:border-sky-400/40 hover:bg-sky-500/10"
          }`}
        >
          Escolher plano
        </a>
      </div>
    </article>
  );
}
