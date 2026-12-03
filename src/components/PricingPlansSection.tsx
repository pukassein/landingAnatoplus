import { CheckCircle2 } from "lucide-react";
import { CONTACT_WHATSAPP_URL } from "../config/links";

const PLANS = [
  {
    title: "Plan Básico",
    description:
      "Ideal para quienes quieren practicar por su cuenta y enfocarse en resolver preguntas de examen.",
    features: [
      "Acceso al banco de preguntas",
      "Práctica por temas",
      "Resolución de preguntas",
      "Seguimiento básico del avance",
    ],
    recommended: false,
  },
  {
    title: "Plan Completo",
    description:
      "Una preparación más completa, con práctica, contenido guiado y acompañamiento académico.",
    features: [
      "Todo lo del banco de preguntas",
      "Videoaulas",
      "Materiales de repaso",
      "Simulacros",
      "Simulacros evaluados por el profesor",
    ],
    recommended: true,
  },
];

export function PricingPlansSection() {
  return (
    <section
      id="planes"
      className="border-t border-[var(--border)] bg-[var(--surface)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-gold-dark)]">
            Planes
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">
            Elegí el plan que mejor se adapta a tu preparación
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--text)]">
            Dos maneras de prepararte con AnatoPlus, según el nivel de acompañamiento que necesites.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:items-stretch lg:gap-6">
          {PLANS.map((plan) => (
            <article
              key={plan.title}
              className={`relative flex flex-col rounded-2xl border p-6 sm:p-8 ${
                plan.recommended
                  ? "border-[var(--brand-gold)] bg-[var(--brand-gold-soft)] shadow-[0_18px_40px_-28px_rgba(15,23,42,0.5)]"
                  : "border-[var(--border)] bg-[var(--surface)]"
              }`}
            >
              {plan.recommended && (
                <span className="mb-5 inline-flex w-fit rounded-full bg-[var(--brand-gold)] px-3 py-1 text-xs font-bold text-slate-950">
                  Más completo
                </span>
              )}

              <h3 className="text-xl font-bold text-[var(--ink)] sm:text-2xl">{plan.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text)] sm:text-base">
                {plan.description}
              </p>

              <ul className="mt-6 flex-1 space-y-3" aria-label={`Incluye ${plan.title}`}>
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-[var(--text)]">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-gold-dark)]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href={CONTACT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-bold transition-colors ${
                  plan.recommended
                    ? "bg-[var(--brand-gold)] text-slate-950 hover:bg-[var(--brand-gold-hover)]"
                    : "border border-slate-300 bg-white text-[var(--ink)] hover:border-slate-400 hover:bg-slate-50"
                }`}
                aria-label={`Quiero el ${plan.title} por WhatsApp`}
              >
                Quiero este plan
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
