import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { getPrimaryUnit, siteConfig } from "@/config/site";
import { generalWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Unidades",
  description:
    "Unidades da SOS Mangueiras e Conexões em Valparaíso de Goiás e Luziânia, com rotas e contato identificado.",
  alternates: { canonical: "/unidades" },
};

export default function UnidadesPage() {
  const primary = getPrimaryUnit();

  return (
    <>
      <PageHero
        title="Unidades"
        description="Endereços independentes com rotas no Google Maps. Contatos locais publicados somente quando confirmados."
        crumbs={[
          { label: "Início", href: "/" },
          { label: "Unidades" },
        ]}
      />

      <section className="section section-light">
        <div className="container">
          <div className="row g-4">
            {siteConfig.units.map((unit) => (
              <div className="col-lg-6" key={unit.id} id={unit.id}>
                <article className="unit-card">
                  <p className="eyebrow" style={{ color: "#a88600" }}>
                    {unit.state}
                  </p>
                  <h2 className="h3">{unit.city}</h2>
                  <p className="mb-1">{unit.addressLine}</p>
                  <p className="text-secondary">CEP {unit.cep}</p>

                  {unit.contactConfirmed ? (
                    <ul className="list-unstyled d-grid gap-2 mb-3">
                      <li>
                        <a href={`tel:${unit.phoneTel}`}>
                          <i
                            className="bi bi-telephone me-2"
                            aria-hidden="true"
                          />
                          Telefone: {unit.phoneDisplay} (Valparaíso)
                        </a>
                      </li>
                      <li>
                        <a
                          href={generalWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i
                            className="bi bi-whatsapp me-2"
                            aria-hidden="true"
                          />
                          WhatsApp: {unit.whatsappDisplay}
                        </a>
                      </li>
                    </ul>
                  ) : (
                    <p className="mb-3">
                      Contato local próprio pendente de confirmação. Para
                      atendimento, use o WhatsApp de {primary.shortCity}.
                    </p>
                  )}

                  <p className="mb-3">
                    <strong>Horário:</strong> {unit.hoursNote}
                  </p>

                  <div className="d-flex flex-wrap gap-2">
                    <a
                      className="btn btn-sos"
                      href={unit.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Como chegar
                    </a>
                    <a
                      className="btn btn-outline-dark"
                      href={unit.googlePlaceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ver avaliações no Google
                    </a>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <p className="mt-4 mb-0">
            Também no Instagram{" "}
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {siteConfig.instagram.label}
            </a>
            . <Link href="/contato">Ir para contato</Link>.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
