/* POST /api/contato — recebe a mensagem do formulário de contato e notifica o proprietário. */
import { readBody, guard, clean, nowBR, emailHtml, emailText, sendEmail, notifyWhatsApp, fmtPhone, fail } from "./_lib/notify.js";

export default async function handler(req, res) {
  try {
    const body = await readBody(req);
    const g = guard(req, body);
    if (g.spam) return res.status(200).json({ ok: true });
    if (!g.ok) return res.status(g.status).json({ ok: false, error: g.error, fields: g.fields });

    const mensagem = clean(body.mensagem, 3000);
    if (mensagem.length < 10) return res.status(422).json({ ok: false, error: "validation", fields: { mensagem: "Escreva uma mensagem com pelo menos 10 caracteres." } });
    const assunto = clean(body.assunto, 140);
    const linhas = [
      ["Nome", g.nome],
      ["WhatsApp / telefone", fmtPhone(g.whatsapp)],
      ["E-mail", g.email],
      ["Assunto", assunto],
      ["Mensagem", mensagem],
      ["Data e horário", nowBR()],
    ];
    const titulo = "Nova mensagem de contato";
    const sent = await sendEmail({
      subject: `Contato pelo site: ${assunto || g.nome}`,
      html: emailHtml({ titulo, intro: "Um visitante enviou uma mensagem pelo site da Andrade Renova.", linhas, whatsapp: g.whatsapp, nome: g.nome, rodape: "O visitante concordou com o uso dos dados para receber o retorno." }),
      text: emailText({ titulo, linhas }),
      replyTo: g.email,
    });
    await notifyWhatsApp({ nome: g.nome, servico: assunto || "Contato", cidade: "-", telefone: fmtPhone(g.whatsapp) });
    return res.status(200).json({ ok: true, id: sent.id, dryRun: sent.dryRun || undefined });
  } catch (e) {
    return fail(res, e);
  }
}
