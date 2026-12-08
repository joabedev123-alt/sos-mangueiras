import { generalWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={generalWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir WhatsApp para solicitar orçamento"
    >
      <i className="bi bi-whatsapp" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
