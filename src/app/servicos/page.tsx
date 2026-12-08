import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/config/site";
import { serviceWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Prensagem de mangueiras hidráulicas, torno e solda e fabricação de conexões na SOS Mangueiras e Conexões.",
  alternates: { canonical: "/servicos" },
};

export default function ServicosPage() {
  return (
    <>
      <PageHero
        title="Serviços"
        description="Três frentes de oficina para montagem, recuperação e adaptação sob consulta."
        crumbs={[
          { label: "Início", href: "/" },
          { label: "Serviços" },
        ]}
      />

      <section className="section section-light">
        <div className="container">
          <div className="row g-4">
            {siteConfig.services.map((service) => (
              <div className="col-lg-4" key={service.slug}>
                <article className="service-card">
                  <div className="service-card-media">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={640}
                      height={420}
                      loading="lazy"
                    />
                    <span className="service-card-icon" aria-hidden="true">
                      <i className={`bi ${service.icon}`} />
                    </span>
                  </div>
                  <div className="service-card-body">
                    <h2 className="h4">{service.title}</h2>
                    <p>{service.summary}</p>
                    <div className="d-flex flex-wrap gap-2">
                      <Link href={service.href}>Ver serviço</Link>
                      <a
                        href={serviceWhatsAppUrl(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Orçar
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Quer avaliar um serviço?"
        text="Informe a demanda e envie fotos pelo WhatsApp para orçamento."
      />
    </>
  );
}
