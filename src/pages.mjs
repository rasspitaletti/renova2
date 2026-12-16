/* Conteúdo de cada página. Os textos ficam aqui; os dados em src/data/. */
import { site, waLink } from "./data/site.mjs";
import { servicos } from "./data/servicos.mjs";
import { obras, categorias } from "./data/obras.mjs";
import { posts } from "./data/posts.mjs";
import { page, pic, esc, icon, abs, largest, ratioOf, videoThumb } from "./layout.mjs";

const obraBy = Object.fromEntries(obras.map((o) => [o.slug, o]));
const svcBy = Object.fromEntries(servicos.map((s) => [s.slug, s]));
const sortedPosts = [...posts].sort((a, b) => b.data.localeCompare(a.data));

const dataBR = (iso) =>
  new Date(iso + "T12:00:00").toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
export const readingTime = (html) => Math.max(2, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 200));
const catLabels = (o) => o.categorias.map((c) => categorias[c]).join(" · ");

/* ---------- blocos reutilizados ---------- */

const pageHero = ({ title, lead, img, alt }) => `
    <section class="phero" aria-labelledby="page-title">
      <div class="phero__text wrap">
        <h1 class="phero__title" id="page-title" data-reveal>${title}</h1>
        <p class="phero__lead" data-reveal>${lead}</p>
      </div>
      ${img ? `<figure class="phero__media">${pic(img, { alt, sizes: "100vw", eager: true })}</figure>` : ""}
    </section>`;

const ctaBand = ({ title = "Vamos conversar sobre seu próximo projeto?", text = "Conte o que você precisa e receba um orçamento gratuito e sem compromisso." } = {}) => `
    <section class="cta" aria-labelledby="cta-title">
      ${pic("assets/img/hall-painel-madeira", { cls: "cta__bg", alt: "", sizes: "100vw" })}
      <div class="cta__card" data-reveal>
        <h2 id="cta-title">${title}</h2>
        <p>${text}</p>
        <div class="cta__actions">
          <a class="btn btn--gold" href="/orcamento/">Solicitar orçamento</a>
          <a class="btn btn--dark" href="${waLink()}" target="_blank" rel="noopener">${icon("whatsapp")} WhatsApp</a>
        </div>
      </div>
    </section>`;

const postCard = (p, { big = false, tag = "h3" } = {}) => `
          <article class="pcard${big ? " pcard--big" : ""}" data-reveal>
            <a class="pcard__link" href="/blog/${p.slug}/">
              <figure class="pcard__media">${pic(p.capa, { alt: p.capaAlt, sizes: big ? "(min-width: 900px) 60vw, 100vw" : "(min-width: 900px) 30vw, 100vw" })}</figure>
              <${tag} class="pcard__title">${p.titulo}</${tag}>
              <p class="pcard__meta">${p.categoria} · ${readingTime(p.corpo)} min de leitura</p>
              <p class="pcard__text">${p.resumo}</p>
              <span class="pcard__more">Leia mais</span>
            </a>
          </article>`;

const obraCard = (o, { sizes = "(min-width: 900px) 33vw, 100vw", tag = "h3", href } = {}) => {
  const n = o.fotos.length;
  const inner = `<figure class="ocard__media">${pic(o.capa, { alt: o.fotos[0][1], sizes })}</figure>
            <div class="ocard__text">
              <${tag} class="ocard__title">${o.titulo}</${tag}>
              <p class="ocard__meta">${catLabels(o)}</p>
              <p class="ocard__resumo">${o.resumo}</p>
              <span class="ocard__more">${n} fotos${o.video ? " e vídeo" : ""}</span>
            </div>`;
  return href
    ? `<a class="ocard" href="${href}" data-reveal>${inner}</a>`
    : `<button type="button" class="ocard" data-open-obra="${o.slug}">${inner}</button>`;
};

/* ---------- HOME ---------- */

