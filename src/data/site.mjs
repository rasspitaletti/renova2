/**
 * Dados gerais da Andrade Renova.
 * Altere aqui contatos, região de atendimento e endereço do site.
 * Depois rode `node scripts/build.mjs` para regenerar as páginas.
 */
export const site = {
  name: "Andrade Renova",
  // Domínio definitivo do site (usado em canonical, Open Graph e sitemap).
  url: "https://www.andraderenova.com.br",
  tagline: "Transformando espaços. Construindo confiança.",
  description:
    "Gestão e coordenação de obras, encarregada de obra, consultoria técnica, pintura e prestação de serviços em reformas residenciais e comerciais de alto padrão em São Paulo.",
  // Telefone com WhatsApp, só dígitos com país e DDD.
  whatsapp: "5511982481306",
  phoneDisplay: "(11) 98248-1306",
  whatsappMessage: "Olá, Andrade Renova! Gostaria de conversar sobre um projeto.",
  instagram: "https://www.instagram.com/andraderenova/",
  instagramHandle: "@andraderenova",
  // E-mail público de contato. Deixe vazio enquanto não houver um.
  email: "",
  region: "São Paulo – SP",
  regionLong: "Atendimento em São Paulo e região",
  areaServed: ["São Paulo"],
  // Horário de atendimento. Deixe vazio enquanto não for confirmado.
  hours: "",
  partner: "Brooks Construtora",
};

export const nav = [
  { href: "/", label: "Home", key: "home" },
  { href: "/sobre/", label: "Sobre", key: "sobre" },
  { href: "/servicos/", label: "Serviços", key: "servicos" },
  { href: "/portfolio/", label: "Portfólio", key: "portfolio" },
  { href: "/blog/", label: "Blog", key: "blog" },
  { href: "/contato/", label: "Contato", key: "contato" },
];

export const waLink = (text = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
