import { getPrimaryUnit, getUnitById, siteConfig } from "@/config/site";

export function whatsappUrl(message: string, e164?: string | null) {
  const phone = e164 || getPrimaryUnit().whatsappE164;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/** Contato principal do site (Valparaíso) — botão flutuante e CTAs gerais. */
export function generalWhatsAppUrl() {
  return whatsappUrl(siteConfig.whatsappMessages.general);
}

/** WhatsApp de uma unidade específica (ex.: Jardim Ingá). */
export function unitWhatsAppUrl(unitId: string, message?: string) {
  const unit = getUnitById(unitId) ?? getPrimaryUnit();
  const text =
    message ??
    `Olá! Encontrei a SOS pelo site e gostaria de falar com a loja de ${unit.shortCity}.`;
  return whatsappUrl(text, unit.whatsappE164);
}

export function serviceWhatsAppUrl(servico: string) {
  return whatsappUrl(siteConfig.whatsappMessages.service(servico));
}

export function productWhatsAppUrl(produto: string, codigo: string) {
  return whatsappUrl(siteConfig.whatsappMessages.product(produto, codigo));
}

export function contactFormWhatsAppUrl(input: {
  nome: string;
  assunto: string;
  descricao: string;
}) {
  const message = [
    "Olá! Encontrei a SOS pelo site e gostaria de solicitar um orçamento.",
    `Nome: ${input.nome.trim()}`,
    `Assunto/serviço: ${input.assunto.trim()}`,
    `Detalhes: ${input.descricao.trim()}`,
  ].join("\n");
  return whatsappUrl(message);
}
