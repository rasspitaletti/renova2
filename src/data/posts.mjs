/**
 * Artigos do blog. Para publicar um novo, copie um bloco e preencha:
 * - slug: vira o endereço /blog/<slug>/
 * - data: AAAA-MM-DD
 * - capa: imagem em assets/ sem largura e extensão
 * - corpo: HTML simples (<p>, <h2>, <ul>, <li>, <strong>)
 * O tempo de leitura é calculado sozinho. Rode `node scripts/build.mjs` depois.
 */
export const posts = [
  {
    slug: "como-planejar-uma-reforma",
    titulo: "Como planejar uma reforma sem perder prazo nem orçamento",
    categoria: "Planejamento",
    data: "2026-12-15",
    capa: "assets/img/sala-jantar-integrada",
    capaAlt: "Sala de jantar integrada em apartamento reformado",
    resumo:
      "Escopo, sequência de etapas, compras e acompanhamento: o que precisa estar definido antes de quebrar a primeira parede.",
    servico: "gestao-de-obras",
    corpo: `
<p>A maior parte dos atrasos e dos estouros de orçamento em reforma não nasce durante a obra. Nasce antes, quando a obra começa sem um roteiro claro. Planejar não é burocracia: é decidir com calma o que, de outro jeito, vai ser decidido às pressas, com a equipe parada esperando.</p>
<h2>Comece pelo escopo, por escrito</h2>
<p>Liste ambiente por ambiente o que vai mudar: piso, revestimento, pintura, iluminação, marcenaria, louças e metais. Separe o que é indispensável do que é desejável. Essa lista é a base de qualquer orçamento sério e evita que duas empresas orcem coisas diferentes com o mesmo nome.</p>
<h2>Defina a ordem das etapas</h2>
<p>Uma reforma tem uma sequência lógica: demolição e infraestrutura (elétrica e hidráulica), depois fechamentos e forros, revestimentos, marcenaria, pintura e, por fim, limpeza e instalação de acabamentos. Quando uma etapa entra antes da hora, alguém volta para refazer. O exemplo clássico é pintar e depois precisar abrir a parede para passar um ponto de tomada esquecido.</p>
<h2>Compre no tempo certo</h2>
<p>Alguns materiais têm prazo de entrega longo: marcenaria sob medida, pedras, louças importadas, esquadrias. Se a compra fica para quando a etapa chega, a obra para. Monte um calendário de compras junto com o cronograma e confira cada entrega quando ela chega, antes de a equipe precisar do material.</p>
<h2>Reserve uma margem para imprevistos</h2>
<p>Imóveis, principalmente os mais antigos, guardam surpresas: tubulação comprometida, contrapiso irregular, parede fora de prumo. Contar com uma reserva no orçamento evita que um imprevisto vire uma paralisação. Uma boa vistoria antes de começar diminui esse risco, mas não o elimina.</p>
<h2>Tenha um responsável pela obra</h2>
<p>Quem contrata vários profissionais separados acaba fazendo o papel de gestor sem perceber: marca visitas, cobra prazos, resolve conflitos entre equipes. A <strong>gestão de obra</strong> concentra esse trabalho em um único responsável, que acompanha o cronograma, confere a qualidade e mantém o cliente informado sobre o que importa decidir.</p>
<h2>Acompanhe com registros</h2>
<p>Fotos de cada etapa, especialmente antes de fechar paredes e forros, ajudam em manutenções futuras e deixam claro o que foi feito. Um resumo semanal do andamento evita a sensação de que a obra "não anda" e antecipa decisões.</p>
<h2>Resumo</h2>
<ul>
<li>Escopo escrito, ambiente por ambiente.</li>
<li>Etapas na ordem certa, sem atalhos.</li>
<li>Compras sincronizadas com o cronograma.</li>
<li>Reserva para imprevistos.</li>
<li>Um responsável que acompanha a obra de perto.</li>
</ul>
<p>Se você está começando a planejar uma reforma, a Andrade Renova pode ajudar desde o levantamento do escopo até a entrega.</p>`,
  },
  {
    slug: "cuidados-antes-de-iniciar-uma-reforma",
    titulo: "Cuidados antes de iniciar uma reforma no apartamento",
    categoria: "Planejamento",
    data: "2026-12-11",
    capa: "assets/img/obras/molduras-6",
    capaAlt: "Corredor de apartamento com piso protegido durante a reforma",
    resumo:
      "Regras do condomínio, proteção do imóvel, convivência com a obra e o que conferir antes do primeiro dia de serviço.",
    servico: "consultoria-tecnica",
    corpo: `
<p>O primeiro dia de obra é o resultado de várias pequenas providências. Quando elas ficam para depois, a reforma começa com atraso, multa de condomínio ou dano em algo que não estava no escopo. Veja o que conferir antes de começar.</p>
<h2>Regras do condomínio</h2>
<p>Todo condomínio tem regras para reformas: horários permitidos, dias sem barulho, uso do elevador de serviço, descarte de entulho e cadastro dos profissionais. Muitos exigem a comunicação prévia da obra com a descrição dos serviços e, quando há intervenção em elementos que afetam a estrutura ou as instalações do prédio, a responsabilidade técnica de um profissional habilitado. Consulte a administração antes de fechar o cronograma.</p>
<h2>Proteção do que fica</h2>
<p>Pisos que serão mantidos, esquadrias, bancadas e móveis precisam de proteção antes de qualquer serviço. Papelão, lona e fita adequada custam pouco perto do valor de um piso de madeira riscado ou de uma pedra manchada de tinta. Na pintura, essa proteção é parte do serviço, não um extra.</p>
<h2>Imóvel vazio ou com moradores</h2>
<p>Reformar com a família morando no imóvel é possível, mas muda o planejamento: as etapas precisam ser divididas por ambiente, a limpeza é diária e alguns serviços com cheiro forte ou poeira pedem que o cômodo fique isolado. Diga isso logo no pedido de orçamento, porque influencia prazo e método.</p>
<h2>Vistoria e registro do estado atual</h2>
<p>Fotografe o imóvel antes de começar, incluindo as áreas comuns do caminho da obra (hall, elevador, corredor). Esse registro protege você e a equipe em caso de dúvida sobre um dano pré-existente. Uma vistoria técnica também ajuda a identificar infiltrações, fissuras e instalações que precisam de atenção antes do acabamento.</p>
<h2>Decisões que precisam vir antes</h2>
<ul>
<li>Cores e acabamentos de pintura definidos, com amostra aplicada na parede.</li>
<li>Pontos elétricos e de iluminação confirmados.</li>
<li>Materiais de prazo longo já comprados.</li>
<li>Local para guardar material e fazer o corte de peças.</li>
</ul>
<h2>Combine a comunicação</h2>
<p>Defina por onde serão passadas as informações da obra e quem decide em nome do cliente quando surgir uma dúvida. Obras param mais por falta de resposta do que por falta de material.</p>
<p>Na consultoria técnica, a Andrade Renova avalia o imóvel e orienta essas escolhas antes da reforma começar.</p>`,
  },
  {
    slug: "pintura-interna-e-externa",
    titulo: "Pintura interna e externa: o que muda no preparo e na tinta",
    categoria: "Pintura",
    data: "2026-12-08",
    capa: "assets/img/obras/fachada-muro-2",
    capaAlt: "Fachada com muro e aberturas circulares antes da pintura",
    resumo:
      "Sol, chuva e umidade pedem produtos e preparo diferentes. Entenda por que a tinta da sala não serve para o muro.",
    servico: "pintura",
    corpo: `
<p>A diferença entre pintura interna e externa não está só no lugar onde a tinta é aplicada. Está no que a superfície vai enfrentar depois: sol direto, chuva, variação de temperatura, umidade do solo. Por isso o preparo e o produto mudam.</p>
<h2>O que a área externa enfrenta</h2>
<p>Fachadas, muros e portões recebem radiação solar, que desbota as cores e resseca a película de tinta, e chuva, que leva sujeira e favorece fungos e algas em áreas sombreadas. Paredes em contato com o solo ainda podem ter umidade subindo por capilaridade. Uma tinta pensada para ambientes internos não foi formulada para isso e tende a descascar ou manchar antes do tempo.</p>
<h2>Preparo de superfície</h2>
<p>Nas duas situações, o preparo decide a durabilidade. Internamente, o foco é a regularidade: lixar, corrigir imperfeições com massa e deixar a parede lisa para um acabamento uniforme. Externamente, o foco é a aderência e a proteção: remover partes soltas, limpar fungos, tratar fissuras e aplicar fundo adequado antes da tinta.</p>
<h2>Escolha do produto</h2>
<p>Para áreas externas, usam-se produtos indicados pelo fabricante para exteriores, com maior resistência a intempéries. Em madeiras externas, como portões e forros, o verniz precisa ter proteção contra raios solares, ou a madeira escurece e o verniz trinca. Internamente, a escolha passa mais pelo acabamento (fosco, acetinado, semibrilho) e pela facilidade de limpeza de cada ambiente.</p>
<h2>Clima e momento da aplicação</h2>
<p>Pintura externa não deve ser feita sob chuva, com a superfície molhada ou sob sol muito forte, que seca a tinta rápido demais e marca as emendas. Planejar a pintura externa para dias secos faz parte do serviço.</p>
<h2>Na prática</h2>
<ul>
<li>Interna: parede lisa, acabamento uniforme, produto adequado ao uso do cômodo.</li>
<li>Externa: limpeza, tratamento de fissuras e fungos, fundo e tinta para exteriores.</li>
<li>Madeira externa: verniz com proteção solar e manutenção periódica.</li>
</ul>
<p>Em dúvida sobre o que usar na sua fachada, muro ou portão? A Andrade Renova avalia a superfície e indica o preparo certo antes da pintura.</p>`,
  },
  {
    slug: "acabamento-ideal-para-cada-ambiente",
    titulo: "Como escolher o acabamento ideal para cada ambiente",
    categoria: "Acabamentos",
    data: "2026-12-04",
    capa: "assets/img/obras/cozinha-betania-1",
    capaAlt: "Cozinha verde-clara com marcenaria pintada",
    resumo:
      "Fosco, acetinado ou semibrilho? Cozinha, banheiro, sala e quarto têm usos diferentes e pedem acabamentos diferentes.",
    servico: "pintura",
    corpo: `
<p>Escolher a cor costuma tomar todo o tempo da decisão, mas o acabamento da tinta pesa tanto quanto ela no resultado. Ele muda como a luz se espalha, quanto as imperfeições aparecem e como a parede reage à limpeza.</p>
<h2>Os acabamentos mais comuns</h2>
<p><strong>Fosco:</strong> não reflete luz, disfarça pequenas imperfeições e dá um aspecto aveludado. Em compensação, costuma ser menos resistente a esfregar.</p>
<p><strong>Acetinado:</strong> um brilho suave, que facilita a limpeza sem chamar atenção para a parede. É um meio-termo muito usado em áreas de circulação.</p>
<p><strong>Semibrilho e brilhante:</strong> mais resistentes à umidade e à limpeza, mas evidenciam qualquer ondulação da parede. Pedem preparo de superfície muito bem feito.</p>
<h2>Ambiente por ambiente</h2>
<p><strong>Salas e quartos:</strong> o fosco valoriza a iluminação indireta e esconde pequenas marcas. Em casas com crianças, o acetinado ajuda na limpeza.</p>
<p><strong>Cozinhas:</strong> gordura e vapor pedem um acabamento lavável. Em marcenaria pintada, como armários e portas, o acabamento precisa resistir ao toque frequente.</p>
<p><strong>Banheiros e lavabos:</strong> a umidade pede produtos indicados para áreas úmidas e boa ventilação. Tetos de banheiro são os primeiros a mostrar mofo quando a tinta não é adequada.</p>
<p><strong>Corredores e escadas:</strong> são as paredes mais tocadas da casa. Acabamentos laváveis evitam a repintura frequente.</p>
<h2>Molduras, portas e rodapés</h2>
<p>Elementos em relevo, como molduras e boiseries, ficam mais nítidos quando recebem um acabamento levemente diferente da parede ou uma aplicação que cubra os detalhes por igual, sem acúmulo nos cantos. Em obras com muitos relevos, a pintura a pistola ajuda a manter a camada uniforme.</p>
<h2>Teste antes de decidir</h2>
<p>A mesma cor muda com a luz do ambiente. Aplique uma amostra em uma área de pelo menos meio metro quadrado e veja de manhã e à noite antes de fechar a escolha.</p>
<p>Quer ajuda para definir acabamentos? Fale com a Andrade Renova e peça uma avaliação do seu ambiente.</p>`,
  },
  {
    slug: "como-conservar-pintura-e-verniz",
    titulo: "Como conservar pintura, verniz e acabamentos por mais tempo",
    categoria: "Manutenção",
    data: "2026-12-01",
    capa: "assets/img/obras/envernizacao-portao-1",
    capaAlt: "Portão de madeira com verniz renovado",
    resumo:
      "Limpeza certa, atenção a infiltrações e manutenção da madeira externa: hábitos simples que adiam a próxima reforma.",
    servico: "prestacao-de-servicos",
    corpo: `
<p>Uma pintura bem executada dura anos, mas a forma de cuidar dela decide quantos. Alguns hábitos simples evitam manchas, descascamento e repinturas antes da hora.</p>
<h2>Limpeza das paredes</h2>
<p>Espere a tinta curar completamente antes de limpar: o fabricante indica o prazo, que costuma ser de algumas semanas. Depois, use pano macio, água e sabão neutro. Esponjas abrasivas, álcool e produtos com solvente removem a película e deixam marcas brilhantes na parede fosca.</p>
<h2>Fique atento à umidade</h2>
<p>Bolhas, manchas amareladas e mofo quase sempre indicam umidade vinda de outro lugar: infiltração na fachada, vazamento em tubulação, falta de ventilação no banheiro. Pintar por cima sem resolver a causa só adia o problema. Investigue a origem antes de retocar.</p>
<h2>Madeira externa pede manutenção periódica</h2>
<p>Portões, forros e decks de madeira ficam expostos ao sol e à chuva. O verniz perde brilho, fica opaco e começa a trincar. Quando isso acontece, é hora de renovar: lixar levemente e reaplicar antes que a madeira fique desprotegida. Esperar demais obriga a remover todo o verniz antigo, um serviço maior.</p>
<h2>Áreas externas e fachadas</h2>
<ul>
<li>Lave periodicamente para retirar poeira e poluição.</li>
<li>Trate fungos e algas assim que aparecerem, principalmente em áreas sombreadas.</li>
<li>Corrija fissuras pequenas antes que a água entre por elas.</li>
<li>Confira rufos, calhas e pingadeiras, que protegem a pintura da água da chuva.</li>
</ul>
<h2>Guarde a referência da tinta</h2>
<p>Anote marca, linha, cor e acabamento de cada ambiente. Para retoques, a mesma referência evita diferença de tom. Guarde também um pouco da tinta original bem fechada.</p>
<p>Precisa renovar o verniz de um portão ou cuidar da área externa? A Andrade Renova faz serviços pontuais de manutenção com o mesmo padrão das obras completas.</p>`,
  },
  {
    slug: "por-que-contratar-gestao-de-obra",
    titulo: "Por que contratar gestão e coordenação de obra",
    categoria: "Gestão de obras",
    data: "2026-11-27",
    capa: "assets/img/obras/espaco-comercial-1",
    capaAlt: "Equipe em campo com forro em montagem em obra comercial",
    resumo:
      "O que faz quem gerencia uma obra, quando vale a pena e como isso protege prazo, custo e acabamento.",
    servico: "coordenacao-de-obras",
    corpo: `
<p>Em uma reforma com várias equipes, alguém precisa responder a três perguntas todos os dias: quem trabalha hoje, o que precisa estar pronto para amanhã e o que está saindo diferente do combinado. Quando ninguém responde, a obra atrasa e o acabamento sofre. Esse é o papel da gestão e da coordenação de obra.</p>
<h2>Gestão, coordenação e encarregado</h2>
<p><strong>Gestão</strong> é a visão da obra inteira: escopo, cronograma, compras, custos e comunicação com o cliente. <strong>Coordenação</strong> é a sequência das equipes: quem entra quando e o que cada uma precisa receber pronto. O <strong>encarregado</strong> está no canteiro todos os dias, orientando a equipe e conferindo a execução. Em obras menores, as funções se misturam; em obras maiores, cada uma faz diferença.</p>
<h2>Quando vale a pena</h2>
<ul>
<li>Reformas com mais de uma equipe (marcenaria, elétrica, gesso, pintura).</li>
<li>Obras com projeto de arquitetura, que precisa ser executado com fidelidade.</li>
<li>Quando o cliente não pode acompanhar a obra de perto.</li>
<li>Espaços comerciais, em que cada dia parado tem custo.</li>
</ul>
<h2>O que muda na prática</h2>
<p>Com um responsável, os serviços entram na ordem certa e cada etapa é conferida antes da próxima. Isso evita o retrabalho mais caro da obra: desfazer um acabamento pronto para corrigir algo que deveria ter sido visto antes. O cliente passa a receber informações organizadas e decide sobre o que realmente importa.</p>
<h2>Qualidade se confere no caminho</h2>
<p>Acabamento de alto padrão depende de detalhes que ficam escondidos depois: nível do contrapiso, prumo das paredes, preparo antes da pintura. Quem acompanha a obra vê esses pontos no momento certo. Na entrega, já é tarde.</p>
<h2>Parceria com construtoras e arquitetos</h2>
<p>A Andrade Renova trabalha ao lado de construtoras, como a Brooks Construtora, e de escritórios de arquitetura, levando para o canteiro a organização que um projeto bem feito merece.</p>
<p>Tem uma obra para começar? Conte o que você precisa e receba um orçamento sem compromisso.</p>`,
  },
];
