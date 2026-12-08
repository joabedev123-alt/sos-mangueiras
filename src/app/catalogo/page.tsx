import type { Metadata } from "next";
import Link from "next/link";
import { CatalogSearch } from "@/components/CatalogSearch";
import { PageHero } from "@/components/PageHero";
import { catalog, getCategories } from "@/lib/catalog";
import { generalWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Consulte códigos e famílias do catálogo SOS e peça orçamento pelo WhatsApp.",
  alternates: { canonical: "/catalogo" },
};

export default function CatalogoPage() {
  const categories = getCategories();

  return (
    <>
      <PageHero
        title="Catálogo"
        description={`Consulta por código e família · ${catalog.meta.variantCount} itens em ${catalog.meta.familyCount} famílias. Não representa estoque em tempo real.`}
        crumbs={[
          { label: "Início", href: "/" },
          { label: "Catálogo" },
        ]}
      />

      <section className="section section-light">
        <div className="container">
          <p className="col-lg-9 mb-4">
            Use esta área para localizar nome, medida e código antes de falar
            com a equipe. A ação principal continua sendo o orçamento pelo
            WhatsApp.
          </p>

          <div className="d-flex flex-wrap gap-2 mb-4">
            <a
              className="btn btn-sos"
              href={generalWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Solicitar orçamento
            </a>
            <a
              className="btn btn-outline-dark"
              href="/catalogo-sos-mangueiras.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir PDF original
            </a>
            <a
              className="btn btn-outline-dark"
              href="/catalogo-sos-mangueiras.pdf"
              download
            >
              Baixar PDF
            </a>
          </div>

          <div className="row g-3 mb-5">
            {categories.map((category) => (
              <div className="col-sm-6 col-lg-3" key={category.slug}>
                <Link
                  className="unit-card text-decoration-none d-block"
                  href={`/catalogo/${category.slug}`}
                >
                  <strong>{category.name}</strong>
                  <p className="small mb-0 mt-2 text-secondary">
                    {category.familyCount} famílias · {category.variantCount}{" "}
                    itens
                  </p>
                </Link>
              </div>
            ))}
          </div>

          <h2 className="h3 mb-3">Buscar no catálogo</h2>
          <CatalogSearch />
        </div>
      </section>
    </>
  );
}
