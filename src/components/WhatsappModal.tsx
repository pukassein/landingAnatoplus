import { ExternalLink, MessageCircle, X } from "lucide-react";
import { APP_REGISTER_URL, CONTACT_WHATSAPP_URL } from "../config/links";

interface WhatsappModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WhatsappModal({ isOpen, onClose }: WhatsappModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <MessageCircle className="h-5 w-5 text-[var(--brand-gold-dark)] shrink-0" />
            <h3
              id="whatsapp-modal-title"
              className="text-lg font-bold text-[var(--ink)]"
            >
              Consulta de planes disponibles
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm text-[var(--text)] leading-relaxed">
          Los planes y valores vigentes en guaraníes se visualizan directamente dentro de la
          aplicación al ingresar a tu cuenta, o mediante el canal oficial de WhatsApp una vez
          configurada la variable de enlace (<code className="font-mono-tabular text-xs">{CONTACT_WHATSAPP_URL}</code>).
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium text-[var(--text)] hover:text-[var(--ink)]"
          >
            Cerrar
          </button>
          <a
            href={APP_REGISTER_URL}
            className="min-h-[40px] inline-flex items-center gap-2 rounded-lg bg-[var(--brand-gold)] px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-[var(--brand-gold-hover)] transition-colors"
          >
            <span>Crear mi cuenta</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
