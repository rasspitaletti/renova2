/**
 * Serviços da Andrade Renova (fonte: bio do Instagram, folder da empresa e site anterior).
 * Para incluir um serviço, copie um bloco, troque o `slug` e os textos.
 * `imagem` aponta para um arquivo em assets/ sem a largura e a extensão.
 * `obras` lista os slugs de obras (src/data/obras.mjs) que servem de exemplo.
 */
export const servicos = [
  {
    slug: "pintura",
    nome: "Pintura residencial e comercial",
    curto: "Paredes, tetos, fachadas, molduras e madeira, com preparo de superfície e acabamento fino.",
    imagem: "assets/img/obras/molduras-3",
    alt: "Pintor aplicando tinta com pistola em parede com molduras clássicas",
    descricao:
      "Pintura interna e externa para casas, apartamentos e espaços comerciais. O trabalho começa pela proteção do ambiente e pelo preparo da superfície (lixamento, correção e massa) e termina com acabamento uniforme, encontros limpos e a obra entregue organizada.",
    caracteristicas: [
      "Proteção de pisos, esquadrias e móveis antes de começar",
      "Preparo completo: lixamento, correções e massa",
      "Aplicação a rolo, trincha ou pistola, conforme a superfície",
      "Pintura de molduras, boiseries e detalhes decorativos",
      "Envernização e renovação de madeira",
    ],
    aplicacoes: ["Apartamentos e casas", "Salas, quartos e cozinhas", "Fachadas, muros e portões", "Lojas, escritórios e salões"],
    beneficios: [
      "Acabamento uniforme, sem manchas nem marcas de emenda",
      "Ambiente protegido e limpo durante e depois do serviço",
      "Tinta e método adequados a cada superfície, interna ou externa",
    ],
    obras: ["apartamento-molduras", "cozinha-betania", "pintura-residencial"],
  },
  {
    slug: "gestao-de-obras",
    nome: "Gestão de obras",
    curto: "Planejamento, cronograma, compras e controle, para que prazo, custo e qualidade andem juntos.",
    imagem: "assets/img/sala-jantar-integrada",
    alt: "Sala de jantar integrada com mesa de madeira maciça em obra entregue",
    descricao:
      "A gestão de obra organiza a reforma do primeiro dia à entrega: define escopo, etapas e materiais, acompanha o cronograma e mantém o cliente informado. Quem contrata deixa de administrar fornecedores e passa a acompanhar decisões.",
    caracteristicas: [
      "Levantamento do escopo e definição das etapas",
      "Cronograma de execução e acompanhamento do andamento",
      "Apoio na compra e na conferência de materiais",
      "Controle de qualidade em cada fase",
    ],
    aplicacoes: ["Reformas completas de apartamentos", "Casas de alto padrão", "Espaços comerciais"],
    beneficios: [
      "Um único responsável pela obra",
      "Menos retrabalho e menos surpresas no meio do caminho",
      "Decisões tomadas com informação, no tempo certo",
    ],
    obras: ["apartamento-alto-padrao", "apartamento-marcenaria-adega"],
  },
  {
    slug: "coordenacao-de-obras",
    nome: "Coordenação de obras",
    curto: "Sequência dos serviços e integração entre equipes e fornecedores.",
    imagem: "assets/img/hall-painel-madeira",
    alt: "Hall com painéis de madeira do piso ao teto e banco estofado",
    descricao:
      "Numa reforma, cada equipe depende do trabalho da anterior. A coordenação ordena essa sequência, alinha marcenaria, elétrica, pintura e demais frentes e garante que cada etapa comece quando a anterior está pronta.",
    caracteristicas: [
      "Ordem de entrada de cada equipe na obra",
      "Integração entre profissionais e fornecedores",
      "Conferência dos serviços entre uma etapa e outra",
      "Comunicação direta com o cliente e com o arquiteto",
    ],
    aplicacoes: ["Obras com várias equipes", "Reformas com projeto de arquitetura", "Ambientes com marcenaria sob medida"],
    beneficios: [
      "Equipes sem conflito de agenda",
      "Etapas entregues no ponto certo para a próxima",
      "Obra mais previsível para quem contrata",
    ],
    obras: ["apartamento-alto-padrao", "espaco-comercial"],
  },
  {
    slug: "encarregada-de-obra",
    nome: "Encarregada de obra",
    curto: "Presença no canteiro: orientação da equipe e conferência da execução no dia a dia.",
    imagem: "assets/img/obras/espaco-comercial-2",
    alt: "Salão comercial em obra, com forro e drywall em montagem",
    descricao:
      "O encarregado é quem está no canteiro: distribui as tarefas, confere a execução e resolve o que aparece no dia a dia, antes que vire problema. É a ponte entre o que foi planejado e o que está sendo feito.",
    caracteristicas: [
      "Acompanhamento diário da equipe",
      "Conferência de medidas, nível e acabamento",
      "Organização e limpeza do canteiro",
      "Resposta rápida a imprevistos",
    ],
    aplicacoes: ["Reformas residenciais", "Obras comerciais", "Obras com prazo apertado"],
    beneficios: [
      "Execução fiel ao combinado",
      "Problemas resolvidos no local",
      "Canteiro organizado e seguro",
    ],
    obras: ["espaco-comercial", "fachada-muro"],
  },
  {
    slug: "consultoria-tecnica",
    nome: "Consultoria técnica",
    curto: "Orientação sobre soluções, materiais e etapas, antes e durante a reforma.",
    imagem: "assets/img/obras/fachada-muro-1",
    alt: "Orientação em campo sobre muro de pedra antes da pintura da fachada",
    descricao:
      "Antes de começar, muitas dúvidas decidem o resultado: qual produto usar, que preparo a superfície precisa, em que ordem fazer. A consultoria técnica orienta essas escolhas em visita ao local, para o cliente decidir com segurança.",
    caracteristicas: [
      "Visita técnica e avaliação do ambiente",
      "Indicação de materiais e produtos adequados",
      "Orientação sobre preparo e sequência dos serviços",
      "Apoio na leitura de orçamentos de terceiros",
    ],
    aplicacoes: ["Antes de comprar materiais", "Áreas externas expostas ao tempo", "Reformas em imóveis habitados"],
    beneficios: [
      "Escolhas certas desde o início",
      "Menos gasto com material inadequado",
      "Resultado que dura mais",
    ],
    obras: ["fachada-muro", "envernizacao-portao"],
  },
  {
    slug: "prestacao-de-servicos",
    nome: "Prestação de serviços",
    curto: "Serviços pontuais de reforma e manutenção: portões, tetos, molduras e acabamentos.",
    imagem: "assets/img/obras/envernizacao-portao-1",
    alt: "Portão de madeira com verniz renovado",
    descricao:
      "Nem toda necessidade é uma reforma completa. A Andrade Renova também executa serviços pontuais de manutenção e acabamento, com o mesmo cuidado de preparo e de entrega das obras maiores.",
    caracteristicas: [
      "Envernização de portões, forros e madeiras",
      "Pintura de áreas externas e muros",
      "Retoques e manutenção de acabamentos",
      "Pequenos reparos antes da pintura",
    ],
    aplicacoes: ["Portões e forros de madeira", "Áreas externas", "Manutenção de imóveis"],
    beneficios: [
      "Atendimento para serviços menores",
      "Produtos adequados à ação do tempo",
      "Mesmo padrão de acabamento das obras completas",
    ],
    obras: ["envernizacao-portao", "fachada-muro"],
  },
];
