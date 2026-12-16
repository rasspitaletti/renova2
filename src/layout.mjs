/* Partes compartilhadas por todas as páginas: <head>, cabeçalho, rodapé e ícones. */
import { readFileSync } from "node:fs";
import { site, nav, waLink } from "./data/site.mjs";
import { servicos } from "./data/servicos.mjs";

const manifest = JSON.parse(readFileSync(new URL("./data/imagens.json", import.meta.url), "utf8"));

/** Versão dos arquivos CSS/JS: muda a cada build e evita que o navegador use uma cópia antiga. */
export const V = Date.now().toString(36);

export const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const abs = (path) => site.url + path;

/** Imagem responsiva a partir do manifesto (src/data/imagens.json). */
export function pic(base, { alt = "", sizes = "100vw", cls = "", eager = false, attrs = "" } = {}) {
  const m = manifest[base];
  if (!m) throw new Error(`Imagem sem versão otimizada: ${base}`);
  const file = (w) => (m.single ? `/${base}.webp` : `/${base}-${w}.webp`);
  const ws = m.widths;
  const mid = ws.find((w) => w >= 800) || ws[ws.length - 1];
  const w = mid;
  const h = Math.round(w / m.ratio);
  const srcset = m.single ? "" : ` srcset="${ws.map((x) => `${file(x)} ${x}w`).join(", ")}" sizes="${sizes}"`;
  const load = eager ? ` fetchpriority="high"` : ` loading="lazy" decoding="async"`;
  return `<img${cls ? ` class="${cls}"` : ""} src="${file(w)}"${srcset} width="${w}" height="${h}"${load} alt="${esc(alt)}"${attrs ? " " + attrs : ""}>`;
}

/** Endereço da maior versão de uma imagem (para Open Graph, JSON e galerias). */
export function largest(base) {
  const m = manifest[base];
  if (!m) throw new Error(`Imagem sem versão otimizada: ${base}`);
  return m.single ? `/${base}.webp` : `/${base}-${m.widths[m.widths.length - 1]}.webp`;
}
export const ratioOf = (base) => manifest[base].ratio;

export const icon = (id, cls = "") => `<svg${cls ? ` class="${cls}"` : ""} aria-hidden="true" viewBox="0 0 24 24"><use href="#i-${id}"/></svg>`;

const orgLd = () => ({
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": abs("/#empresa"),
  name: site.name,
  url: abs("/"),
  description: site.description,
  slogan: site.tagline,
  image: abs("/assets/img/og-andrade-renova.jpg"),
  logo: abs("/assets/img/logo-andrade-renova.png"),
  telephone: "+" + site.whatsapp,
  areaServed: site.areaServed.map((n) => ({ "@type": "City", name: n })),
  address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressRegion: "SP", addressCountry: "BR" },
  sameAs: [site.instagram],
  knowsAbout: servicos.map((s) => s.nome),
});

