import Link from "next/link";
import { generalWhatsAppUrl } from "@/lib/whatsapp";

export function CtaBand({
  title = "Vamos avaliar a sua demanda?",
  text = "Conte o equipamento, envie fotos e medidas. A SOS responde com orientação e orçamento.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="band-yellow">
      <div className="container py-4 py-lg-5">
        <div className="row align-items-center g-3">
          <div className="col-lg-8">
            <h2
              className="display-title mb-2"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}
            >
              {title}
            </h2>
            <p className="mb-0">{text}</p>
          </div>
          <div className="col-lg-4 d-flex flex-wrap gap-2 justify-content-lg-end">
            <a
              className="btn btn-graphite"
              href={generalWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicitar orçamento
            </a>
            <Link className="btn btn-outline-dark" href="/servicos">
              Ver serviços
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
