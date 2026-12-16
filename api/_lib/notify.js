/**
 * Envio das notificações ao proprietário (usado por /api/orcamento e /api/contato).
 *
 * Variáveis de ambiente (configure na Vercel em Settings > Environment Variables):
 *   RESEND_API_KEY        chave da API do Resend (obrigatória para enviar e-mail)
 *   NOTIFY_EMAIL_TO       e-mail que recebe os pedidos (pode ter vários, separados por vírgula)
 *   NOTIFY_EMAIL_FROM     remetente verificado no Resend, ex.: "Site Andrade Renova <site@andraderenova.com.br>"
 * Opcional, WhatsApp Cloud API (Meta):
 *   WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_TO, WHATSAPP_TEMPLATE, WHATSAPP_TEMPLATE_LANG
 * Só para testes locais (ignorado em produção):
 *   NOTIFY_DRY_RUN=1      salva o e-mail em .dev-emails/ em vez de enviar
 */
import { mkdirSync, writeFileSync } from "node:fs";

export const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const clean = (v, max = 500) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
export const digits = (v) => String(v ?? "").replace(/\D/g, "");

export async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body);
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > 4_500_000) throw Object.assign(new Error("too_large"), { status: 413 });
    chunks.push(c);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

/* Limite simples por IP (por instância da função). */
const hits = new Map();
export function rateLimited(req, max = 5, windowMs = 10 * 60 * 1000) {
  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "").split(",")[0].trim();
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  return list.length > max;
}

/** Verificações comuns: método, origem, honeypot, tempo de preenchimento e campos de contato. */
export function guard(req, body) {
  if (req.method !== "POST") return { status: 405, error: "method" };
  const origin = req.headers.origin || "";
  const host = req.headers["x-forwarded-host"] || req.headers.host || "";
  if (origin && host && !origin.endsWith("//" + host)) return { status: 403, error: "origin" };
  if (body.website) return { status: 200, spam: true }; // honeypot: responde ok sem enviar
  const started = Number(body.t || 0);
  if (!started || Date.now() - started < 3000) return { status: 200, spam: true };
  if (rateLimited(req)) return { status: 429, error: "rate" };
  const nome = clean(body.nome, 120);
  const email = clean(body.email, 160);
  const whatsapp = digits(body.whatsapp);
  const errors = {};
  if (nome.length < 3) errors.nome = "Informe seu nome completo.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Informe um e-mail válido.";
  if (whatsapp.length < 10 || whatsapp.length > 13) errors.whatsapp = "Informe um WhatsApp com DDD.";
  if (!body.consentimento) errors.consentimento = "É preciso concordar com o uso dos dados.";
  if (Object.keys(errors).length) return { status: 422, error: "validation", fields: errors };
  return { ok: true, nome, email, whatsapp };
}

export { clean };

/** Valida e prepara anexos (imagens em base64 já reduzidas no navegador). */
export function attachments(list = []) {
  const out = [];
  if (!Array.isArray(list)) return out;
  for (const [i, a] of list.slice(0, 6).entries()) {
    const m = String(a?.data || "").match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
    if (!m) continue;
    const bytes = Math.floor((m[2].length * 3) / 4);
    if (bytes > 1_600_000) continue;
    const grupo = a.grupo === "referencias" ? "referencia" : "ambiente";
    const ext = m[1] === "jpeg" ? "jpg" : m[1];
    out.push({ filename: `${grupo}-${i + 1}.${ext}`, content: m[2], grupo });
  }
  return out;
}

export const nowBR = () =>
  new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "full", timeStyle: "short" });

export const configured = () => Boolean(process.env.RESEND_API_KEY && process.env.NOTIFY_EMAIL_TO && process.env.NOTIFY_EMAIL_FROM);
const dryRun = () => process.env.NOTIFY_DRY_RUN === "1" && process.env.VERCEL_ENV !== "production";

