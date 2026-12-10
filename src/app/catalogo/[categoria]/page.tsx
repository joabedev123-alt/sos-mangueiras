import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { getCategories, getCategory, getFamiliesByCategory } from "@/lib/catalog";

type Props = { params: Promise<{ categoria: string }> };

export const dynamicParams = false;
export const dynamic = "force-static";

export function generateStaticParams() {
  return getCategories().map((category) => ({ categoria: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoria } = await params;
  const category = getCategory(categoria);
  if (!category) return { title: "Categoria" };
  return {
    title: category.name,
    description: `${category.name}: ${category.familyCount} famílias e ${category.variantCount} itens do catálogo SOS.`,
    alternates: { canonical: `/catalogo/${category.slug}` },
  };
}

export default async function CategoriaPage({ params }: Props) {
  const { categoria } = await params;
  const category = getCategory(categoria);
  if (!category) notFound();

  const families = getFamiliesByCategory(categoria);

  return (
    <>
      <PageHero
        title={category.name}
        description={`${category.familyCount} famílias · ${category.variantCount} variantes. Consulte disponibilidade.`}
        crumbs={[
          { label: "Início", href: "/" },
          { label: "Catálogo", href: "/catalogo" },
          { label: category.name },
        ]}
      />

      <section className="section section-light">
        <div className="container">
          <div className="row g-3">
            {families.map((family) => (
              <div className="col-md-6 col-xl-4" key={family.slug}>
                <article className="catalog-result">
                  <h2 className="h5">
                    <Link
                      href={`/catalogo/${category.slug}/${family.slug}`}
                      className="text-decoration-none"
                    >
                      {family.name}
                    </Link>
                  </h2>
                  {family.application ? (
                    <p className="small text-secondary">
                      {family.application.length > 160
                        ? `${family.application.slice(0, 160)}…`
                        : family.application}
                    </p>
                  ) : null}
                  <p className="small mb-3">
                    {family.variants.length} variantes · páginas{" "}
                    {family.pages.join(", ")}
                  </p>
                  <Link
                    className="btn btn-sm btn-sos"
                    href={`/catalogo/${category.slug}/${family.slug}`}
                  >
                    Ver variantes
                  </Link>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