export function home() {
  const destaques = obras.filter((o) => o.destaque).slice(0, 3);
  const body = `
    <section class="hero" aria-labelledby="hero-title">
      <figure class="hero__media">
        ${pic("assets/img/cabecalho-ferramentas", { alt: "Rolo de pintura, bandeja, trinchas, latas de tinta, nível, trena e capacete sobre lona de proteção", sizes: "100vw", eager: true })}
      </figure>
      <div class="hero__band">
        <h1 class="hero__name" id="hero-title">${site.name}<span class="sr-only">: gestão de obras, coordenação e pintura em São Paulo</span></h1>
        <div class="hero__row">
          <p class="hero__claim">${site.tagline}</p>
          <div class="hero__aside">
            <p>Reformas residenciais e comerciais de alto padrão em São Paulo: gestão e coordenação de obras, consultoria técnica e pintura, do planejamento à entrega.</p>
            <div class="hero__ctas">
              <a class="btn btn--gold" href="/orcamento/">Solicitar orçamento</a>
              <a class="btn btn--line" href="/servicos/">Conheça os serviços</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section intro" aria-labelledby="intro-title">
      <div class="wrap intro__grid">
        <div class="intro__text">
          <h2 class="h-section" id="intro-title" data-reveal>Quem cuida da sua obra</h2>
          <p class="lead" data-reveal>A Andrade Renova atua do planejamento à entrega: coordena equipes, acompanha cada etapa no canteiro e cuida do acabamento até o último detalhe.</p>
          <dl class="facts" data-reveal>
            <div><dt>Atuação</dt><dd>Reformas residenciais e comerciais de alto padrão em São Paulo</dd></div>
            <div><dt>Frentes</dt><dd>Gestão, coordenação, consultoria técnica e pintura</dd></div>
            <div><dt>Parceria</dt><dd>${site.partner}</dd></div>
            <div><dt>Orçamento</dt><dd>Gratuito e sem compromisso</dd></div>
          </dl>
          <a class="link-btn" href="/sobre/" data-reveal>Conheça a Andrade Renova</a>
        </div>
        <figure class="intro__photo" data-reveal>
          ${pic("assets/img/suite-piso-espinha", { alt: "Suíte com piso de madeira em espinha, cabeceira estofada e iluminação indireta", sizes: "(min-width: 900px) 45vw, 100vw" })}
        </figure>
      </div>
    </section>

    <section class="section svc-home" aria-labelledby="svc-title">
      <div class="wrap svc-home__grid">
        <div class="svc-home__head">
          <h2 class="h-section" id="svc-title" data-reveal>Serviços</h2>
          <p class="lead" data-reveal>Seis frentes de trabalho, do comando da obra ao acabamento.</p>
          <figure class="svc-home__photo" data-reveal>${pic("assets/img/obras/molduras-2", { alt: "Pintor aplicando tinta a pistola em parede com boiserie", sizes: "(min-width: 900px) 30vw, 100vw" })}</figure>
        </div>
        <ul class="svc-list">
          ${servicos
            .map(
              (s) => `<li data-reveal>
            <a class="svc-list__item" href="/servicos/#${s.slug}">
              <span class="svc-list__thumb">${pic(s.imagem, { alt: "", sizes: "120px" })}</span>
              <span class="svc-list__name">${s.nome}</span>
              <span class="svc-list__text">${s.curto}</span>
              ${icon("arrow-right", "svc-list__arrow")}
            </a>
          </li>`
            )
            .join("\n          ")}
        </ul>
      </div>
    </section>

    <section class="section featured" aria-labelledby="featured-title">
      <div class="wrap">
        <div class="featured__head">
          <h2 class="h-section" id="featured-title" data-reveal>Obras realizadas</h2>
          <a class="btn btn--line" href="/portfolio/" data-reveal>Ver portfólio completo</a>
        </div>
        <div class="featured__grid">
          ${destaques.map((o, i) => obraCard(o, { href: `/portfolio/#${o.slug}`, sizes: i === 0 ? "(min-width: 900px) 58vw, 100vw" : "(min-width: 900px) 40vw, 100vw" })).join("\n          ")}
        </div>
        <div class="vrow">
          <h3 class="h-sub" data-reveal>Obras em vídeo</h3>
          <div class="vrow__grid">
            ${["apartamento-molduras", "apartamento-marcenaria-adega", "pintura-residencial", "envernizacao-portao"]
              .map((slug) => obraBy[slug])
              .map((o) => `<div data-reveal>${videoThumb({ src: "/" + o.video.src, poster: o.video.poster, caption: o.titulo, label: o.titulo, ratio: 0.5625 })}</div>`)
              .join("\n            ")}
          </div>
        </div>
      </div>
    </section>

    ${quoteBand()}

    <section class="section blog-home" aria-labelledby="blog-title">
      <div class="wrap">
        <div class="featured__head">
          <h2 class="h-section" id="blog-title" data-reveal>Blog</h2>
          <a class="btn btn--line" href="/blog/" data-reveal>Ver todos os artigos</a>
        </div>
        <div class="pgrid">
          ${sortedPosts.slice(0, 3).map((p) => postCard(p)).join("")}
        </div>
      </div>
    </section>

    ${ctaBand()}`;
  return page({
    current: "home",
    headOpts: {
      title: "Andrade Renova | Gestão de obras, coordenação e pintura em São Paulo",
      description: "Reformas residenciais e comerciais de alto padrão em São Paulo: gestão e coordenação de obras, encarregada de obra, consultoria técnica e pintura. Orçamento gratuito.",
      path: "/",
      preload: `<link rel="preload" as="image" href="/assets/img/cabecalho-ferramentas-1600.webp" imagesrcset="/assets/img/cabecalho-ferramentas-800.webp 800w, /assets/img/cabecalho-ferramentas-1024.webp 1024w, /assets/img/cabecalho-ferramentas-1600.webp 1600w" imagesizes="100vw">`,
    },
    body,
  });
}

function quoteBand() {
  return `<section class="section quote" aria-labelledby="quote-title">
      <div class="wrap quote__grid">
        <div class="quote__text">
          <h2 class="h-section" id="quote-title" data-reveal>Orçamento gratuito</h2>
          <p class="lead" data-reveal>Conte o que você precisa, envie fotos do ambiente e receba o retorno da Andrade Renova, sem compromisso.</p>
          <ol class="quote__steps" data-reveal>
            <li><strong>Conte sobre a obra</strong><span>Serviço, tipo de imóvel, metragem e prazo.</span></li>
            <li><strong>Envie fotos</strong><span>Do ambiente atual e, se quiser, referências do resultado.</span></li>
            <li><strong>Receba o contato</strong><span>A equipe avalia e retorna pelo WhatsApp ou e-mail.</span></li>
          </ol>
        </div>
        <div class="quote__pick" data-reveal>
          <h3 class="quote__ask">Qual serviço você precisa?</h3>
          <div class="chips">
            ${servicos.map((s) => `<a class="chip" href="/orcamento/?servico=${s.slug}">${s.nome}</a>`).join("\n            ")}
          </div>
          <a class="btn btn--dark btn--block" href="/orcamento/">Começar meu orçamento</a>
          <a class="quote__wa" href="${waLink("Olá, Andrade Renova! Gostaria de solicitar um orçamento.")}" target="_blank" rel="noopener">${icon("whatsapp")} Prefere conversar? Chame no WhatsApp</a>
        </div>
      </div>
    </section>`;
}

/* ---------- SOBRE ---------- */

export function sobre() {
  const como = [
    ["Organização e planejamento", "Escopo, etapas e materiais definidos antes de começar, para a obra seguir um roteiro claro.", "assets/img/sala-jantar-integrada", "Sala de jantar integrada com mesa de madeira maciça"],
    ["Coordenação e acompanhamento", "Presença no canteiro e comunicação com o cliente em cada fase, do início à entrega.", "assets/img/obras/espaco-comercial-4", "Espaço comercial concluído"],
    ["Compromisso com a qualidade", "Atenção ao acabamento: arestas, encontros de materiais, pintura uniforme e ambiente limpo.", "assets/img/lavabo-espelho-organico", "Lavabo com espelho orgânico e bancada de pedra verde"],
    ["Responsabilidade na execução", "Cada serviço feito com o preparo correto, para que o resultado dure além do dia da entrega.", "assets/img/obras/molduras-6", "Corredor com piso protegido durante a pintura"],
    ["Consultoria e orientação técnica", "Orientação sobre soluções e materiais, com a experiência de quem trabalha ao lado de construtoras.", "assets/img/obras/fachada-muro-1", "Avaliação em campo antes da pintura da fachada"],
  ];
  const body = `${pageHero({
    title: "Sobre a Andrade Renova",
    lead: "Uma empresa de reformas e acabamentos que acompanha a obra de perto, do planejamento à entrega.",
    img: "assets/img/hall-painel-madeira",
    alt: "Hall com painéis de madeira do piso ao teto em obra entregue",
  })}

    <section class="section story" aria-labelledby="story-title">
      <div class="wrap story__grid">
        <h2 class="h-section" id="story-title" data-reveal>Quem cuida da sua obra</h2>
        <div class="story__text" data-reveal>
          <p>A Andrade Renova nasceu para resolver um problema comum em reformas: muitas equipes, pouca coordenação e um acabamento que fica abaixo do que foi combinado. Por isso a empresa atua do planejamento à entrega, coordenando equipes, acompanhando cada etapa no canteiro e cuidando do acabamento até o último detalhe.</p>
          <p>O trabalho reúne gestão e coordenação de obras, a presença de um encarregado no dia a dia, consultoria técnica para as decisões de material e método, e a execução da pintura, das molduras às fachadas. São obras residenciais e comerciais de alto padrão em São Paulo, muitas delas com projeto de arquitetura e marcenaria sob medida.</p>
          <p>O atendimento é personalizado: cada obra começa com uma conversa sobre o que o cliente precisa e termina com o espaço entregue limpo, organizado e pronto para usar.</p>
        </div>
      </div>
    </section>

    <section class="section partner" aria-labelledby="partner-title">
      <div class="wrap partner__grid">
        <figure class="partner__photo" data-reveal>${pic("assets/img/evento-brooks-10-anos", { alt: "Equipe da Andrade Renova no evento de 10 anos da Brooks Construtora", sizes: "(min-width: 900px) 40vw, 100vw" })}</figure>
        <div class="partner__text">
          <h2 class="h-sub" id="partner-title" data-reveal>Parceria com a ${site.partner}</h2>
          <p data-reveal>A Andrade Renova trabalha ao lado de construtoras e escritórios de arquitetura. Com a ${site.partner}, a relação é de parceria e confiança, celebrada no evento de 10 anos da construtora.</p>
        </div>
      </div>
    </section>

    <section class="section values" aria-labelledby="values-title">
      <div class="wrap values__grid">
        <div class="values__sticky">
          <figure class="values__photo">${pic(como[0][2], { alt: como[0][3], sizes: "(min-width: 900px) 45vw, 100vw", attrs: "data-value-img" })}</figure>
        </div>
        <div class="values__content">
          <h2 class="h-section" id="values-title" data-reveal>Como trabalhamos</h2>
          <ul class="values__list" data-values>
            ${como
              .map(
                ([t, d, img, alt], i) => `<li${i === 0 ? ' class="is-active"' : ""} data-img="${largest(img)}" data-alt="${esc(alt)}">
              <button type="button" aria-expanded="${i === 0}"><span>${t}</span><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg></button>
              <p>${d}</p>
            </li>`
              )
              .join("\n            ")}
          </ul>
        </div>
      </div>
    </section>

    <section class="section pillars" aria-labelledby="pillars-title">
      <div class="wrap">
        <h2 class="h-section" id="pillars-title" data-reveal>Valores e diferenciais</h2>
        <div class="pillars__grid">
          <div data-reveal><h3>Compromisso</h3><p>Prazo e escopo combinados são tratados como palavra dada.</p></div>
          <div data-reveal><h3>Organização</h3><p>Etapas na ordem certa, canteiro limpo e informação clara para o cliente.</p></div>
          <div data-reveal><h3>Acabamentos finos</h3><p>Preparo de superfície, encontros limpos e pintura uniforme.</p></div>
          <div data-reveal><h3>Profissionais experientes</h3><p>Equipe que conhece obras de alto padrão e trabalha com cuidado em imóveis habitados.</p></div>
          <div data-reveal><h3>Atendimento personalizado</h3><p>Cada obra começa com uma conversa sobre o que o cliente realmente precisa.</p></div>
          <div data-reveal><h3>Orçamento gratuito</h3><p>Avaliação sem compromisso, com retorno pelo WhatsApp ou e-mail.</p></div>
        </div>
      </div>
    </section>

    <section class="section strip" aria-labelledby="strip-title">
      <div class="wrap featured__head">
        <h2 class="h-sub" id="strip-title" data-reveal>Trabalhos realizados</h2>
        <a class="link-btn" href="/portfolio/">Ver portfólio</a>
      </div>
      <ul class="strip__row" tabindex="0" aria-label="Fotos de obras realizadas, role para os lados">
        ${["assets/img/obras/cozinha-betania-1", "assets/img/lavabo-espelho-organico", "assets/img/obras/molduras-4", "assets/img/quarto-bebe-marcenaria", "assets/img/obras/marcenaria-adega-1", "assets/img/banheiro-suite-cinza", "assets/img/obras/pintura-residencial-3"]
          .map((b) => `<li>${pic(b, { alt: obras.flatMap((o) => o.fotos).find((f) => f[0] === b)?.[1] || "", sizes: "(min-width: 760px) 26vw, 70vw" })}</li>`)
          .join("\n        ")}
      </ul>
    </section>

    ${ctaBand()}`;
  return page({
    current: "sobre",
    headOpts: { title: "Sobre", description: "Conheça a Andrade Renova: reformas residenciais e comerciais de alto padrão em São Paulo, com gestão, coordenação, consultoria técnica e pintura do planejamento à entrega.", path: "/sobre/", image: largest("assets/img/hall-painel-madeira") },
    body,
  });
}

/* ---------- SERVIÇOS ---------- */

export function servicosPage() {
  const blocks = servicos
    .map(
      (s, i) => `
    <section class="svc${i % 2 ? " svc--flip" : ""}" id="${s.slug}" aria-labelledby="svc-${s.slug}">
      <div class="wrap svc__grid">
        <figure class="svc__media" data-reveal>${pic(s.imagem, { alt: s.alt, sizes: "(min-width: 900px) 46vw, 100vw" })}</figure>
        <div class="svc__body">
          <h2 class="h-sub" id="svc-${s.slug}" data-reveal>${s.nome}</h2>
          <p class="svc__desc" data-reveal>${s.descricao}</p>
          <div class="svc__cols" data-reveal>
            <div><h3>Características</h3><ul class="ticks">${s.caracteristicas.map((c) => `<li>${icon("check")}${c}</li>`).join("")}</ul></div>
            <div><h3>Aplicações</h3><ul class="ticks">${s.aplicacoes.map((c) => `<li>${icon("check")}${c}</li>`).join("")}</ul>
              <h3>Benefícios</h3><ul class="ticks">${s.beneficios.map((c) => `<li>${icon("check")}${c}</li>`).join("")}</ul></div>
          </div>
          <div class="svc__examples" data-reveal>
            <h3>Exemplos de trabalhos</h3>
            <ul>${s.obras
              .map((slug) => obraBy[slug])
              .map((o) => `<li><a href="/portfolio/#${o.slug}">${pic(o.capa, { alt: "", sizes: "160px" })}<span>${o.titulo}</span></a></li>`)
              .join("")}</ul>
          </div>
          <a class="btn btn--gold" href="/orcamento/?servico=${s.slug}" data-reveal>Solicitar orçamento de ${s.nome.toLowerCase()}</a>
        </div>
      </div>
    </section>`
    )
    .join("");
  const body = `${pageHero({ title: "Serviços", lead: "Do comando da obra ao acabamento: escolha o serviço e solicite um orçamento gratuito." })}
    <nav class="wrap svc-index" aria-label="Serviços nesta página">
      ${servicos.map((s) => `<a class="chip" href="#${s.slug}">${s.nome}</a>`).join("\n      ")}
    </nav>
    ${blocks}
    ${ctaBand({ title: "Não encontrou o serviço que procura?", text: "Descreva sua necessidade no formulário de orçamento ou fale direto pelo WhatsApp." })}`;
  return page({
    current: "servicos",
    headOpts: {
      title: "Serviços de gestão de obras e pintura em São Paulo",
      description: "Pintura residencial e comercial, gestão e coordenação de obras, encarregada de obra, consultoria técnica e serviços de manutenção em São Paulo. Orçamento gratuito.",
      path: "/servicos/",
      image: largest("assets/img/obras/molduras-3"),
      ld: [
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: servicos.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "Service", name: s.nome, description: s.descricao, provider: { "@id": abs("/#empresa") }, areaServed: "São Paulo", url: abs(`/servicos/#${s.slug}`) },
          })),
        },
      ],
    },
    body,
  });
}

