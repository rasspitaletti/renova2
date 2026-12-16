/**
 * Gera as páginas HTML do site a partir de src/.
 * Uso: node scripts/build.mjs
 * Não usa dependências externas.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { site } from "../src/data/site.mjs";
import * as P from "../src/pages.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = (path, html) => {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};

const pages = [
  ["/", P.home()],
  ["/sobre/", P.sobre()],
  ["/servicos/", P.servicosPage()],
  ["/portfolio/", P.portfolio()],
  ["/blog/", P.blogIndex()],
  ...P.posts.map((p) => [`/blog/${p.slug}/`, P.postPage(p)]),
  ["/contato/", P.contato()],
  ["/orcamento/", P.orcamento()],
  ["/privacidade/", P.privacidade()],
];

for (const [path, html] of pages) out(join(path, "index.html"), html);
out("404.html", P.notFound());

// Configuração lida pelo JavaScript do navegador (contatos).
out(
  "assets/js/config.js",
  `/* Gerado por scripts/build.mjs a partir de src/data/site.mjs. Não edite aqui. */
window.SITE_CONFIG = ${JSON.stringify({ whatsappNumber: site.whatsapp, whatsappMessage: site.whatsappMessage, instagramUrl: site.instagram }, null, 2)};
`
);

const today = new Date().toISOString().slice(0, 10);
const lastmod = Object.fromEntries(P.posts.map((p) => [`/blog/${p.slug}/`, p.data]));
out(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(([path]) => `  <url><loc>${site.url}${path}</loc><lastmod>${lastmod[path] || today}</lastmod></url>`)
  .join("\n")}
</urlset>
`
);
out("robots.txt", `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.url}/sitemap.xml\n`);

console.log(`${pages.length + 1} páginas geradas.`);
