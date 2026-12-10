import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getCategories, getFamilies } from "@/lib/catalog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticRoutes = [
    "",
    "/sobre",
    "/servicos",
    "/servicos/prensagem-de-mangueiras-hidraulicas",
    "/servicos/torno-e-solda",
    "/servicos/fabricacao-de-conexoes",
    "/trabalhos",
    "/catalogo",
    "/unidades",
    "/contato",
  ].map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const categoryRoutes = getCategories().map((category) => ({
    url: `${base}/catalogo/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const familyRoutes = getFamilies().map((family) => ({
    url: `${base}/catalogo/${family.categorySlug}/${family.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...categoryRoutes, ...familyRoutes];
}
