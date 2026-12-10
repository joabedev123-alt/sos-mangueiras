import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { getPrimaryUnit, siteConfig } from "@/config/site";
import { unitWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Unidades",
  description:
    "Unidades da SOS Mangueiras e Conexões em Valparaíso de Goiás e Jardim Ingá, com rotas e contato de cada loja.",
  alternates: { canonical: "/unidades" },
};

export default function UnidadesPage() {
  const primary = getPrimaryUnit();

  return (
    <>
      <PageHero
        title="Unidades"
        description="Duas lojas com atendimento próprio. Escolha a unidade e fale direto pelo WhatsApp ou abra a rota no Maps."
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
                <article className="unit-spotlight">
                  <div className="unit-spotlight-media">
                    <Image
                      src={unit.image}
                      alt={unit.imageAlt}
                      width={1024}
                      height={672}
                      sizes="(max-width: 991px) 100vw, 50vw"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    {unit.isPrimary ? (
                      <span className="unit-badge">Contato principal</span>
                    ) : null}
                  </div>
                  <div className="unit-spotlight-body">
                    <p className="eyebrow" style={{ color: "#a88600" }}>
                      {unit.label}
                    </p>
                    <h2 className="h3">{unit.city}</h2>
                    <p className="mb-1">{unit.addressLine}</p>
                    <p className="text-secondary mb-3">CEP {unit.cep}</p>

                    <ul className="list-unstyled d-grid gap-2 mb-3">
                      {unit.phoneDisplay && unit.phoneTel ? (
                        <li>
                          <a href={`tel:${unit.phoneTel}`}>
                            <i
                              className="bi bi-telephone me-2"
                              aria-hidden="true"
                            />
                            {unit.phoneDisplay}
                          </a>
                        </li>
                      ) : null}
                      {unit.whatsappDisplay ? (
                        <li>
                          <i
                            className="bi bi-whatsapp me-2"
                            aria-hidden="true"
                          />
                          WhatsApp: {unit.whatsappDisplay}
                          {unit.isPrimary ? " (principal do site)" : null}
                        </li>
                      ) : null}
                    </ul>

                    <p className="mb-3">
                      <strong>Horário:</strong> {unit.hoursNote}
                    </p>

                    <div className="d-flex flex-wrap gap-2">
                      <a
                        className="btn btn-sos"
                        href={unitWhatsAppUrl(unit.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bi bi-whatsapp me-2" aria-hidden="true" />
                        {unit.contactCta}
                      </a>
                      <a
                        className="btn btn-outline-dark"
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
                        Avaliações no Google
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>

          <p className="mt-4 mb-0 muted-note">
            O botão flutuante de WhatsApp do site abre o contato de{" "}
            {primary.shortCity}. Também no Instagram{" "}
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
