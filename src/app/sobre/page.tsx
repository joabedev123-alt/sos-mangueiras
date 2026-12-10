import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/config/site";
import { generalWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a SOS Mangueiras e Conexões: linha leve e pesada, oficina, prensagem, torno e solda e fabricação de conexões.",
  alternates: { canonical: "/sobre" },
};

export default function SobrePage() {
  return (
    <>
      <PageHero
        title="Sobre a SOS"
        description="Empresa de mangueiras, conexões e serviços de oficina para quem precisa de resposta técnica e rápida."
        crumbs={[
          { label: "Início", href: "/" },
          { label: "Sobre" },
        ]}
      />

      <section className="section section-light">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <p className="eyebrow" style={{ color: "#a88600" }}>
                Linha leve e pesada
              </p>
              <h2 className="section-title">
                Conheça a SOS Mangueiras e Conexões
              </h2>
              <div className="fillet" />
              <p>
                A SOS atende demandas de linha leve e pesada com fornecimento de
                mangueiras e conexões, prensagem hidráulica, torno, solda e
                fabricação de conexões. Você pode apresentar a peça ou enviar
                uma foto para explicar sua necessidade à equipe.
              </p>
              <p>
                O trabalho combina bancada e orientação técnica: entender o
                equipamento, a aplicação e a urgência antes de indicar o caminho
                certo — reposição, montagem ou serviço de oficina.
              </p>
              <p className="mb-0">
                Unidades em Valparaíso de Goiás e Jardim Ingá. O contato
                principal do site (botão flutuante) é o WhatsApp de Valparaíso;
                cada loja também tem seu próprio botão de contato.
              </p>
            </div>
            <div className="col-lg-6">
              <div className="media-frame">
                <Image
                  src="/media/vitrine-produtos.jpg"
                  alt="Vitrine de mangueiras e conexões da SOS"
                  width={913}
                  height={506}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="row g-3">
            {siteConfig.services.map((service) => (
              <div className="col-md-4" key={service.slug}>
                <article className="unit-card h-100">
                  <i
                    className={`bi ${service.icon} fs-3`}
                    style={{ color: "#a88600" }}
                    aria-hidden="true"
                  />
                  <h2 className="h5 mt-2">{service.title}</h2>
                  <p>{service.summary}</p>
                  <Link href={service.href} className="btn btn-sos btn-sm">
                    Ver serviço
                  </Link>
                </article>
              </div>
            ))}
          </div>
          <div className="d-flex flex-wrap gap-2 mt-4">
            <Link className="btn btn-outline-dark" href="/trabalhos">
              Ver estrutura
            </Link>
            <a
              className="btn btn-sos"
              href={generalWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicitar orçamento
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
