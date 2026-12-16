/**
 * Obras do portfólio. Todas são obras reais da Andrade Renova (fotos e vídeos do Instagram oficial).
 *
 * Para cadastrar uma obra nova:
 * 1. Coloque as fotos em materiais/ e gere as versões .webp (veja materiais/processar-imagens.py),
 *    ou salve direto em assets/img/obras/ como nome-1-800.webp, nome-1-1400.webp etc.
 * 2. Copie um bloco abaixo e preencha. `categorias` usa as chaves de `categorias`.
 * 3. `destaque: true` mostra a obra na Home.
 * 4. Rode `node scripts/build.mjs`.
 */
export const categorias = {
  internas: "Áreas internas",
  externas: "Áreas externas",
  fachadas: "Fachadas",
  salas: "Salas",
  cozinhas: "Cozinhas",
  banheiros: "Banheiros",
  comerciais: "Ambientes comerciais",
};

export const obras = [
  {
    slug: "apartamento-alto-padrao",
    titulo: "Apartamento de alto padrão",
    categorias: ["internas", "salas", "banheiros"],
    servico: "Gestão e coordenação de obra",
    servicos: ["gestao-de-obras", "coordenacao-de-obras"],
    resumo: "Painéis em madeira, piso em espinha, marcenaria sob medida e banheiros com box de vidro.",
    descricao:
      "Reforma completa de apartamento de alto padrão, com a equipe da Andrade Renova à frente da obra até a entrega: sala de jantar integrada, hall com painéis de madeira do piso ao teto, lavabo com espelho orgânico, quartos com marcenaria e banheiros revestidos.",
    capa: "assets/img/sala-jantar-integrada",
    destaque: true,
    video: { src: "assets/video/obra-alto-padrao.mp4", poster: "assets/video/obra-alto-padrao.webp", ratio: 0.8 },
    fotos: [
      ["assets/img/sala-jantar-integrada", "Sala de jantar integrada com mesa de madeira maciça"],
      ["assets/img/hall-painel-madeira", "Hall com painéis de madeira e banco estofado"],
      ["assets/img/lavabo-espelho-organico", "Lavabo com espelho orgânico iluminado e bancada de pedra verde"],
      ["assets/img/suite-piso-espinha", "Suíte com piso em espinha e cabeceira estofada"],
      ["assets/img/quarto-bebe-marcenaria", "Quarto de bebê com berço e estante em marcenaria"],
      ["assets/img/quarto-infantil-rosa", "Quarto infantil com berço rosa e cômoda"],
      ["assets/img/banheiro-cuba-apoio", "Banheiro com cuba de apoio e espelho amplo"],
      ["assets/img/banheiro-box-vidro", "Banheiro com box de vidro e nicho iluminado"],
      ["assets/img/banheiro-suite-cinza", "Banheiro de suíte com duas cubas e porcelanato cinza"],
    ],
  },
  {
    slug: "apartamento-molduras",
    titulo: "Apartamento com molduras clássicas",
    categorias: ["internas", "salas"],
    servico: "Pintura e acabamento de molduras",
    servicos: ["pintura"],
    resumo: "Paredes com boiserie e ornamentos em gesso pintados a pistola, sanca iluminada e corredor finalizado.",
    descricao:
      "Pintura de apartamento com molduras e ornamentos clássicos em gesso. O piso foi protegido em todos os ambientes e as paredes receberam pintura a pistola, para cobrir os relevos por igual sem acúmulo de tinta nos detalhes.",
    capa: "assets/img/obras/molduras-3",
    destaque: true,
    video: { src: "assets/video/apartamento-molduras.mp4", poster: "assets/video/apartamento-molduras.webp", ratio: 0.5625 },
    fotos: [
      ["assets/img/obras/molduras-1", "Ornamento clássico em gesso pintado de branco"],
      ["assets/img/obras/molduras-2", "Pintor aplicando tinta a pistola em parede com boiserie"],
      ["assets/img/obras/molduras-3", "Parede com molduras e ornamentos em pintura a pistola"],
      ["assets/img/obras/molduras-4", "Sala com molduras pintadas e janela ampla"],
      ["assets/img/obras/molduras-5", "Ambiente com piso protegido durante a pintura"],
      ["assets/img/obras/molduras-6", "Corredor com sanca iluminada e piso protegido"],
      ["assets/img/obras/molduras-7", "Quarto com rodameio e paredes recém-pintadas"],
    ],
  },
  {
    slug: "cozinha-betania",
    titulo: "Cozinha Betania",
    categorias: ["internas", "cozinhas"],
    servico: "Pintura",
    servicos: ["pintura"],
    resumo: "Cozinha em verde-claro com marcenaria clássica, ilha com bancada branca e portas de vidro.",
    descricao:
      "Pintura feita para a Cozinha Betania: armários, portas e molduras em verde-claro, com acabamento uniforme em todas as peças da marcenaria e nos encontros com o forro.",
    capa: "assets/img/obras/cozinha-betania-1",
    destaque: true,
    fotos: [
      ["assets/img/obras/cozinha-betania-1", "Cozinha verde-clara com mesa redonda e cadeiras de palha"],
      ["assets/img/obras/cozinha-betania-2", "Portas de vidro pintadas abrindo para a sala de jantar"],
      ["assets/img/obras/cozinha-betania-3", "Ilha da cozinha com bancada branca e banquetas"],
    ],
  },
  {
    slug: "apartamento-marcenaria-adega",
    titulo: "Apartamento com marcenaria e adega",
    categorias: ["internas", "cozinhas", "salas"],
    servico: "Gestão de obra",
    servicos: ["gestao-de-obras"],
    resumo: "Cozinha integrada, adega iluminada, painéis ripados e quarto infantil com mezanino.",
    descricao:
      "Apartamento com cozinha integrada à varanda, adega iluminada, painéis ripados, quarto infantil com mezanino e piso de madeira em espinha.",
    capa: "assets/img/obras/marcenaria-adega-3",
    destaque: false,
    video: { src: "assets/video/apartamento-marcenaria.mp4", poster: "assets/video/apartamento-marcenaria.webp", ratio: 0.5625 },
    fotos: [
      ["assets/img/obras/marcenaria-adega-1", "Cozinha integrada com ilha em madeira"],
      ["assets/img/obras/marcenaria-adega-2", "Hall com marcenaria clara do piso ao teto"],
      ["assets/img/obras/marcenaria-adega-3", "Quarto infantil com mezanino em marcenaria e piso em espinha"],
      ["assets/img/obras/marcenaria-adega-4", "Bancada com marcenaria e piso de madeira em espinha"],
    ],
  },
  {
    slug: "espaco-comercial",
    titulo: "Espaço comercial",
    categorias: ["comerciais", "internas"],
    servico: "Coordenação e encarregada de obra",
    servicos: ["coordenacao-de-obras", "encarregada-de-obra"],
    resumo: "Drywall, forro, pintura de teto e finalização de um salão amplo, da equipe em campo à entrega.",
    descricao:
      "Obra de um salão comercial acompanhada da montagem de estrutura, drywall e forro até a massa, a pintura de teto e paredes e a entrega do espaço pronto para a próxima etapa do cliente.",
    capa: "assets/img/obras/espaco-comercial-4",
    destaque: true,
    video: { src: "assets/video/obra-comercial-etapas.mp4", poster: "assets/video/obra-comercial-etapas.webp", ratio: 0.5625 },
    fotos: [
      ["assets/img/obras/espaco-comercial-1", "Equipe em campo com forro em montagem"],
      ["assets/img/obras/espaco-comercial-2", "Salão comercial na fase de finalização"],
      ["assets/img/obras/espaco-comercial-3", "Teto pintado e iluminação instalada"],
      ["assets/img/obras/espaco-comercial-4", "Salão comercial concluído"],
    ],
  },
  {
    slug: "pintura-residencial",
    titulo: "Pintura residencial",
    categorias: ["internas", "salas"],
    servico: "Pintura",
    servicos: ["pintura"],
    resumo: "Paredes, arcos, tetos com sanca e escada repintados, com a casa entregue limpa.",
    descricao:
      "Repintura completa de uma casa: paredes, arcos, tetos com sanca e escada, com a casa entregue limpa e pronta para morar.",
    capa: "assets/img/obras/pintura-residencial-3",
    destaque: false,
    video: { src: "assets/video/pintura-residencial.mp4", poster: "assets/video/pintura-residencial.webp", ratio: 0.5625 },
    fotos: [
      ["assets/img/obras/pintura-residencial-1", "Passagem em arco com paredes recém-pintadas"],
      ["assets/img/obras/pintura-residencial-2", "Sala com parede de pedra decorativa e paredes brancas"],
      ["assets/img/obras/pintura-residencial-3", "Sala com sanca e luminária circular"],
      ["assets/img/obras/pintura-residencial-4", "Escada com corrimão de madeira e paredes pintadas"],
    ],
  },
  {
    slug: "envernizacao-portao",
    titulo: "Envernização de portão e forro",
    categorias: ["externas", "fachadas"],
    servico: "Prestação de serviços",
    servicos: ["prestacao-de-servicos"],
    resumo: "Portão e forro de madeira com verniz renovado: brilho uniforme e madeira protegida.",
    descricao:
      "Renovação do verniz de portão e forro de madeira em área externa, com produto adequado à ação do sol e da chuva.",
    capa: "assets/img/obras/envernizacao-portao-1",
    destaque: false,
    video: { src: "assets/video/envernizacao-portao.mp4", poster: "assets/video/envernizacao-portao.webp", ratio: 0.5625 },
    fotos: [
      ["assets/img/obras/envernizacao-portao-1", "Portão de madeira com verniz renovado"],
      ["assets/img/obras/envernizacao-portao-2", "Forro de madeira envernizado na entrada"],
      ["assets/img/obras/envernizacao-portao-3", "Forro de madeira com brilho uniforme"],
    ],
  },
  {
    slug: "fachada-muro",
    titulo: "Fachada e muro",
    categorias: ["externas", "fachadas"],
    servico: "Consultoria técnica e pintura",
    servicos: ["consultoria-tecnica", "pintura"],
    resumo: "Avaliação em campo dos pontos de atenção do muro e da fachada antes da pintura.",
    descricao:
      "Orientação em campo: os pontos de atenção do muro de pedra e da fachada foram avaliados no próprio canteiro antes da pintura, para definir preparo e produtos adequados à área externa.",
    capa: "assets/img/obras/fachada-muro-2",
    destaque: false,
    video: { src: "assets/video/fachada-pintura.mp4", poster: "assets/video/fachada-pintura.webp", ratio: 0.5517 },
    fotos: [
      ["assets/img/obras/fachada-muro-1", "Avaliação do muro de pedra antes da pintura"],
      ["assets/img/obras/fachada-muro-2", "Fachada com aberturas circulares no muro"],
      ["assets/img/obras/fachada-muro-3", "Muro com aberturas circulares em preparação"],
    ],
  },
];
