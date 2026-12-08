import catalogJson from "@/data/catalog.json";
import type {
  CatalogCategorySummary,
  CatalogData,
  CatalogFamily,
  CatalogVariant,
} from "@/types/catalog";

export const catalog = catalogJson as CatalogData;

export function getCategories(): CatalogCategorySummary[] {
  return catalog.categories;
}

export function getCategory(slug: string): CatalogCategorySummary | undefined {
  return catalog.categories.find((c) => c.slug === slug);
}

export function getFamilies(): CatalogFamily[] {
  return catalog.families;
}

export function getFamily(
  categorySlug: string,
  familySlug: string,
): CatalogFamily | undefined {
  return catalog.families.find(
    (f) => f.categorySlug === categorySlug && f.slug === familySlug,
  );
}

export function getFamiliesByCategory(categorySlug: string): CatalogFamily[] {
  return catalog.families.filter((f) => f.categorySlug === categorySlug);
}

export type SearchHit = {
  family: CatalogFamily;
  variant?: CatalogVariant;
  score: number;
};

export function searchCatalog(opts: {
  q?: string;
  category?: string;
  limit?: number;
  offset?: number;
}): { hits: SearchHit[]; total: number } {
  const q = (opts.q ?? "").trim().toLowerCase();
  const category = opts.category?.trim() || "";
  const limit = opts.limit ?? 24;
  const offset = opts.offset ?? 0;

  let families = catalog.families;
  if (category) {
    families = families.filter((f) => f.categorySlug === category);
  }

  if (!q) {
    const sliced = families.slice(offset, offset + limit).map((family) => ({
      family,
      score: 0,
    }));
    return { hits: sliced, total: families.length };
  }

  const exactCodeHits: SearchHit[] = [];
  const otherHits: SearchHit[] = [];

  for (const family of families) {
    const familyName = family.name.toLowerCase();
    const familyOriginal = family.nameOriginal.toLowerCase();

    for (const variant of family.variants) {
      const code = variant.code.toLowerCase();
      const name = variant.name.toLowerCase();
      const original = variant.nameOriginal.toLowerCase();

      if (code === q) {
        exactCodeHits.push({ family, variant, score: 100 });
        continue;
      }

      let score = 0;
      if (code.includes(q)) score += 40;
      if (name.includes(q) || original.includes(q)) score += 25;
      if (familyName.includes(q) || familyOriginal.includes(q)) score += 15;
      if (variant.measure.toLowerCase().includes(q)) score += 10;

      if (score > 0) {
        otherHits.push({ family, variant, score });
      }
    }

    // family-only match without variant filter still useful for browsing
    if (
      !exactCodeHits.some((h) => h.family.slug === family.slug) &&
      (familyName.includes(q) || familyOriginal.includes(q))
    ) {
      otherHits.push({ family, score: 12 });
    }
  }

  // Prefer exact codes, then score, dedupe by family+code
  const merged = [...exactCodeHits, ...otherHits].sort(
    (a, b) => b.score - a.score,
  );
  const seen = new Set<string>();
  const unique: SearchHit[] = [];
  for (const hit of merged) {
    const key = hit.variant
      ? `${hit.family.slug}:${hit.variant.code}`
      : `family:${hit.family.slug}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(hit);
  }

  return {
    total: unique.length,
    hits: unique.slice(offset, offset + limit),
  };
}
