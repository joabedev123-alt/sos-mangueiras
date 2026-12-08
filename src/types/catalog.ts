export type CatalogVariant = {
  name: string;
  nameOriginal: string;
  measure: string;
  code: string;
  page: number;
};

export type CatalogFamily = {
  slug: string;
  name: string;
  nameOriginal: string;
  categorySlug: string;
  categoryName: string;
  application: string;
  pages: number[];
  variants: CatalogVariant[];
};

export type CatalogCategorySummary = {
  slug: string;
  name: string;
  description: string;
  familyCount: number;
  variantCount: number;
  families: Array<{
    slug: string;
    name: string;
    variantCount: number;
    application: string;
    pages: number[];
  }>;
};

export type CatalogData = {
  meta: {
    source: string;
    familyCount: number;
    variantCount: number;
    generatedNote: string;
  };
  categories: CatalogCategorySummary[];
  families: CatalogFamily[];
};
