import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/config/site";
import { serviceWhatsAppUrl } from "@/lib/whatsapp";

export function ServiceDetail({
  slug,
  title,
  summary,
  bullets,
  requestTips,
  imageSrc,
  imageAlt,
}: {
  slug: string;
  title: string;
  summary: string;
  bullets: string[];
  requestTips: string[];
  imageSrc?: string;
  imageAlt?: string;
}) {
  const related = siteConfig.services.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero
        title={title}
        description={summary}
        crumbs={[
          { label: "Início", href: "/" },
          { label: "Serviços", href: "/servicos" },
          { label: title },
        ]}
      />

      <section className="section section-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-7">
              <h2 className="h3">Como este serviço ajuda</h2>
              <ul>
                {bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h2 className="h3 mt-4">Informações que ajudam no orçamento</h2>
              <p>
                Envie o que tiver. Você poderá anexar fotos na conversa do
                WhatsApp.
              </p>
              <ul>
                {requestTips.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <a
                className="btn btn-sos"
                href={serviceWhatsAppUrl(title)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar orçamento deste serviço
              </a>
            </div>
            <div className="col-lg-5">
              {imageSrc ? (
                <div className="media-frame">
                  <Image
                    src={imageSrc}
                    alt={imageAlt || title}
                    width={900}
                    height={700}
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="unit-card">
                  <p className="eyebrow" style={{ color: "#a88600" }}>
                    Sem foto específica
                  </p>
                  <h3 className="h4">{title}</h3>
                  <p className="mb-0">
                    Use o WhatsApp para enviar imagens da sua demanda enquanto
                    fotos da oficina não estiverem disponíveis.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <h2 className="h3 mb-3">Serviços relacionados</h2>
          <div className="row g-3">
            {related.map((service) => (
              <div className="col-md-6" key={service.slug}>
                <article className="unit-card">
                  <h3 className="h5">{service.title}</h3>
                  <p>{service.summary}</p>
                  <Link
                    href={service.href}
                    className="btn btn-outline-dark btn-sm"
                  >
                    Ver serviço
                  </Link>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