/** Monta o HTML do e-mail com linhas de tabela. */
export function emailHtml({ titulo, intro, linhas, whatsapp, nome, rodape }) {
  const wa = `https://wa.me/${whatsapp.startsWith("55") ? whatsapp : "55" + whatsapp}?text=${encodeURIComponent(`Olá, ${nome}! Aqui é da Andrade Renova, recebemos seu pedido pelo site.`)}`;
  const rows = linhas
    .filter(([, v]) => v)
    .map(
      ([k, v]) => `<tr><td style="padding:10px 14px;background:#f3f1ec;font:600 13px Arial,sans-serif;color:#4f4a40;width:34%;vertical-align:top">${esc(k)}</td><td style="padding:10px 14px;font:15px/1.5 Arial,sans-serif;color:#16140f;white-space:pre-wrap">${esc(v)}</td></tr>`
    )
    .join("");
  return `<!doctype html><html><body style="margin:0;background:#e9e6df;padding:24px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff">
<tr><td style="background:#0e0d0b;padding:22px 24px;font:600 20px Georgia,serif;color:#cdaf7f;letter-spacing:.04em">ANDRADE RENOVA</td></tr>
<tr><td style="padding:24px 24px 8px;font:700 22px Arial,sans-serif;color:#16140f">${esc(titulo)}</td></tr>
<tr><td style="padding:0 24px 18px;font:15px/1.5 Arial,sans-serif;color:#4f4a40">${esc(intro)}</td></tr>
<tr><td style="padding:0 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:0 4px">${rows}</table></td></tr>
<tr><td style="padding:22px 24px"><a href="${wa}" style="display:inline-block;background:#25d366;color:#0e0d0b;font:700 15px Arial,sans-serif;padding:14px 22px;text-decoration:none">Responder pelo WhatsApp</a>
&nbsp; <a href="mailto:${esc(linhas.find(([k]) => k === "E-mail")?.[1] || "")}" style="font:600 14px Arial,sans-serif;color:#16140f">Responder por e-mail</a></td></tr>
<tr><td style="padding:0 24px 24px;font:12px/1.5 Arial,sans-serif;color:#7a7468">${esc(rodape)}</td></tr>
</table></td></tr></table></body></html>`;
}

export const emailText = ({ titulo, linhas }) => `${titulo}\n\n${linhas.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n")}\n`;

/** Envia o e-mail pelo Resend. Retorna { ok, id } ou lança erro. */
export async function sendEmail({ subject, html, text, replyTo, files = [] }) {
  if (dryRun()) {
    mkdirSync(".dev-emails", { recursive: true });
    const f = `.dev-emails/${Date.now()}.html`;
    writeFileSync(f, html + `<!-- anexos: ${files.map((a) => a.filename).join(", ")} -->`);
    return { ok: true, id: "dry-run", dryRun: true, file: f };
  }
  if (!configured()) throw Object.assign(new Error("not_configured"), { status: 503 });
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.NOTIFY_EMAIL_FROM,
      to: process.env.NOTIFY_EMAIL_TO.split(",").map((s) => s.trim()).filter(Boolean),
      reply_to: replyTo,
      subject,
      html,
      text,
      attachments: files.map(({ filename, content }) => ({ filename, content })),
    }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error("resend_" + r.status + " " + (data.message || "")), { status: 502 });
  return { ok: true, id: data.id };
}

/**
 * Aviso opcional pelo WhatsApp Cloud API (Meta). Exige conta WhatsApp Business Platform,
 * número próprio registrado na API e um modelo (template) aprovado com 4 variáveis:
 * {{1}} nome, {{2}} serviço, {{3}} cidade, {{4}} telefone. Falhas aqui não bloqueiam o e-mail.
 */
export async function notifyWhatsApp({ nome, servico, cidade, telefone }) {
  const { WHATSAPP_TOKEN, WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_TO, WHATSAPP_TEMPLATE } = process.env;
  if (!WHATSAPP_TOKEN || !WHATSAPP_PHONE_NUMBER_ID || !WHATSAPP_TO || !WHATSAPP_TEMPLATE || dryRun()) return { skipped: true };
  try {
    const r = await fetch(`https://graph.facebook.com/v21.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${WHATSAPP_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: digits(WHATSAPP_TO),
        type: "template",
        template: {
          name: WHATSAPP_TEMPLATE,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "pt_BR" },
          components: [{ type: "body", parameters: [nome, servico, cidade, telefone].map((t) => ({ type: "text", text: clean(t, 120) || "-" })) }],
        },
      }),
    });
    return { ok: r.ok };
  } catch {
    return { ok: false };
  }
}

export const fmtPhone = (d) => (d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length === 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : d);

export function fail(res, e) {
  const status = e.status || 500;
  const error = e.message === "not_configured" ? "not_configured" : status === 413 ? "too_large" : "send_failed";
  if (status >= 500) console.error("[notify]", e.message);
  return res.status(status).json({ ok: false, error });
}
