import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { getFamilies, getFamily } from "@/lib/catalog";
import { productWhatsAppUrl } from "@/lib/whatsapp";

type Props = {
  params: Promise<{ categoria: string; familia: string }>;
};

export const dynamicParams = false;
export const dynamic = "force-static";

export function generateStaticParams() {
  return getFamilies().map((family) => ({
    categoria: family.categorySlug,
    familia: family.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria, familia } = await params;
  const family = getFamily(categoria, familia);
  if (!family) return { title: "Família" };
  return {
    title: family.name,
    description:
      family.application ||
      `${family.name}: variantes e códigos do catálogo SOS Mangueiras e Conexões.`,
    alternates: {
      canonical: `/catalogo/${family.categorySlug}/${family.slug}`,
    },
  };
}

export default async function FamiliaPage({ params }: Props) {
  const { categoria, familia } = await params;
  const family = getFamily(categoria, familia);
  if (!family) notFound();

  return (
    <>
      <PageHero
        title={family.name}
        description={family.application || undefined}
        crumbs={[
          { label: "Início", href: "/" },
          { label: "Catálogo", href: "/catalogo" },
          {
            label: family.categoryName,
            href: `/catalogo/${family.categorySlug}`,
          },
          { label: family.name },
        ]}
      />

      <section className="section section-light">
        <div className="container">
          <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
            <span className="badge-consult">Consulte disponibilidade</span>
            <span className="small text-secondary">
              Fonte: catálogo PDF, páginas {family.pages.join(", ")}
            </span>
          </div>

          {family.application ? (
            <p className="col-lg-10 mb-4">
              <strong>Aplicação:</strong> {family.application}
            </p>
          ) : null}

          <div className="unit-card mb-4">
            <p className="mb-0">
              Layout tipográfico — imagem específica desta família não
              confirmada. Use o botão de cada variante para consultar com
              código.
            </p>
          </div>

          <div className="table-responsive">
            <table className="table table-sos table-striped align-middle">
              <thead>
                <tr>
                  <th scope="col">Produto</th>
                  <th scope="col">Medida / ref.</th>
                  <th scope="col">Código</th>
                  <th scope="col">Página</th>
                  <th scope="col">Ação</th>
                </tr>
              </thead>
              <tbody>
                {family.variants.map((variant) => (
                  <tr key={`${variant.code}-${variant.page}`}>
                    <td data-label="Produto">{variant.name}</td>
                    <td data-label="Medida">{variant.measure}</td>
                    <td data-label="Código">
                      <strong>{variant.code}</strong>
                    </td>
                    <td data-label="Página">{variant.page}</td>
                    <td>
                      <a
                        className="btn btn-sm btn-sos"
                        href={productWhatsAppUrl(variant.name, variant.code)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Consultar este item
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="small text-secondary mt-3">
            Em telas pequenas, role horizontalmente a tabela se necessário. Os
            nomes e códigos seguem o catálogo impresso.
          </p>

          <Link
            href={`/catalogo/${family.categorySlug}`}
            className="btn btn-outline-dark mt-2"
          >
            Voltar para {family.categoryName}
          </Link>
        </div>
      </section>
    </>
  );
}
