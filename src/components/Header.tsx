import { Menu, X } from "lucide-react";
import { useState } from "react";
import { APP_LOGIN_URL, APP_REGISTER_URL } from "../config/links";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { label: "Plataforma", href: "#plataforma" },
  { label: "Resultados", href: "#historias" },
  { label: "Preguntas", href: "#preguntas" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--surface)]/95 backdrop-blur-sm border-b border-[var(--border)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark (single clean element) */}
        <a
          href="#inicio"
          aria-label="AnatoPlus — Inicio"
          className="flex items-center whitespace-nowrap shrink-0 rounded-md py-1"
        >
          <BrandLogo className="h-9" />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--text)]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[var(--ink)] transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
          <a
            href={APP_LOGIN_URL}
            className="whitespace-nowrap shrink-0 py-1 text-[var(--ink)] hover:text-[var(--brand-gold-dark)] transition-colors duration-150"
          >
            Iniciar sesión
          </a>
        </nav>

        {/* Zone 3: Single primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={APP_REGISTER_URL}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[var(--brand-gold)] px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-[var(--brand-gold-hover)] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Crear mi cuenta
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex md:hidden items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--background)] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 space-y-2"
        >
          <nav aria-label="Navegación móvil" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-medium text-[var(--text)] hover:bg-[var(--background)] hover:text-[var(--ink)]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={APP_LOGIN_URL}
              onClick={() => setMobileOpen(false)}
              className="flex items-center min-h-[44px] px-3 rounded-lg text-sm font-semibold text-[var(--ink)] hover:bg-[var(--background)]"
            >
              Iniciar sesión
            </a>
          </nav>
          <div className="pt-2 border-t border-[var(--border)]">
            <a
              href={APP_REGISTER_URL}
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center min-h-[44px] w-full rounded-lg bg-[var(--brand-gold)] px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-[var(--brand-gold-hover)] transition-colors"
            >
              Crear mi cuenta
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
