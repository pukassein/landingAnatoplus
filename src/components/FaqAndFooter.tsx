import { ChevronDown, MessageCircle } from "lucide-react";
import { useState } from "react";
import {
  APP_LOGIN_URL,
  APP_REGISTER_URL,
  CONTACT_WHATSAPP_URL,
  isWhatsappConfigured,
} from "../config/links";
import { FAQ_ITEMS } from "../data/landingConfig";
import { BrandLogo } from "./BrandLogo";

interface FaqAndFooterProps {
  onOpenWhatsappModal: () => void;
}

export function FaqAndFooter({ onOpenWhatsappModal }: FaqAndFooterProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const whatsappReady = isWhatsappConfigured();

  return (
    <>
      {/* Section 06: Preguntas frecuentes */}
      <section
        id="preguntas"
        className="py-20 lg:py-24 border-t border-[var(--border)] bg-[var(--background)]"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[var(--brand-gold-dark)]">
              03. Preguntas frecuentes
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
              Dudas habituales antes de empezar
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)] bg-[var(--surface)] rounded-xl px-6">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-2 text-left text-base font-semibold text-[var(--ink)] hover:text-[var(--brand-gold-dark)] transition-colors"
                  >
                    <span>{item.pregunta}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-[var(--muted)] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 pb-2 text-sm text-[var(--text)] leading-relaxed">
                      {item.respuesta}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Conversion Band */}
      <section className="py-16 lg:py-20 border-t border-[var(--border)] bg-[var(--ink)] text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Empezá tu preparación en Anatomía con AnatoPlus
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Creá tu cuenta para estudiar Anatomía con método o iniciá sesión si ya formás parte de
              AnatoPlus.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={APP_REGISTER_URL}
              className="min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[var(--brand-gold)] px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-[var(--brand-gold-hover)] transition-colors whitespace-nowrap"
            >
              Quiero prepararme con AnatoPlus
            </a>
            <a
              href={APP_LOGIN_URL}
              className="min-h-[44px] inline-flex items-center justify-center rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              Iniciar sesión
            </a>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--surface)] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 pb-8 border-b border-[var(--border)]">
            <div className="space-y-2">
              <BrandLogo className="h-7" />
              <p className="text-xs text-[var(--muted)]">
                Plataforma educativa paraguaya · Preparación en Anatomía para Medicina
              </p>
            </div>

            <nav
              aria-label="Enlaces del pie de página"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--text)]"
            >
              <a href="#plataforma" className="hover:text-[var(--ink)]">
                Plataforma
              </a>
              <a href="#historias" className="hover:text-[var(--ink)]">
                Resultados
              </a>
              <a href="#preguntas" className="hover:text-[var(--ink)]">
                Preguntas
              </a>
              <a href={APP_LOGIN_URL} className="hover:text-[var(--ink)]">
                Iniciar sesión
              </a>
              <a href={APP_REGISTER_URL} className="hover:text-[var(--ink)]">
                Crear mi cuenta
              </a>
              {whatsappReady ? (
                <a
                  href={CONTACT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--ink)] font-medium hover:text-[var(--brand-gold-dark)]"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--brand-gold-dark)]" />
                  <span>WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenWhatsappModal}
                  className="inline-flex items-center gap-1.5 text-[var(--ink)] font-medium hover:text-[var(--brand-gold-dark)]"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--brand-gold-dark)]" />
                  <span>Consultar por WhatsApp</span>
                </button>
              )}
            </nav>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[var(--muted)]">
            <p>© 2026–2027 AnatoPlus. Todos los derechos reservados.</p>
            <p>
              Oferta académica vigente: Anatomía · Física, Química y Matemática en preparación.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
