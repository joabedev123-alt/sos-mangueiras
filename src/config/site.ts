export const siteConfig = {
  name: "SOS Mangueiras e Conexões",
  shortName: "SOS",
  tagline: "Linha Leve e Pesada",
  description:
    "Mangueiras hidráulicas, conexões e serviços de oficina em Valparaíso de Goiás e Jardim Ingá. Prensagem, torno e solda, fabricação de conexões e atendimento sob consulta.",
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
      label: "Loja Valparaíso",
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
      isPrimary: true as boolean,
      image: "/media/fachada-valparaiso-v2.jpg",
      imageAlt: "Fachada e interior da SOS em Valparaíso de Goiás",
      contactCta: "Contato Valparaíso",
      notes: [
        "Contato principal do site e do botão flutuante de WhatsApp.",
        "Horário comercial: consulte pelo WhatsApp.",
      ],
    },
    {
      id: "jardim-inga",
      city: "Jardim Ingá",
      shortCity: "Jardim Ingá",
      state: "GO",
      label: "Loja Jardim Ingá",
      addressLine:
        "Rua Santa Bárbara, s/n, Santa Edwirges / Jardim Ingá – GO",
      cep: "72851-510",
      mapsUrl: "https://maps.app.goo.gl/yxSkbdG1v4THD2Mw9?g_st=iw",
      googlePlaceUrl: "https://maps.app.goo.gl/yxSkbdG1v4THD2Mw9?g_st=iw",
      phoneDisplay: "(61) 99887-0988",
      phoneTel: "+5561998870988",
      whatsappDisplay: "(61) 99887-0988",
      whatsappE164: "5561998870988",
      hoursNote: "Consulte o horário pelo WhatsApp da unidade",
      contactConfirmed: true as boolean,
      isPrimary: false as boolean,
      image: "/media/fachada-jardim-inga.jpg",
      imageAlt: "Fachada da SOS Mangueiras e Conexões — Jardim Ingá",
      contactCta: "Contato Jardim Ingá",
      notes: [
        "Unidade Jardim Ingá com atendimento próprio pelo WhatsApp.",
        "Número da capa do catálogo / material da unidade — confirme se houver atualização.",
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
      src: "/media/linha-produtos-reposicao.jpg",
      alt: "Seleção de mangueiras, conexões, engates, parafusos, sucção e baterias para reposição e montagem",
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
