export const siteConfig = {
  name: "SOS Mangueiras e Conexões",
  shortName: "SOS",
  tagline: "Linha Leve e Pesada",
  description:
    "Mangueiras hidráulicas, conexões e serviços de oficina em Valparaíso de Goiás e Luziânia. Prensagem, torno e solda, fabricação de conexões e atendimento sob consulta.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sosmangueiras.com.br",
  locale: "pt-BR",
  instagram: {
    label: "@sos.mangueiras61",
    url: "https://www.instagram.com/sos.mangueiras61/",
  },
  whatsappMessages: {
    general:
      "Olá! Encontrei a SOS pelo site e gostaria de solicitar um orçamento.",
    service: (servico: string) =>
      `Olá! Gostaria de orçamento para ${servico}. Posso enviar fotos e medidas?`,
    product: (produto: string, codigo: string) =>
      `Olá! Gostaria de consultar o item ${produto}, código ${codigo}.`,
  },
  units: [
    {
      id: "valparaiso",
      city: "Valparaíso de Goiás",
      shortCity: "Valparaíso",
      state: "GO",
      addressLine:
        "Rua 15, 6, Quadra 54, Parque Esplanada II, Valparaíso de Goiás – GO",
      cep: "72878-042",
      mapsUrl: "https://maps.app.goo.gl/GCv3dNW8m43WT28q8?g_st=iw",
      googlePlaceUrl: "https://maps.app.goo.gl/GCv3dNW8m43WT28q8?g_st=iw",
      phoneDisplay: "(61) 99818-0235",
      phoneTel: "+5561998180235",
      whatsappDisplay: "(61) 99818-0235",
      whatsappE164: "5561998180235",
      hoursNote: "Consulte o horário pelo WhatsApp",
      contactConfirmed: true as boolean,
      catalogCoverWhatsApp: null as string | null,
      catalogCoverAddressDetail: null as string | null,
      notes: [
        "Contato principal identificado para Valparaíso de Goiás.",
        "Horário comercial pendente de confirmação.",
      ],
    },
    {
      id: "luziania",
      city: "Luziânia",
      shortCity: "Luziânia",
      state: "GO",
      addressLine: "Rua Santa Bárbara, s/n, Santa Edwirges, Luziânia – GO",
      cep: "72851-510",
      mapsUrl: "https://maps.app.goo.gl/yxSkbdG1v4THD2Mw9?g_st=iw",
      googlePlaceUrl: "https://maps.app.goo.gl/yxSkbdG1v4THD2Mw9?g_st=iw",
      phoneDisplay: null as string | null,
      phoneTel: null as string | null,
      whatsappDisplay: null as string | null,
      whatsappE164: null as string | null,
      catalogCoverWhatsApp: "(61) 99887-0988" as string | null,
      catalogCoverAddressDetail:
        "Rua Santa Bárbara, Quadra 2 Lote 17, Lojas 1 e 2 Posto Machado, Luziânia-GO" as
          | string
          | null,
      hoursNote: "Consulte o horário pelo WhatsApp de Valparaíso",
      contactConfirmed: false as boolean,
      notes: [
        "Endereço conforme ficha do Google Maps vinculada.",
        "Contato local próprio pendente de confirmação.",
      ],
    },
  ],
  primaryUnitId: "valparaiso",
  services: [
    {
      slug: "prensagem-de-mangueiras-hidraulicas",
      title: "Prensagem de mangueiras hidráulicas",
      shortTitle: "Prensagem hidráulica",
      cardTitle: "Prensagem de mangueiras hidráulicas",
      summary:
        "Serviço de prensagem e montagem. Informe o equipamento e envie referências da mangueira, das extremidades e das medidas.",
      href: "/servicos/prensagem-de-mangueiras-hidraulicas",
      icon: "bi-gear-wide-connected",
      image: "/media/servico-prensagem-mangueiras.jpg",
    },
    {
      slug: "torno-e-solda",
      title: "Torno e solda",
      shortTitle: "Torno e solda",
      cardTitle: "Torno e solda",
      summary:
        "Atendimento conforme a peça e o serviço necessário. Envie uma foto e explique o que precisa ser feito.",
      href: "/servicos/torno-e-solda",
      icon: "bi-tools",
      image: "/media/servico-torno-solda.jpg",
    },
    {
      slug: "fabricacao-de-conexoes",
      title: "Fabricação de conexões",
      shortTitle: "Fabricação de conexões",
      cardTitle: "Fabricação de conexões",
      summary:
        "Atendimento a partir de amostra, desenho, medidas ou referência, sujeito à avaliação da equipe.",
      href: "/servicos/fabricacao-de-conexoes",
      icon: "bi-nut",
      image: "/media/servico-fabricacao-conexoes.jpg",
    },
  ],
  structureGallery: [
    {
      src: "/media/vitrine-produtos.jpg",
      alt: "Linha de mangueiras, mangotes e conexões da SOS",
      caption: "Linha de produtos para reposição e montagem",
    },
    {
      src: "/media/produtos-parafusos-porcas.jpg",
      alt: "Diversos modelos de parafuso Allen e porcas em aço e ferro",
      caption: "Diversos modelos de parafuso e porca — aço e ferro",
    },
    {
      src: "/media/produtos-parafusos-porcas-2.jpg",
      alt: "Parafusos Allen pretos e porcas metálicas em vários tamanhos",
      caption: "Parafusos Allen e porcas para montagem mecânica",
    },
  ],
  fasteners: {
    title: "Diversos modelos de parafuso e porca — aço e ferro",
    text: "Linha de fixadores para máquinas, veículos e montagens: parafusos Allen, porcas e medidas sob consulta no catálogo.",
    href: "/catalogo/fixadores",
    images: [
      {
        src: "/media/produtos-parafusos-porcas.jpg",
        alt: "Parafusos Allen prateados e pretos com porcas",
      },
      {
        src: "/media/produtos-parafusos-porcas-2.jpg",
        alt: "Assortimento de parafusos e porcas em aço e ferro",
      },
    ],
  },
  suctionHoses: {
    title: "Mangueiras de sucção",
    text: "Mangotes e mangueiras espiraladas para sucção e descarga de água e líquidos compatíveis. Consulte cores, bitolas e aplicação no catálogo.",
    href: "/catalogo/mangueiras-ar-agua/mangueira-succao",
    image: {
      src: "/media/produtos-mangueiras-succao.jpg",
      alt: "Mangueiras de sucção espiraladas em várias cores",
    },
  },
  batteries: {
    title: "Diversas variedades de bateria",
    text: "Linha de baterias em diferentes capacidades para veículos e equipamentos. Consulte o modelo ideal e a disponibilidade pelo catálogo ou WhatsApp.",
    href: "/catalogo/outros/bateria",
    image: {
      src: "/media/produtos-baterias.jpg",
      alt: "Diversas variedades de baterias automotivas e industriais",
    },
  },
  missingPhotos: [
    "Fachada das unidades",
    "Bancada em operação",
    "Prensa de mangueiras",
    "Torno e área de solda",
    "Trabalhos documentados com legenda",
  ],
  nav: [
    { label: "Início", href: "/" },
    { label: "Sobre", href: "/sobre" },
    {
      label: "Serviços",
      href: "/servicos",
      children: [
        { label: "Visão geral", href: "/servicos" },
        {
          label: "Prensagem de mangueiras hidráulicas",
          href: "/servicos/prensagem-de-mangueiras-hidraulicas",
        },
        { label: "Torno e solda", href: "/servicos/torno-e-solda" },
        {
          label: "Fabricação de conexões",
          href: "/servicos/fabricacao-de-conexoes",
        },
      ],
    },
    { label: "Trabalhos", href: "/trabalhos" },
    { label: "Catálogo", href: "/catalogo" },
    { label: "Unidades", href: "/unidades" },
    { label: "Contato", href: "/contato" },
  ],
  credit: {
    textBefore: "Produzida com💚por ",
    name: "CAMALY",
    url: "https://camaly.com.br/",
  },
} as const;

export type SiteConfig = typeof siteConfig;

export function getPrimaryUnit() {
  return (
    siteConfig.units.find((u) => u.id === siteConfig.primaryUnitId) ??
    siteConfig.units[0]
  );
}

export function getUnitById(id: string) {
  return siteConfig.units.find((u) => u.id === id);
}
