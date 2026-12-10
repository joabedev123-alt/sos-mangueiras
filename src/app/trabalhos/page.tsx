import Image from "next/image";
import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/config/site";
import { generalWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Trabalhos e estrutura",
  description:
    "Galeria da SOS Mangueiras e Conexões com material oficial e estrutura da linha leve e pesada.",
  alternates: { canonical: "/trabalhos" },
};

const gallery = [
  ...siteConfig.structureGallery,
  {
    src: "/media/prensagem-mangueira-operacao.jpg",
    alt: "Técnico realizando a prensagem de uma mangueira hidráulica",
    caption: "Terminais para montagem e prensagem",
  },
  {
    src: "/media/produto-engate.jpg",
    alt: "Engate industrial",
    caption: "Engates e conexões de apoio",
  },
  {
    src: "/media/produtos-mangueiras-succao.jpg",
    alt: "Mangueiras de sucção espiraladas coloridas",
    caption: "Mangueiras de sucção em várias cores e bitolas",
  },
  {
    src: "/media/produtos-parafusos-porcas.jpg",
    alt: "Parafusos Allen e porcas em aço e ferro",
    caption: "Diversos modelos de parafuso e porca — aço e ferro",
  },
  {
    src: "/media/produtos-parafusos-porcas-2.jpg",
    alt: "Parafusos Allen pretos e porcas metálicas",
    caption: "Parafusos Allen e porcas para montagem",
  },
  {
    src: "/media/produtos-baterias.jpg",
    alt: "Diversas variedades de baterias",
    caption: "Diversas variedades de bateria",
  },
];

export default function TrabalhosPage() {
  return (
    <>
      <PageHero
        title="Trabalhos e estrutura"
        description="Galeria com o material disponível hoje. Quando houver fotos documentadas de serviços, elas entram com legendas verificadas."
        crumbs={[
          { label: "Início", href: "/" },
          { label: "Trabalhos" },
        ]}
      />

      <section className="section section-light">
        <div className="container">
          <div className="row mb-4">
            <div className="col-lg-8">
              <p className="eyebrow" style={{ color: "#a88600" }}>
                Galeria
              </p>
              <h2 className="section-title">Conheça nossa estrutura</h2>
              <div className="fillet" />
              <p>
                O acervo atual reúne imagens oficiais da marca e componentes da
                linha. Não há ainda um banco suficiente de trabalhos
                fotografados com identificação segura — por isso as legendas
                descrevem a estrutura e o tipo de material, sem inventar casos
                específicos.
              </p>
            </div>
          </div>

          <div className="structure-grid mb-4">
            {gallery.map((item) => (
              <figure className="structure-item" key={item.src}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={800}
                  height={520}
                  loading="lazy"
                />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>

          <div className="unit-card">
            <h2 className="h5">Fotos que enriquecem esta página</h2>
            <ul className="mb-3">
              {siteConfig.missingPhotos.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a
              className="btn btn-sos"
              href={generalWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enviar demanda com fotos
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
