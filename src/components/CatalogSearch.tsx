"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { catalog, searchCatalog } from "@/lib/catalog";
import { productWhatsAppUrl } from "@/lib/whatsapp";

const PAGE_SIZE = 24;

export function CatalogSearch({
  initialCategory = "",
}: {
  initialCategory?: string;
}) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [page, setPage] = useState(0);

  const result = useMemo(() => {
    return searchCatalog({
      q,
      category: category || undefined,
      limit: PAGE_SIZE,
      offset: page * PAGE_SIZE,
    });
  }, [q, category, page]);

  const totalPages = Math.max(1, Math.ceil(result.total / PAGE_SIZE));

  function clearFilters() {
    setQ("");
    setCategory("");
    setPage(0);
  }

  return (
    <div>
      <form
        className="row g-3 align-items-end mb-4"
        onSubmit={(e) => e.preventDefault()}
        role="search"
        aria-label="Buscar no catálogo"
      >
        <div className="col-md-6">
          <label className="form-label" htmlFor="catalog-q">
            Buscar por nome, família ou código
          </label>
          <input
            id="catalog-q"
            className="form-control"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(0);
            }}
            placeholder="Ex.: 15, SAE100 R1, abraçadeira"
          />
        </div>
        <div className="col-md-4">
          <label className="form-label" htmlFor="catalog-cat">
            Categoria
          </label>
          <select
            id="catalog-cat"
            className="form-select"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(0);
            }}
          >
            <option value="">Todas</option>
            {catalog.categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <button
            type="button"
            className="btn btn-outline-dark w-100"
            onClick={clearFilters}
          >
            Limpar
          </button>
        </div>
      </form>

      <p className="small text-secondary mb-3">
        {result.total} resultado{result.total === 1 ? "" : "s"} · Consulte
        disponibilidade — o catálogo não representa estoque em tempo real.
      </p>

      {result.hits.length === 0 ? (
        <div className="border p-4 bg-white">
          <h2 className="h5">Nenhum resultado</h2>
          <p className="mb-3">
            Tente outro código, limpe os filtros ou fale com a equipe no
            WhatsApp.
          </p>
          <button type="button" className="btn btn-sos" onClick={clearFilters}>
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="row g-3">
          {result.hits.map((hit) => {
            const href = `/catalogo/${hit.family.categorySlug}/${hit.family.slug}`;
            const key = hit.variant
              ? `${hit.family.slug}-${hit.variant.code}`
              : hit.family.slug;
            return (
              <div className="col-md-6 col-xl-4" key={key}>
                <article className="catalog-result">
                  <p className="small text-secondary mb-1">
                    {hit.family.categoryName}
                  </p>
                  <h2 className="h6 mb-2">
                    <Link href={href} className="text-decoration-none">
                      {hit.variant?.name ?? hit.family.name}
                    </Link>
                  </h2>
                  {hit.variant ? (
                    <>
                      <p className="mb-1">
                        <strong>Código:</strong> {hit.variant.code}
                      </p>
                      <p className="small mb-3">{hit.variant.measure}</p>
                      <div className="d-flex flex-wrap gap-2">
                        <Link href={href} className="btn btn-sm btn-outline-dark">
                          Ver família
                        </Link>
                        <a
                          className="btn btn-sm btn-sos"
                          href={productWhatsAppUrl(
                            hit.variant.name,
                            hit.variant.code,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Consultar este item
                        </a>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="small mb-3">
                        {hit.family.variants.length} variantes
                      </p>
                      <Link href={href} className="btn btn-sm btn-sos">
                        Abrir família
                      </Link>
                    </>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      )}

      {result.total > PAGE_SIZE ? (
        <div className="d-flex justify-content-between align-items-center mt-4 gap-2">
          <button
            type="button"
            className="btn btn-outline-dark"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
          >
            Anterior
          </button>
          <span className="small">
            Página {page + 1} de {totalPages}
          </span>
          <button
            type="button"
            className="btn btn-outline-dark"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Próxima
          </button>
        </div>
      ) : null}
    </div>
  );
}