export function head({ title, description, path, image = "/assets/img/og-andrade-renova.jpg", type = "website", ld = [], preload = "" }) {
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;
  const lds = [orgLd(), ...ld].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n  ");
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#0e0d0b">
  <link rel="canonical" href="${abs(path)}">
  <meta property="og:type" content="${type}">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="${site.name}">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${abs(path)}">
  <meta property="og:image" content="${abs(image)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/assets/icons/favicon.ico" sizes="32x32">
  <link rel="icon" type="image/png" href="/assets/icons/icon-192.png" sizes="192x192">
  <link rel="apple-touch-icon" href="/assets/icons/icon-180.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,500;6..96,600&family=Jost:wght@400;500;600&display=swap" rel="stylesheet">
  ${preload}
  <link rel="stylesheet" href="/assets/css/styles.css?v=${V}">
  ${lds}
</head>`;
}

export function header(current) {
  const links = nav
    .map((n) => `<a href="${n.href}"${n.key === current ? ' aria-current="page"' : ""}>${n.label}</a>`)
    .join("\n          ");
  return `<a class="skip" href="#conteudo">Pular para o conteúdo</a>
  <header class="nav" data-nav>
    <div class="nav__bar">
      <a class="nav__brand" href="/" aria-label="${site.name}, página inicial">
        <img src="/assets/img/logo-emblema-96.webp" alt="" width="40" height="40">
        <span>${site.name}</span>
      </a>
      <nav class="nav__links" aria-label="Principal">
          ${links}
      </nav>
      <div class="nav__actions">
        <a class="icon-link" href="${waLink()}" target="_blank" rel="noopener" aria-label="WhatsApp da ${site.name} (abre em nova aba)">${icon("whatsapp")}</a>
        <a class="icon-link" href="${site.instagram}" target="_blank" rel="noopener" aria-label="Instagram da ${site.name} (abre em nova aba)">${icon("instagram")}</a>
        <a class="btn btn--gold btn--small nav__cta" href="/orcamento/">Solicitar orçamento</a>
        <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu-mobile" data-menu-toggle>
          <span class="sr-only">Abrir menu</span><span class="nav__bars" aria-hidden="true"></span>
        </button>
      </div>
    </div>
    <div class="menu" id="menu-mobile" data-menu hidden>
      <nav aria-label="Menu móvel">
          ${links}
      </nav>
      <div class="menu__foot">
        <a class="btn btn--gold btn--block" href="/orcamento/">Solicitar orçamento</a>
        <a class="menu__contact" href="${waLink()}" target="_blank" rel="noopener">${icon("whatsapp")} WhatsApp ${site.phoneDisplay}</a>
        <a class="menu__contact" href="${site.instagram}" target="_blank" rel="noopener">${icon("instagram")} ${site.instagramHandle}</a>
      </div>
    </div>
  </header>`;
}

export function footer() {
  const links = nav.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join("");
  const svcs = servicos.map((s) => `<li><a href="/servicos/#${s.slug}">${s.nome}</a></li>`).join("");
  return `<footer class="footer">
    <div class="wrap">
      <p class="footer__name" aria-hidden="true">${site.name}</p>
      <div class="footer__grid">
        <div class="footer__about">
          <img src="/assets/img/logo-emblema.webp" width="96" height="96" loading="lazy" decoding="async" alt="Emblema da ${site.name}">
          <p>${site.tagline}</p>
          <p>${site.regionLong}.</p>
        </div>
        <nav aria-label="Rodapé"><h2 class="footer__h">Navegação</h2><ul>${links}<li><a href="/orcamento/">Orçamento</a></li></ul></nav>
        <div><h2 class="footer__h">Serviços</h2><ul>${svcs}</ul></div>
        <div><h2 class="footer__h">Contato</h2>
          <ul>
            <li><a href="${waLink()}" target="_blank" rel="noopener">WhatsApp ${site.phoneDisplay}</a></li>
            <li><a href="tel:+${site.whatsapp}">Telefone ${site.phoneDisplay}</a></li>
            ${site.email ? `<li><a href="mailto:${site.email}">${site.email}</a></li>` : ""}
            <li><a href="${site.instagram}" target="_blank" rel="noopener">Instagram ${site.instagramHandle}</a></li>
            <li>${site.region}</li>
          </ul>
        </div>
      </div>
      <p class="footer__legal">© <span data-year>2026</span> ${site.name}. <a href="/privacidade/">Privacidade</a></p>
    </div>
  </footer>


  <dialog class="vmodal" data-video-dialog aria-label="Vídeo da obra">
    <div class="vmodal__frame" data-video-stage></div>
    <p class="vmodal__caption" data-video-caption></p>
    <button type="button" class="round-btn vmodal__close" data-video-close aria-label="Fechar vídeo">${icon("close")}</button>
  </dialog>
${sprite}`;
}

export function page({ current, headOpts, body, scripts = "" }) {
  return `${head(headOpts)}
<body data-page="${current}">
  ${header(current)}
  <main id="conteudo">
${body}
  </main>
  ${footer()}
  <script src="/assets/js/config.js?v=${V}"></script>
  <script src="/assets/js/main.js?v=${V}" defer></script>
  ${scripts}
</body>
</html>
`;
}

/** Botão que abre um vídeo no modal, com capa e ícone de reprodução. */
export function videoThumb({ src, poster, caption, label, ratio = 0.5625, cls = "" }) {
  return `<button type="button" class="vthumb ${cls}" data-video="${src}" data-poster="${poster}" data-caption="${esc(caption)}" data-ratio="${ratio}" style="--r:${ratio}">
    <img src="/${poster}" width="540" height="${Math.round(540 / ratio)}" loading="lazy" decoding="async" alt="">
    <span class="vthumb__play">${icon("play")}</span>
    <span class="vthumb__label">${esc(label)}</span>
  </button>`;
}

const sprite = `  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <symbol id="i-instagram" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></symbol>
    <symbol id="i-whatsapp" viewBox="0 0 24 24"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.9 9.9 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z"/></symbol>
    <symbol id="i-play" viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.5v13l10.5-6.5L8 5.5Z"/></symbol>
    <symbol id="i-arrow-left" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M15 5l-7 7 7 7"/></symbol>
    <symbol id="i-arrow-right" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></symbol>
    <symbol id="i-expand" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
    <symbol id="i-upload" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/></symbol>
  </svg>`;
