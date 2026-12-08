import Link from "next/link";
import { generalWhatsAppUrl } from "@/lib/whatsapp";

export default function NotFound() {
  return (
    <section className="section section-light">
      <div className="container py-5">
        <p className="eyebrow" style={{ color: "#8a6d00" }}>
          Erro 404
        </p>
        <h1 className="display-title mb-3">Página não encontrada</h1>
        <div className="fillet" />
        <p className="col-lg-7">
          O endereço pode ter mudado ou o item do catálogo não existe. Volte ao
          início ou fale com a SOS no WhatsApp.
        </p>
        <div className="d-flex flex-wrap gap-2">
          <Link className="btn btn-sos" href="/">
            Ir para o início
          </Link>
          <Link className="btn btn-outline-dark" href="/catalogo">
            Abrir catálogo
          </Link>
          <a
            className="btn btn-outline-dark"
            href={generalWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
