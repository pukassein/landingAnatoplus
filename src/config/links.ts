export const APP_LOGIN_URL =
  import.meta.env.VITE_APP_LOGIN_URL || "https://anatoplus.vercel.app/";

export const APP_REGISTER_URL =
  import.meta.env.VITE_APP_REGISTER_URL || "https://anatoplus.vercel.app/";

export const CONTACT_WHATSAPP_URL =
  import.meta.env.VITE_CONTACT_WHATSAPP_URL || "https://wa.me/595973186996";

export function isWhatsappConfigured(): boolean {
  return (
    Boolean(CONTACT_WHATSAPP_URL) &&
    !CONTACT_WHATSAPP_URL.includes("[") &&
    /^https?:\/\//i.test(CONTACT_WHATSAPP_URL)
  );
}