/* ---------- PORTFÓLIO ---------- */

export function portfolio() {
  const used = Object.keys(categorias).filter((c) => obras.some((o) => o.categorias.includes(c)));
  const data = obras.map((o) => ({
    slug: o.slug,
    titulo: o.titulo,
    categorias: catLabels(o),
    servico: o.servico,
    servicoSlug: o.servicos[0],
    descricao: o.descricao,
    itens: [
      ...o.fotos.map(([b, alt]) => ({ tipo: "foto", src: largest(b), alt, r: ratioOf(b) })),
      ...(o.video ? [{ tipo: "video", src: "/" + o.video.src, poster: "/" + o.video.poster, alt: `Vídeo: ${o.titulo}`, r: o.video.ratio }] : []),
    ],
  }));
  const body = `${pageHero({ title: "Portfólio", lead: `${obras.length} obras reais da Andrade Renova, em São Paulo. Toque em uma obra para ver todas as fotos e o vídeo.` })}
    <section class="section section--tight work" aria-label="Obras">
      <div class="wrap">
        <div class="filters" role="group" aria-label="Filtrar obras por categoria">
          <button type="button" class="chip is-active" aria-pressed="true" data-filter="todas">Todas <span>${obras.length}</span></button>
          ${used.map((c) => `<button type="button" class="chip" aria-pressed="false" data-filter="${c}">${categorias[c]} <span>${obras.filter((o) => o.categorias.includes(c)).length}</span></button>`).join("\n          ")}
        </div>
        <p class="sr-only" role="status" data-filter-status></p>
        <div class="work__grid" data-work-list>
          ${obras.map((o) => `<div class="work__item" data-category="${o.categorias.join(" ")}" id="${o.slug}" data-reveal>${obraCard(o, { tag: "h2" })}</div>`).join("\n          ")}
        </div>
      </div>
    </section>

    <section class="section steps" aria-labelledby="etapas-title">
      <div class="wrap steps__grid">
        <div class="steps__text">
          <h2 class="h-section" id="etapas-title" data-reveal>Acompanhe uma obra</h2>
          <p class="lead" data-reveal>Arraste para percorrer o registro real de um espaço comercial, do time em campo à obra concluída.</p>
          <ol class="steps__stages" data-stages>
            <li data-stage="0" class="is-on"><strong>Time em campo</strong><span>Estrutura, drywall e forro em montagem.</span></li>
            <li data-stage="1"><strong>Estratégia com o cliente</strong><span>Alinhamento das decisões no próprio local.</span></li>
            <li data-stage="2"><strong>Fase de finalização</strong><span>Massa, pintura de teto e paredes.</span></li>
            <li data-stage="3"><strong>Obra concluída</strong><span>Espaço entregue, pronto para a próxima etapa do cliente.</span></li>
          </ol>
        </div>
        <div class="steps__stage">
          <div class="steps__frame">
            <video muted playsinline preload="metadata" poster="/assets/video/obra-comercial-etapas.webp" data-scrub-video width="540" height="960" aria-label="Vídeo da obra comercial, controlado pelo controle deslizante">
              <source src="/assets/video/obra-comercial-etapas-480.mp4" type="video/mp4" media="(max-width: 760px)">
              <source src="/assets/video/obra-comercial-etapas.mp4" type="video/mp4">
            </video>
          </div>
          <label class="scrub"><span class="sr-only">Progresso da obra</span>
            <input type="range" min="0" max="1000" value="0" step="1" data-scrub aria-valuetext="Time em campo">
          </label>
          <div class="scrub__legend" aria-hidden="true"><span>Início</span><span>Entrega</span></div>
        </div>
      </div>
    </section>

    ${ctaBand({ title: "Quer um resultado assim na sua obra?" })}

    <dialog class="viewer" data-viewer aria-labelledby="viewer-title">
      <div class="viewer__stage" data-viewer-stage></div>
      <div class="viewer__bar">
        <button type="button" class="round-btn" data-viewer-prev aria-label="Foto anterior">${icon("arrow-left")}</button>
        <p class="viewer__count" data-viewer-count aria-live="polite"></p>
        <button type="button" class="round-btn" data-viewer-next aria-label="Próxima foto">${icon("arrow-right")}</button>
        <button type="button" class="round-btn" data-viewer-full aria-label="Tela cheia">${icon("expand")}</button>
      </div>
      <aside class="viewer__info">
        <p class="viewer__cat" data-viewer-cat></p>
        <h2 class="viewer__title" id="viewer-title" data-viewer-title></h2>
        <p class="viewer__svc" data-viewer-svc></p>
        <p class="viewer__desc" data-viewer-desc></p>
        <a class="btn btn--gold btn--block" data-viewer-cta href="/orcamento/">Solicitar orçamento semelhante</a>
        <ul class="viewer__thumbs" data-viewer-thumbs aria-label="Fotos desta obra"></ul>
      </aside>
      <button type="button" class="round-btn viewer__close" data-viewer-close aria-label="Fechar">${icon("close")}</button>
    </dialog>
    <script type="application/json" id="obras-data">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
  return page({
    current: "portfolio",
    headOpts: {
      title: "Portfólio de obras",
      description: "Obras reais da Andrade Renova em São Paulo: apartamentos de alto padrão, cozinhas, molduras, espaços comerciais, fachadas e envernização. Veja fotos e vídeos.",
      path: "/portfolio/",
      image: largest("assets/img/obras/cozinha-betania-1"),
    },
    body,
  });
}

/* ---------- BLOG ---------- */

export function blogIndex() {
  const [first, ...rest] = sortedPosts;
  const cats = [...new Set(sortedPosts.map((p) => p.categoria))];
  const body = `${pageHero({ title: "Blog", lead: "Orientações práticas sobre reforma, pintura, acabamentos e gestão de obras." })}
    <section class="section section--tight" aria-label="Artigos">
      <div class="wrap">
        <div class="filters" role="group" aria-label="Filtrar artigos por categoria">
          <button type="button" class="chip is-active" aria-pressed="true" data-post-filter="todas">Todos</button>
          ${cats.map((c) => `<button type="button" class="chip" aria-pressed="false" data-post-filter="${esc(c)}">${c}</button>`).join("\n          ")}
        </div>
        <div class="pgrid pgrid--index" data-post-list>
          ${[first, ...rest].map((p, i) => postCard(p, { big: i === 0, tag: "h2" }).replace('<article class="pcard', `<article data-cat="${esc(p.categoria)}" class="pcard`)).join("")}
        </div>
      </div>
    </section>
    ${ctaBand()}`;
  return page({
    current: "blog",
    headOpts: {
      title: "Blog sobre reformas, pintura e acabamentos",
      description: "Artigos da Andrade Renova sobre planejamento de reforma, pintura interna e externa, escolha de acabamentos, conservação e gestão de obras.",
      path: "/blog/",
      ld: [{ "@context": "https://schema.org", "@type": "Blog", name: "Blog da Andrade Renova", url: abs("/blog/"), publisher: { "@id": abs("/#empresa") } }],
    },
    body,
  });
}

export function postPage(p) {
  const related = sortedPosts
    .filter((x) => x.slug !== p.slug)
    .sort((a, b) => (b.categoria === p.categoria) - (a.categoria === p.categoria))
    .slice(0, 3);
  const svc = svcBy[p.servico];
  const body = `
    <article class="post">
      <header class="post__head wrap">
        <h1 class="post__title">${p.titulo}</h1>
        <p class="post__meta"><a href="/blog/">Blog</a> · ${p.categoria} · <time datetime="${p.data}">${dataBR(p.data)}</time> · ${readingTime(p.corpo)} min de leitura</p>
        <p class="post__lead">${p.resumo}</p>
      </header>
      <figure class="post__cover wrap">${pic(p.capa, { alt: p.capaAlt, sizes: "(min-width: 1100px) 1000px, 100vw", eager: true })}</figure>
      <div class="post__body wrap">
        <div class="prose">${p.corpo}</div>
        <aside class="post__aside">
          <h2>${svc ? svc.nome : "Orçamento"}</h2>
          <p>${svc ? svc.curto : ""}</p>
          <a class="btn btn--gold btn--block" href="/orcamento/?servico=${p.servico}">Solicitar orçamento</a>
          <a class="link-btn" href="/servicos/#${p.servico}">Ver detalhes do serviço</a>
        </aside>
      </div>
    </article>
    <section class="section related" aria-labelledby="related-title">
      <div class="wrap">
        <h2 class="h-sub" id="related-title">Leia também</h2>
        <div class="pgrid">${related.map((r) => postCard(r)).join("")}</div>
      </div>
    </section>
    ${ctaBand()}`;
  return page({
    current: "blog",
    headOpts: {
      title: p.titulo,
      description: p.resumo,
      path: `/blog/${p.slug}/`,
      type: "article",
      image: largest(p.capa),
      ld: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.titulo,
          description: p.resumo,
          datePublished: p.data,
          image: abs(largest(p.capa)),
          author: { "@type": "Organization", name: site.name },
          publisher: { "@id": abs("/#empresa") },
          mainEntityOfPage: abs(`/blog/${p.slug}/`),
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Blog", item: abs("/blog/") },
            { "@type": "ListItem", position: 2, name: p.titulo, item: abs(`/blog/${p.slug}/`) },
          ],
        },
      ],
    },
    body,
  });
}

/* ---------- CONTATO ---------- */

const consent = (id) => `<label class="check"><input type="checkbox" name="consentimento" id="${id}" required>
              <span>Concordo com o uso dos meus dados para receber o retorno da Andrade Renova, conforme a <a href="/privacidade/" target="_blank">política de privacidade</a>.</span></label>`;
const honeypot = `<div class="hp" aria-hidden="true"><label>Não preencha este campo<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>`;

export function contato() {
  const body = `${pageHero({ title: "Contato", lead: "Fale com a Andrade Renova pelo canal que preferir. Para pedir um orçamento, use o formulário de orçamento." })}
    <section class="section section--tight contact" aria-label="Canais de contato e formulário">
      <div class="wrap contact__grid">
        <div class="contact__info">
          <ul class="channels">
            <li><a href="${waLink()}" target="_blank" rel="noopener">${icon("whatsapp")}<span><strong>WhatsApp</strong>${site.phoneDisplay}</span></a></li>
            <li><a href="tel:+${site.whatsapp}"><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1Z"/></svg><span><strong>Telefone</strong>${site.phoneDisplay}</span></a></li>
            ${site.email ? `<li><a href="mailto:${site.email}"><span><strong>E-mail</strong>${site.email}</span></a></li>` : ""}
            <li><a href="${site.instagram}" target="_blank" rel="noopener">${icon("instagram")}<span><strong>Instagram</strong>${site.instagramHandle}</span></a></li>
            <li><div><svg aria-hidden="true" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg><span><strong>Região de atendimento</strong>${site.regionLong}</span></div></li>
            ${site.hours ? `<li><div><span><strong>Horário</strong>${site.hours}</span></div></li>` : ""}
          </ul>
          <div class="contact__quote">
            <h2 class="h-sub">Precisa de um orçamento?</h2>
            <p>O formulário de orçamento aceita fotos do ambiente e já chega organizado para a equipe.</p>
            <a class="btn btn--gold" href="/orcamento/">Solicitar orçamento</a>
          </div>
          <figure class="contact__photo">${pic("assets/img/obras/cozinha-betania-3", { alt: "Ilha de cozinha com bancada branca em obra da Andrade Renova", sizes: "(min-width: 900px) 40vw, 100vw" })}</figure>
        </div>
        <form class="form card-form" data-form="contato" action="/api/contato" method="post" novalidate>
          <h2 class="h-sub">Envie uma mensagem</h2>
          <div class="field"><label for="c-nome">Nome completo *</label><input id="c-nome" name="nome" autocomplete="name" required maxlength="120"></div>
          <div class="field-row">
            <div class="field"><label for="c-whats">WhatsApp *</label><input id="c-whats" name="whatsapp" type="tel" inputmode="tel" autocomplete="tel-national" required data-mask="phone" placeholder="(11) 90000-0000"></div>
            <div class="field"><label for="c-email">E-mail *</label><input id="c-email" name="email" type="email" autocomplete="email" required maxlength="160"></div>
          </div>
          <div class="field"><label for="c-assunto">Assunto</label><input id="c-assunto" name="assunto" maxlength="140"></div>
          <div class="field"><label for="c-msg">Mensagem *</label><textarea id="c-msg" name="mensagem" rows="5" required minlength="10" maxlength="3000"></textarea></div>
          ${consent("c-consent")}
          ${honeypot}
          <input type="hidden" name="t" data-started>
          <button class="btn btn--gold btn--block" type="submit" data-submit><span>Enviar mensagem</span></button>
          <div class="form__status" data-status role="status" aria-live="polite"></div>
        </form>
      </div>
    </section>`;
  return page({
    current: "contato",
    headOpts: {
      title: "Contato",
      description: `Fale com a Andrade Renova: WhatsApp ${site.phoneDisplay}, Instagram ${site.instagramHandle} e formulário de contato. Atendimento em São Paulo.`,
      path: "/contato/",
    },
    body,
    scripts: `<script src="/assets/js/forms.js" defer></script>`,
  });
}

/* ---------- ORÇAMENTO ---------- */

const UF = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");
const radioChips = (name, opts, required = true) =>
  `<div class="chips chips--input">${opts.map((o, i) => `<label class="chip"><input type="radio" name="${name}" value="${esc(o)}"${required && i === 0 ? " required" : ""}><span>${o}</span></label>`).join("")}</div>`;

export function orcamento() {
  const body = `
    <section class="quote-page" aria-labelledby="page-title">
      <div class="wrap quote-page__grid">
        <aside class="quote-page__aside">
          <h1 class="phero__title" id="page-title">Solicitar orçamento</h1>
          <p class="phero__lead">Orçamento gratuito e sem compromisso. Preencha em três passos e, se puder, envie fotos do ambiente.</p>
          <ul class="quote-page__facts">
            <li>${site.regionLong}</li>
            <li><a href="tel:+${site.whatsapp}">${site.phoneDisplay}</a></li>
          </ul>
          <a class="btn btn--wa" href="${waLink("Olá, Andrade Renova! Gostaria de solicitar um orçamento.")}" target="_blank" rel="noopener">${icon("whatsapp")} Enviar mensagem por WhatsApp</a>
          <figure class="quote-page__photo">${pic("assets/img/obras/molduras-4", { alt: "Sala com molduras pintadas e janela ampla", sizes: "(min-width: 900px) 30vw, 100vw" })}</figure>
        </aside>

        <form class="form wizard" data-form="orcamento" action="/api/orcamento" method="post" novalidate>
          <ol class="wizard__progress" aria-label="Etapas do formulário">
            <li class="is-current" data-progress="0"><span>Serviço</span></li>
            <li data-progress="1"><span>Detalhes</span></li>
            <li data-progress="2"><span>Seus dados</span></li>
          </ol>

          <fieldset class="wizard__step" data-step="0">
            <legend class="h-sub">O que você precisa?</legend>
            <div class="field">
              <p class="field__label" id="lbl-servicos">Tipo de serviço * <small>(pode marcar mais de um)</small></p>
              <div class="chips chips--input" role="group" aria-labelledby="lbl-servicos" data-group-required="servicos">
                ${servicos.map((s) => `<label class="chip"><input type="checkbox" name="servicos" value="${s.slug}" data-label="${esc(s.nome)}"><span>${s.nome}</span></label>`).join("\n                ")}
              </div>
            </div>
            <div class="field"><p class="field__label" id="lbl-imovel">Tipo de imóvel *</p><div role="radiogroup" aria-labelledby="lbl-imovel">${radioChips("imovel", ["Apartamento", "Casa", "Comercial", "Condomínio", "Outro"])}</div></div>
            <div class="field"><p class="field__label" id="lbl-ambiente">Ambiente *</p><div role="radiogroup" aria-labelledby="lbl-ambiente">${radioChips("ambiente", ["Interno", "Externo", "Interno e externo"])}</div></div>
            <div class="field"><p class="field__label" id="lbl-situacao">Situação do imóvel</p><div role="radiogroup" aria-labelledby="lbl-situacao">${radioChips("situacao", ["Vazio", "Com moradores", "Em construção"], false)}</div></div>
            <div class="wizard__nav"><span></span><button type="button" class="btn btn--gold" data-next>Continuar</button></div>
          </fieldset>

          <fieldset class="wizard__step" data-step="1" hidden>
            <legend class="h-sub">Detalhes da obra</legend>
            <div class="field-row">
              <div class="field"><label for="o-metragem">Metragem aproximada (m²)</label><input id="o-metragem" name="metragem" type="number" inputmode="numeric" min="1" max="100000" placeholder="Ex.: 80"></div>
              <div class="field"><p class="field__label" id="lbl-prazo">Prazo desejado *</p><div role="radiogroup" aria-labelledby="lbl-prazo">${radioChips("prazo", ["O quanto antes", "Até 30 dias", "1 a 3 meses", "Ainda planejando"])}</div></div>
            </div>
            <div class="field"><label for="o-desc">Descreva o projeto *</label><textarea id="o-desc" name="descricao" rows="5" required minlength="15" maxlength="4000" placeholder="Ex.: pintura de sala e dois quartos, paredes com algumas fissuras, apartamento com moradores."></textarea></div>
            <div class="field-row">
              <div class="field upload" data-upload="fotos">
                <p class="field__label">Fotos do ambiente</p>
                <label class="upload__drop">${icon("upload")}<span>Adicionar fotos</span><input type="file" accept="image/jpeg,image/png,image/webp,image/heic" multiple data-files="fotos"></label>
                <ul class="upload__list" data-list="fotos"></ul>
              </div>
              <div class="field upload" data-upload="referencias">
                <p class="field__label">Imagens de referência</p>
                <label class="upload__drop">${icon("upload")}<span>Adicionar referências</span><input type="file" accept="image/jpeg,image/png,image/webp,image/heic" multiple data-files="referencias"></label>
                <ul class="upload__list" data-list="referencias"></ul>
              </div>
            </div>
            <p class="field__hint">Até 6 imagens no total (JPG, PNG ou WebP). As fotos são reduzidas antes do envio.</p>
            <div class="wizard__nav"><button type="button" class="btn btn--line" data-prev>Voltar</button><button type="button" class="btn btn--gold" data-next>Continuar</button></div>
          </fieldset>

          <fieldset class="wizard__step" data-step="2" hidden>
            <legend class="h-sub">Seus dados</legend>
            <div class="field"><label for="o-nome">Nome completo *</label><input id="o-nome" name="nome" autocomplete="name" required maxlength="120"></div>
            <div class="field-row">
              <div class="field"><label for="o-whats">WhatsApp *</label><input id="o-whats" name="whatsapp" type="tel" inputmode="tel" autocomplete="tel-national" required data-mask="phone" placeholder="(11) 90000-0000"></div>
              <div class="field"><label for="o-email">E-mail *</label><input id="o-email" name="email" type="email" autocomplete="email" required maxlength="160"></div>
            </div>
            <div class="field-row field-row--city">
              <div class="field"><label for="o-cidade">Cidade *</label><input id="o-cidade" name="cidade" autocomplete="address-level2" required maxlength="80" value="São Paulo"></div>
              <div class="field"><label for="o-uf">Estado *</label><select id="o-uf" name="estado" required autocomplete="address-level1">${UF.map((u) => `<option${u === "SP" ? " selected" : ""}>${u}</option>`).join("")}</select></div>
            </div>
            ${consent("o-consent")}
            ${honeypot}
            <input type="hidden" name="t" data-started>
            <input type="hidden" name="obra" data-obra>
            <div class="wizard__nav"><button type="button" class="btn btn--line" data-prev>Voltar</button><button class="btn btn--gold" type="submit" data-submit><span>Solicitar orçamento</span></button></div>
            <button type="button" class="quote__wa" data-send-wa>${icon("whatsapp")} Prefiro enviar este pedido pelo WhatsApp</button>
          </fieldset>
          <div class="form__status" data-status role="status" aria-live="polite"></div>
        </form>
      </div>
    </section>`;
  return page({
    current: "orcamento",
    headOpts: {
      title: "Solicitar orçamento gratuito",
      description: "Peça um orçamento gratuito para pintura, gestão ou coordenação de obra em São Paulo. Envie fotos do ambiente e receba o retorno da Andrade Renova.",
      path: "/orcamento/",
    },
    body,
    scripts: `<script src="/assets/js/forms.js" defer></script>`,
  });
}

/* ---------- PRIVACIDADE e 404 ---------- */

export function privacidade() {
  const body = `${pageHero({ title: "Privacidade", lead: "Como a Andrade Renova trata os dados enviados pelos formulários do site." })}
    <section class="section section--tight"><div class="wrap prose prose--page">
      <h2>Quais dados recebemos</h2>
      <p>Nos formulários de orçamento e de contato pedimos nome, WhatsApp, e-mail, cidade e estado, além das informações e imagens que você decide enviar sobre a obra.</p>
      <h2>Para que usamos</h2>
      <p>Os dados servem apenas para avaliar o seu pedido e responder pelo canal que você informou. Não vendemos nem compartilhamos seus dados com terceiros para fins de marketing.</p>
      <h2>Como os dados são enviados</h2>
      <p>O pedido é enviado por conexão segura e chega por e-mail à equipe da Andrade Renova. O site não guarda os dados em banco de dados próprio. As imagens anexadas seguem junto com o e-mail.</p>
      <h2>Seus direitos</h2>
      <p>Você pode pedir a qualquer momento a correção ou a exclusão dos seus dados, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018), pelo WhatsApp ${site.phoneDisplay}.</p>
    </div></section>`;
  return page({ current: "privacidade", headOpts: { title: "Política de privacidade", description: "Como a Andrade Renova trata os dados enviados pelos formulários do site.", path: "/privacidade/" }, body });
}

export function notFound() {
  const body = `${pageHero({ title: "Página não encontrada", lead: "O endereço pode ter mudado. Veja os serviços, o portfólio ou fale com a Andrade Renova." })}
    <section class="section section--tight"><div class="wrap chips">
      <a class="chip" href="/">Home</a><a class="chip" href="/servicos/">Serviços</a><a class="chip" href="/portfolio/">Portfólio</a><a class="chip" href="/orcamento/">Solicitar orçamento</a>
    </div></section>`;
  return page({ current: "404", headOpts: { title: "Página não encontrada", description: "Página não encontrada.", path: "/404" }, body }).replace("<head>", '<head>\n  <meta name="robots" content="noindex">');
}

export { posts, sortedPosts };
