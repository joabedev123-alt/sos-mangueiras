import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { generalWhatsAppUrl, unitWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero fotográfico full-bleed */}
      <section className="hero-full" aria-label="Apresentação">
        <div className="hero-full-media" aria-hidden="true">
          <Image
            src="/media/vitrine-produtos.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
        </div>
        <div className="hero-full-overlay" aria-hidden="true" />
        <div className="container">
          <div className="hero-full-content mx-auto">
            <p className="eyebrow">Linha leve e pesada</p>
            <h1
              className="display-title mb-3"
              style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}
            >
              Mangueiras hidráulicas, conexões e serviços de oficina
            </h1>
            <div className="fillet" />
            <p className="lead-text">
              Prensagem de mangueiras, serviços de torno e solda e fabricação de
              conexões. Fale com a SOS e explique o que você precisa.
            </p>
            <div className="d-flex flex-wrap gap-2 justify-content-center">
              <a
                className="btn btn-sos btn-lg"
                href={generalWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Solicitar orçamento
              </a>
              <Link className="btn btn-dark-soft btn-lg" href="/servicos">
                Conhecer os serviços
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Faixa de serviços / atalhos */}
      <section className="service-shortcuts section-tight">
        <div className="container">
          <div className="row g-3 g-lg-4">
            {siteConfig.services.map((service) => (
              <div className="col-md-4" key={service.slug}>
                <Link className="service-shortcut" href={service.href}>
                  <i className={`bi ${service.icon}`} aria-hidden="true" />
                  <span>
                    <strong>{service.shortTitle}</strong>
                    <span>Ver detalhes do serviço</span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Apresentação da empresa */}
      <section className="section section-light">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <p className="eyebrow" style={{ color: "#a88600" }}>
                Empresa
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
                Atendemos oficinas, frotas e operadores que precisam de resposta
                técnica — sem carrinho online, com orçamento pelo WhatsApp.
              </p>
              <Link className="btn btn-sos" href="/sobre">
                Sobre a empresa
              </Link>
            </div>
            <div className="col-lg-6">
              <div className="media-frame">
                <Image
                  src="/media/hero-oficina.jpg"
                  alt="Material e identidade visual da SOS Mangueiras e Conexões"
                  width={993}
                  height={772}
                  loading="lazy"
                />
              </div>
              <p className="missing-note mt-2 mb-0">
                Foto preferencial ausente: fachada da unidade. Usando material
                oficial da marca enquanto fotos da oficina não forem
                disponibilizadas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Faixa amarela de orçamento */}
      <section className="band-yellow">
        <div className="container py-4 py-lg-5">
          <div className="row align-items-center g-3">
            <div className="col-lg-8">
              <h2
                className="display-title mb-2"
                style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}
              >
                Precisa substituir uma mangueira ou fabricar uma conexão?
              </h2>
              <p className="mb-0">
                Envie uma foto, medida ou referência da peça pelo WhatsApp.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <a
                className="btn btn-graphite"
                href={generalWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar com a SOS
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Serviços em destaque com cards flutuantes */}
      <section>
        <div className="section-dark services-featured-head">
          <div className="container text-center">
            <p className="eyebrow">Serviços</p>
            <h2 className="section-title mb-0">
              Como podemos ajudar sua oficina?
            </h2>
          </div>
        </div>
        <div className="section-light services-featured-cards pt-0">
          <div className="container">
            <div className="row g-4">
              {siteConfig.services.map((service) => (
                <div className="col-md-4" key={service.slug}>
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
                      <h3 className="h4">{service.cardTitle}</h3>
                      <p>{service.summary}</p>
                      <Link href={service.href}>
                        Ver serviço
                        <i
                          className="bi bi-arrow-right ms-2"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. A oficina por dentro / como solicitar */}
      <section className="section section-white">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <div className="media-frame media-frame--natural">
                <Image
                  src="/media/atendimento-headset.jpg"
                  alt="Atendente da SOS com headset em mesa de atendimento, com computador e fone"
                  width={1400}
                  height={1050}
                  loading="eager"
                  priority
                  sizes="(max-width: 991px) 100vw, 50vw"
                  style={{
                    width: "100%",
                    height: "auto",
                    aspectRatio: "4 / 3",
                    objectFit: "cover",
                    objectPosition: "left center",
                  }}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <p className="eyebrow" style={{ color: "#a88600" }}>
                Atendimento
              </p>
              <h2 className="section-title">Como solicitar um orçamento</h2>
              <div className="fillet" />
              <ol className="process-steps">
                <li>
                  <span className="step-num" aria-hidden="true">
                    1
                  </span>
                  <div>
                    <strong>Escolha o serviço ou explique o problema.</strong>
                    <p className="mb-0">
                      Diga se precisa de prensagem, torno e solda, fabricação de
                      conexão ou reposição de peça.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="step-num" aria-hidden="true">
                    2
                  </span>
                  <div>
                    <strong>
                      Envie a foto, o código ou as medidas que tiver.
                    </strong>
                    <p className="mb-0">
                      Quanto mais contexto, mais rápida e precisa é a avaliação
                      da equipe.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="step-num" aria-hidden="true">
                    3
                  </span>
                  <div>
                    <strong>
                      Aguarde a equipe avaliar e orientar os próximos passos.
                    </strong>
                    <p className="mb-0">
                      Você continua a conversa no WhatsApp e pode anexar mais
                      fotos se precisar.
                    </p>
                  </div>
                </li>
              </ol>
              <a
                className="btn btn-sos mt-4"
                href={generalWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Começar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Estrutura / trabalhos */}
      <section className="section section-light">
        <div className="container">
          <div className="row mb-4 align-items-end">
            <div className="col-lg-8">
              <p className="eyebrow" style={{ color: "#a88600" }}>
                Estrutura
              </p>
              <h2 className="section-title">Conheça nossa estrutura</h2>
              <div className="fillet" />
              <p className="mb-0">
                Com o acervo atual, destacamos o material oficial da marca e
                componentes da linha. Fotos de fachada, prensa, torno e trabalhos
                documentados podem enriquecer esta seção assim que forem
                enviadas.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <Link className="btn btn-outline-dark" href="/trabalhos">
                Ver galeria
              </Link>
            </div>
          </div>
          <div className="structure-grid">
            {siteConfig.structureGallery.map((item) => (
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
          <p className="mt-4 mb-0">
            <a
              href={siteConfig.units[0].googlePlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver avaliações no Google
            </a>
          </p>
        </div>
      </section>

      {/* 8. Mangueiras de sucção */}
      <section className="section section-white">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6 order-lg-2">
              <div className="media-frame">
                <Image
                  src={siteConfig.suctionHoses.image.src}
                  alt={siteConfig.suctionHoses.image.alt}
                  width={1152}
                  height={864}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="col-lg-6 order-lg-1">
              <p className="eyebrow" style={{ color: "#a88600" }}>
                Linha de mangueiras
              </p>
              <h2 className="section-title">{siteConfig.suctionHoses.title}</h2>
              <div className="fillet" />
              <p>{siteConfig.suctionHoses.text}</p>
              <Link className="btn btn-sos" href={siteConfig.suctionHoses.href}>
                Ver no catálogo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Baterias */}
      <section className="section section-light">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <div className="media-frame">
                <Image
                  src={siteConfig.batteries.image.src}
                  alt={siteConfig.batteries.image.alt}
                  width={1152}
                  height={864}
                  loading="lazy"
                />
              </div>
            </div>
            <div className="col-lg-6">
              <p className="eyebrow" style={{ color: "#a88600" }}>
                Energia
              </p>
              <h2 className="section-title">{siteConfig.batteries.title}</h2>
              <div className="fillet" />
              <p>{siteConfig.batteries.text}</p>
              <Link className="btn btn-sos" href={siteConfig.batteries.href}>
                Ver no catálogo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Fixadores / parafusos e porcas */}
      <section className="section section-white">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-5">
              <p className="eyebrow" style={{ color: "#a88600" }}>
                Fixadores
              </p>
              <h2 className="section-title">{siteConfig.fasteners.title}</h2>
              <div className="fillet" />
              <p>{siteConfig.fasteners.text}</p>
              <Link className="btn btn-sos" href={siteConfig.fasteners.href}>
                Ver no catálogo
              </Link>
            </div>
            <div className="col-lg-7">
              <div className="row g-3">
                {siteConfig.fasteners.images.map((image) => (
                  <div className="col-sm-6" key={image.src}>
                    <div className="media-frame">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={800}
                        height={600}
                        loading="lazy"
                        style={{ width: "100%", height: 240, objectFit: "cover" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Consulta ao catálogo — secundária */}
      <section className="section-tight section-light">
        <div className="container">
          <div className="catalog-cta d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
            <p className="mb-0">
              Já tem o código ou a medida da peça? Consulte o catálogo.
            </p>
            <Link className="btn btn-outline-dark" href="/catalogo">
              Abrir catálogo
            </Link>
          </div>
        </div>
      </section>

      {/* 12. Unidades — atenção Valparaíso e Jardim Ingá */}
      <section className="section section-white" id="lojas">
        <div className="container">
          <div className="row mb-4">
            <div className="col-lg-8">
              <p className="eyebrow" style={{ color: "#a88600" }}>
                Nossas lojas
              </p>
              <h2 className="section-title">Valparaíso e Jardim Ingá</h2>
              <div className="fillet" />
              <p className="mb-0 text-secondary">
                Duas unidades com atendimento próprio. Escolha a loja mais
                próxima e fale direto pelo botão de contato.
              </p>
            </div>
          </div>
          <div className="row g-4 mb-4">
            {siteConfig.units.map((unit) => (
              <div className="col-md-6" key={unit.id}>
                <article className="unit-spotlight" id={`loja-${unit.id}`}>
                  <div className="unit-spotlight-media">
                    <Image
                      src={unit.image}
                      alt={unit.imageAlt}
                      width={1024}
                      height={672}
                      loading="lazy"
                      sizes="(max-width: 767px) 100vw, 50vw"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                    {unit.isPrimary ? (
                      <span className="unit-badge">Contato principal</span>
                    ) : null}
                  </div>
                  <div className="unit-spotlight-body">
                    <p className="eyebrow mb-1" style={{ color: "#a88600" }}>
                      {unit.label}
                    </p>
                    <h3 className="h4">{unit.city}</h3>
                    <p className="mb-1">{unit.addressLine}</p>
                    <p className="small text-secondary mb-2">CEP {unit.cep}</p>
                    {unit.whatsappDisplay ? (
                      <p className="mb-3">
                        <i
                          className="bi bi-whatsapp me-1"
                          aria-hidden="true"
                        />
                        {unit.whatsappDisplay}
                      </p>
                    ) : null}
                    <div className="d-flex flex-wrap gap-2">
                      <a
                        className="btn btn-sos"
                        href={unitWhatsAppUrl(unit.id)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i
                          className="bi bi-whatsapp me-2"
                          aria-hidden="true"
                        />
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
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
          <p className="text-center small text-secondary mb-0">
            O botão flutuante de WhatsApp abre o contato de Valparaíso.{" "}
            <Link href="/unidades">Ver todas as informações das unidades</Link>
          </p>
        </div>
      </section>
    </>
  );
}
