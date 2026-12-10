import { getPrimaryUnit } from "@/config/site";
import { generalWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  const primary = getPrimaryUnit();

  return (
    <a
      className="wa-float"
      href={generalWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp ${primary.shortCity} — solicitar orçamento`}
    >
      <i className="bi bi-whatsapp" aria-hidden="true" />
      <span>WhatsApp {primary.shortCity}</span>
    </a>
  );
}
