/**
 * Servidor local para testar o site com as funções de /api (formulários).
 * Uso: node scripts/dev.mjs  →  http://localhost:5510
 * Lê variáveis de um arquivo .env.local na raiz, se existir.
 * Com NOTIFY_DRY_RUN=1 o e-mail não é enviado: é salvo em .dev-emails/ para conferência.
 */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, extname, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const envFile = join(root, ".env.local");
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon",
  ".svg": "image/svg+xml", ".mp4": "video/mp4", ".xml": "application/xml", ".txt": "text/plain", ".webmanifest": "application/manifest+json",
};

const port = Number(process.env.PORT || 5510);
createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname.startsWith("/api/")) {
    const name = url.pathname.slice(5).replace(/[^a-z-]/g, "");
    const file = join(root, "api", name + ".js");
    if (!existsSync(file)) return send(res, 404, "Not found");
    res.status = (c) => ((res.statusCode = c), res);
    res.json = (o) => (res.setHeader("Content-Type", "application/json"), res.end(JSON.stringify(o)));
    const mod = await import(pathToFileURL(file).href + "?t=" + Date.now());
    try { await mod.default(req, res); } catch (e) { console.error(e); if (!res.headersSent) send(res, 500, "Erro"); }
    return;
  }
  let path = decodeURIComponent(url.pathname);
  if (path.includes("..")) return send(res, 400, "Bad request");
  let file = join(root, path);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) return send(res, 404, readFileSync(join(root, "404.html")), ".html");
  const size = statSync(file).size;
  const range = req.headers.range && req.headers.range.match(/bytes=(\d*)-(\d*)/);
  const type = types[extname(file)] || "application/octet-stream";
  if (range) {
    const start = Number(range[1] || 0), end = range[2] ? Number(range[2]) : size - 1;
    res.writeHead(206, { "Content-Type": type, "Content-Range": `bytes ${start}-${end}/${size}`, "Accept-Ranges": "bytes", "Content-Length": end - start + 1 });
    const { createReadStream } = await import("node:fs");
    return createReadStream(file, { start, end }).pipe(res);
  }
  res.writeHead(200, { "Content-Type": type, "Content-Length": size, "Accept-Ranges": "bytes" });
  res.end(readFileSync(file));
}).listen(port, "127.0.0.1", () => console.log(`Site em http://localhost:${port}`));

function send(res, code, body, ext = ".txt") {
  res.writeHead(code, { "Content-Type": types[ext] });
  res.end(body);
}
