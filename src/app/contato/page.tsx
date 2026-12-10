import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { getPrimaryUnit, siteConfig } from "@/config/site";
import { unitWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a SOS Mangueiras e Conexões por WhatsApp, telefone ou Instagram e monte sua mensagem de orçamento.",
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  const primary = getPrimaryUnit();

  return (
    <>
      <PageHero
        title="Contato"
        description="Monte a mensagem de orçamento e continue no WhatsApp. Não gravamos os dados deste formulário."
        crumbs={[
          { label: "Início", href: "/" },
          { label: "Contato" },
        ]}
      />

      <section className="section section-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-5">
              <h2 className="h4">Fale com a loja</h2>
              <div className="d-grid gap-3 mb-4">
                {siteConfig.units.map((unit) => (
                  <div key={unit.id} className="unit-card p-3">
                    <p className="eyebrow mb-1" style={{ color: "#a88600" }}>
                      {unit.label}
                      {unit.isPrimary ? " · principal" : ""}
                    </p>
                    <p className="mb-2 fw-semibold">{unit.city}</p>
                    <div className="d-flex flex-wrap gap-2">
                      <a
                        className={
                          unit.isPrimary ? "btn btn-sos btn-sm" : "btn btn-outline-dark btn-sm"
                        }
                        href={unitWhatsAppUrl(unit.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bi bi-whatsapp me-1" aria-hidden="true" />
                        {unit.contactCta}
                      </a>
                      {unit.phoneTel ? (
                        <a
                          className="btn btn-outline-dark btn-sm"
                          href={`tel:${unit.phoneTel}`}
                        >
                          {unit.phoneDisplay}
                        </a>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>

              <ul className="list-unstyled d-grid gap-2 mb-4">
                <li>
                  <a
                    href={siteConfig.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="bi bi-instagram me-2" aria-hidden="true" />
                    {siteConfig.instagram.label}
                  </a>
                </li>
              </ul>

              <h2 className="h5">Endereços</h2>
              <p>
                Veja fachadas, rotas e avaliações em{" "}
                <Link href="/unidades">Unidades</Link>. O botão flutuante e o
                formulário abaixo abrem o WhatsApp de {primary.shortCity}.
              </p>
              <p className="muted-note mb-0">
                Horário: consulte pelo WhatsApp de cada loja.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="unit-card">
                <h2 className="h4 mb-3">Montar mensagem de orçamento</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
