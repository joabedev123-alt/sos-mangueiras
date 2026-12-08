import { siteConfig } from "@/config/site";

export function LocalBusinessJsonLd() {
  const primary = siteConfig.units.find((u) => u.contactConfirmed) ?? siteConfig.units[0];

  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/logo-sos.png`,
    telephone: primary.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua 15, 6, Quadra 54, Parque Esplanada II",
      addressLocality: "Valparaíso de Goiás",
      addressRegion: "GO",
      postalCode: primary.cep,
      addressCountry: "BR",
    },
    sameAs: [siteConfig.instagram.url],
    department: siteConfig.units.map((unit) => ({
      "@type": "LocalBusiness",
      name: `${siteConfig.name} — ${unit.city}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: unit.addressLine,
        addressLocality: unit.city,
        addressRegion: unit.state,
        postalCode: unit.cep,
        addressCountry: "BR",
      },
      ...(unit.phoneTel ? { telephone: unit.phoneTel } : {}),
      url: `${siteConfig.url}/unidades#${unit.id}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
