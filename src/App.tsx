/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BarChart3, CheckCircle2, Clock, MessageCircle, Trophy } from "lucide-react";
import { useState } from "react";
import { FaqAndFooter } from "./components/FaqAndFooter";
import { Header } from "./components/Header";
import { CpiResultsSection } from "./components/CpiResultsSection";
import { PlatformShowcase } from "./components/PlatformShowcase";
import { PricingPlansSection } from "./components/PricingPlansSection";
import { WhatsappModal } from "./components/WhatsappModal";
import { APP_REGISTER_URL, CONTACT_WHATSAPP_URL } from "./config/links";

export default function App() {
  const [whatsappModalOpen, setWhatsappModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Ir al contenido principal
      </a>

      <Header />

      <main id="contenido-principal" className="flex-1">
        {/* Hero Section */}
        <section id="inicio" className="relative overflow-hidden bg-[#FCF8EE] py-10 sm:py-12 lg:py-16">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img
              src="/anatomy/heart.svg"
              alt=""
              className="absolute -left-5 top-5 h-20 w-20 -rotate-12 opacity-10 sm:left-3 sm:top-7 sm:h-24 sm:w-24"
            />
            <img
              src="/anatomy/brain.svg"
              alt=""
              className="absolute -bottom-4 left-3 h-24 w-24 rotate-6 opacity-10 sm:bottom-4 sm:left-[42%] sm:h-28 sm:w-28"
            />
            <img
              src="/anatomy/bone.svg"
              alt=""
              className="absolute left-[46%] top-6 hidden h-20 w-20 rotate-[22deg] opacity-[0.12] sm:block"
            />
            <img
              src="/anatomy/skull.svg"
              alt=""
              className="absolute -right-4 bottom-3 hidden h-28 w-28 -rotate-6 opacity-10 md:block lg:right-3"
            />
            <img
              src="/anatomy/spine.svg"
              alt=""
              className="absolute -right-8 top-[18%] hidden h-36 w-36 rotate-6 opacity-[0.08] sm:block lg:-right-3 lg:h-40 lg:w-40"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--brand-gold)] bg-[var(--brand-gold-soft)] px-3 py-1.5 text-xs font-bold text-[var(--brand-gold-dark)]">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  Resultado comprobado en 2026
                </div>

                <h1 className="mt-5 max-w-xl text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-[var(--ink)] sm:text-5xl lg:text-[3.5rem]">
                  Tu ingreso a Medicina <span className="text-[var(--brand-gold-dark)]">empieza acá.</span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text)] sm:text-lg">
                  Preparáte con preguntas de examen, simulacros y materiales de estudio. Practicá,
                  medí tu progreso y llegá con confianza al día del examen.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={APP_REGISTER_URL}
                    className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[var(--brand-gold)] px-6 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-[var(--brand-gold-hover)]"
                  >
                    Empezá a prepararte
                  </a>
                  <a
                    href="#plataforma"
                    className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 bg-[var(--surface)] px-6 py-3 text-sm font-bold text-[var(--ink)] transition-colors hover:border-slate-400 hover:bg-slate-50"
                  >
                    Conocé la plataforma
                  </a>
                </div>

                <div className="mt-7 flex items-center gap-3 border-l-4 border-[var(--brand-gold)] pl-4">
                  <p className="text-sm leading-snug text-[var(--text)]">
                    AnatoPlus acompañó al estudiante con el <strong className="font-bold text-[var(--ink)]">puesto #1 entre los admitidos en 2026</strong>.
                  </p>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-xl pb-10 lg:col-span-6 lg:pb-8" aria-label="Vista previa de la plataforma AnatoPlus">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_-24px_rgba(15,23,42,0.35)]">
                  <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--brand-gold)] text-xs font-black text-slate-950">A+</div>
                      <span className="text-xs font-bold text-[var(--ink)]">AnatoPlus</span>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">Plan activo</span>
                  </div>

                  <div className="grid min-h-[290px] grid-cols-[92px_1fr] sm:min-h-[330px] sm:grid-cols-[120px_1fr]">
                    <div className="border-r border-slate-200 bg-slate-50 p-3">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Menú</p>
                      <div className="mt-3 rounded-md bg-slate-900 px-2 py-2 text-[9px] font-semibold text-white">Mi progreso</div>
                      <div className="mt-1 px-2 py-2 text-[9px] font-semibold text-slate-500">Preguntas</div>
                      <div className="px-2 py-2 text-[9px] font-semibold text-slate-500">Simulacros</div>
                      <div className="px-2 py-2 text-[9px] font-semibold text-slate-500">Materiales</div>
                    </div>

                    <div className="min-w-0 p-4 sm:p-5">
                      <p className="text-[10px] font-semibold text-[var(--brand-gold-dark)]">TU RENDIMIENTO</p>
                      <h2 className="mt-1 text-base font-bold text-[var(--ink)] sm:text-lg">Seguí avanzando</h2>
                      <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
                        <div className="rounded-lg border border-slate-200 p-3">
                          <BarChart3 className="h-4 w-4 text-[var(--brand-gold-dark)]" />
                          <p className="mt-2 text-xl font-bold text-[var(--ink)]">82%</p>
                          <p className="text-[9px] text-slate-500">Precisión general</p>
                        </div>
                        <div className="rounded-lg border border-slate-200 p-3">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          <p className="mt-2 text-xl font-bold text-[var(--ink)]">1.248</p>
                          <p className="text-[9px] text-slate-500">Preguntas resueltas</p>
                        </div>
                      </div>
                      <div className="mt-3 rounded-lg border border-slate-200 p-3">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-bold text-[var(--ink)]">Progreso por módulo</span>
                          <span className="font-semibold text-slate-500">68%</span>
                        </div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full w-[68%] rounded-full bg-[var(--brand-gold)]" />
                        </div>
                        <div className="mt-3 flex items-end gap-1.5" aria-hidden="true">
                          {[45, 62, 54, 78, 67, 88, 82].map((height, index) => (
                            <div key={index} className="flex-1 rounded-sm bg-[var(--brand-gold-soft)]" style={{ height: `${height / 2}px` }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-1 right-2 w-[42%] min-w-[150px] max-w-[190px] overflow-hidden rounded-[1.4rem] border-[5px] border-slate-900 bg-white shadow-2xl sm:right-5">
                  <div className="flex items-center justify-between bg-slate-900 px-3 py-2 text-white">
                    <span className="text-[8px] font-bold">Simulacro</span>
                    <span className="flex items-center gap-1 text-[8px] font-semibold"><Clock className="h-2.5 w-2.5" /> 24:18</span>
                  </div>
                  <div className="p-3">
                    <p className="text-[8px] font-bold text-[var(--brand-gold-dark)]">PREGUNTA 18 DE 40</p>
                    <p className="mt-2 text-[9px] font-bold leading-snug text-[var(--ink)]">¿Qué estructura atraviesa el foramen oval?</p>
                    <div className="mt-3 space-y-1.5">
                      <div className="rounded border border-slate-200 px-2 py-1.5 text-[8px] text-slate-500">Nervio óptico</div>
                      <div className="rounded border border-[var(--brand-gold-dark)] bg-[var(--brand-gold-soft)] px-2 py-1.5 text-[8px] font-semibold text-[var(--ink)]">Nervio mandibular</div>
                      <div className="rounded border border-slate-200 px-2 py-1.5 text-[8px] text-slate-500">Arteria meníngea</div>
                    </div>
                    <div className="mt-3 rounded bg-[var(--brand-gold)] py-2 text-center text-[8px] font-bold text-slate-950">Confirmar respuesta</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <PlatformShowcase />

        <PricingPlansSection />

        <CpiResultsSection />

        <FaqAndFooter
          onOpenWhatsappModal={() => setWhatsappModalOpen(true)}
        />
      </main>

      <WhatsappModal
        isOpen={whatsappModalOpen}
        onClose={() => setWhatsappModalOpen(false)}
      />

      <a
        href={CONTACT_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Consultar por WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex min-h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-bold text-slate-950 shadow-[0_12px_30px_-8px_rgba(15,23,42,0.55)] ring-1 ring-black/10 transition-[transform,background-color,box-shadow] hover:-translate-y-0.5 hover:bg-[#20C45A] hover:shadow-[0_16px_34px_-8px_rgba(15,23,42,0.6)] sm:bottom-6 sm:right-6 sm:px-5"
      >
        <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
