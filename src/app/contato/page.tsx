import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { getPrimaryUnit, siteConfig } from "@/config/site";
import { generalWhatsAppUrl } from "@/lib/whatsapp";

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
              <h2 className="h4">Canais confirmados</h2>
              <ul className="list-unstyled d-grid gap-3 mb-4">
                <li>
                  <a
                    className="btn btn-sos"
                    href={generalWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="bi bi-whatsapp me-2" aria-hidden="true" />
                    WhatsApp {primary.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a href={`tel:${primary.phoneTel}`}>
                    <i className="bi bi-telephone me-2" aria-hidden="true" />
                    {primary.phoneDisplay} (Valparaíso)
                  </a>
                </li>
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

              <h2 className="h5">Unidades</h2>
              <p>
                Veja endereços e rotas em{" "}
                <Link href="/unidades">Unidades</Link>. O contato local de
                Luziânia permanece omitido até confirmação.
              </p>
              <p className="muted-note mb-0">
                Horário: consulte pelo WhatsApp. Avaliações: use o link da ficha
                no Google em cada unidade.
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
