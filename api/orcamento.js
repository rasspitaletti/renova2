/* POST /api/orcamento — recebe o pedido de orçamento e notifica o proprietário. */
import { readBody, guard, clean, attachments, nowBR, emailHtml, emailText, sendEmail, notifyWhatsApp, fmtPhone, fail } from "./_lib/notify.js";

const SERVICOS = {
  pintura: "Pintura residencial e comercial",
  "gestao-de-obras": "Gestão de obras",
  "coordenacao-de-obras": "Coordenação de obras",
  "encarregada-de-obra": "Encarregada de obra",
  "consultoria-tecnica": "Consultoria técnica",
  "prestacao-de-servicos": "Prestação de serviços",
};

export default async function handler(req, res) {
  try {
    const body = await readBody(req);
    const g = guard(req, body);
    if (g.spam) return res.status(200).json({ ok: true });
    if (!g.ok) return res.status(g.status).json({ ok: false, error: g.error, fields: g.fields });

    const servicos = (Array.isArray(body.servicos) ? body.servicos : [body.servicos]).map((s) => SERVICOS[s]).filter(Boolean);
    const descricao = clean(body.descricao, 4000);
    const cidade = clean(body.cidade, 80);
    const estado = clean(body.estado, 2).toUpperCase();
    const fields = {};
    if (!servicos.length) fields.servicos = "Escolha ao menos um serviço.";
    if (descricao.length < 15) fields.descricao = "Descreva o projeto em pelo menos 15 caracteres.";
    if (!cidade) fields.cidade = "Informe a cidade.";
    if (!/^[A-Z]{2}$/.test(estado)) fields.estado = "Informe o estado.";
    if (Object.keys(fields).length) return res.status(422).json({ ok: false, error: "validation", fields });

    const files = attachments(body.anexos);
    const fotos = files.filter((f) => f.grupo === "ambiente").length;
    const refs = files.length - fotos;
    const metragem = Number(body.metragem) > 0 ? `${Math.round(Number(body.metragem))} m²` : "Não informada";
    const linhas = [
      ["Nome", g.nome],
      ["WhatsApp / telefone", fmtPhone(g.whatsapp)],
      ["E-mail", g.email],
      ["Localização", `${cidade} – ${estado}`],
      ["Serviço solicitado", servicos.join(", ")],
      ["Tipo de imóvel", clean(body.imovel, 40)],
      ["Ambiente", clean(body.ambiente, 40)],
      ["Situação do imóvel", clean(body.situacao, 40)],
      ["Metragem aproximada", metragem],
      ["Prazo desejado", clean(body.prazo, 40)],
      ["Descrição do projeto", descricao],
      ["Obra de referência no site", clean(body.obra, 80)],
      ["Imagens anexadas", files.length ? `${fotos} foto(s) do ambiente e ${refs} referência(s), anexadas a este e-mail` : "Nenhuma"],
      ["Data e horário", nowBR()],
    ];
    const titulo = "Novo pedido de orçamento";
    const sent = await sendEmail({
      subject: `Orçamento: ${servicos[0]} — ${g.nome} (${cidade})`,
      html: emailHtml({ titulo, intro: "Um visitante solicitou orçamento pelo site da Andrade Renova.", linhas, whatsapp: g.whatsapp, nome: g.nome, rodape: "O visitante concordou com o uso dos dados para receber o retorno." }),
      text: emailText({ titulo, linhas }),
      replyTo: g.email,
      files,
    });
    await notifyWhatsApp({ nome: g.nome, servico: servicos.join(", "), cidade: `${cidade}-${estado}`, telefone: fmtPhone(g.whatsapp) });
    return res.status(200).json({ ok: true, id: sent.id, dryRun: sent.dryRun || undefined });
  } catch (e) {
    return fail(res, e);
  }
}
