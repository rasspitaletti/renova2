/* Formulários de orçamento e contato: etapas, validação, anexos e envio. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const cfg = window.SITE_CONFIG || {};
  const MAX_FILES = 6;

  const maskPhone = (v) => {
    const d = v.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "").slice(0, 11);
    if (d.length <= 2) return d ? `(${d}` : "";
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  };

  const messages = {
    nome: "Informe seu nome completo.",
    whatsapp: "Informe um WhatsApp com DDD.",
    email: "Informe um e-mail válido.",
    cidade: "Informe a cidade.",
    estado: "Informe o estado.",
    descricao: "Descreva o projeto em pelo menos 15 caracteres.",
    mensagem: "Escreva uma mensagem com pelo menos 10 caracteres.",
    consentimento: "É preciso concordar com o uso dos dados para receber o retorno.",
    servicos: "Escolha ao menos um serviço.",
    imovel: "Escolha o tipo de imóvel.",
    ambiente: "Escolha o ambiente.",
    prazo: "Escolha o prazo desejado.",
  };

  const fieldBox = (el) => el.closest(".field, .check") || el.parentElement;
  const setError = (box, msg) => {
    if (!box) return;
    box.classList.toggle("has-error", Boolean(msg));
    let err = box.querySelector(":scope > .field__error");
    if (msg) {
      if (!err) { err = document.createElement("p"); err.className = "field__error"; err.id = "err-" + Math.random().toString(36).slice(2, 8); box.append(err); }
      err.textContent = msg;
      box.querySelectorAll("input, textarea, select").forEach((i) => { i.setAttribute("aria-invalid", "true"); i.setAttribute("aria-describedby", err.id); });
    } else {
      err?.remove();
      box.querySelectorAll("input, textarea, select").forEach((i) => { i.removeAttribute("aria-invalid"); i.removeAttribute("aria-describedby"); });
    }
  };

  const validEl = (el) => {
    const v = (el.value || "").trim();
    if (el.type === "checkbox") return el.checked;
    if (el.dataset.mask === "phone") { const d = v.replace(/\D/g, ""); return d.length === 10 || d.length === 11; }
    if (el.type === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (el.required && !v) return false;
    if (el.minLength > 0 && v.length < el.minLength) return false;
    return true;
  };

  /** Valida os campos dentro de `scope`. Retorna true se tudo ok e foca o primeiro erro. */
  const validate = (scope) => {
    let first = null;
    $$("input[required]:not([type=radio]), textarea[required], select[required], input[data-mask]", scope).forEach((el) => {
      const ok = validEl(el);
      setError(fieldBox(el), ok ? "" : messages[el.name] || "Preencha este campo.");
      if (!ok && !first) first = el;
    });
    $$("[data-group-required]", scope).forEach((g) => {
      const ok = $$("input:checked", g).length > 0;
      setError(g.closest(".field"), ok ? "" : messages[g.dataset.groupRequired]);
      if (!ok && !first) first = g.querySelector("input");
    });
    const radios = new Set($$("input[type=radio][required]", scope).map((r) => r.name));
    radios.forEach((name) => {
      const ok = $$(`input[name="${name}"]:checked`, scope).length > 0;
      const box = $(`input[name="${name}"]`, scope).closest(".field");
      setError(box, ok ? "" : messages[name]);
      if (!ok && !first) first = $(`input[name="${name}"]`, scope);
    });
    if (first) { first.focus({ preventScroll: true }); first.closest(".field, .check")?.scrollIntoView({ behavior: "smooth", block: "center" }); }
    return !first;
  };

  /* ---------- Reduz imagens no navegador antes do envio ---------- */
  const shrink = (file) =>
    new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement("canvas");
        c.width = Math.round(img.naturalWidth * scale);
        c.height = Math.round(img.naturalHeight * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        resolve(c.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("decode")); };
      img.src = url;
    });

  const setupUploads = (form) => {
    const files = [];
    const hint = $(".field__hint", form);
    const render = (grupo) => {
      const list = $(`[data-list="${grupo}"]`, form);
      list.innerHTML = "";
      files.filter((f) => f.grupo === grupo).forEach((f) => {
        const li = document.createElement("li");
        li.innerHTML = `<img src="${f.data}" alt="${f.name}"><button type="button" aria-label="Remover ${f.name}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-close"/></svg></button>`;
        li.querySelector("button").addEventListener("click", () => { files.splice(files.indexOf(f), 1); render(grupo); });
        list.append(li);
      });
    };
    $$("[data-files]", form).forEach((input) => {
      input.addEventListener("change", async () => {
        const grupo = input.dataset.files;
        const box = input.closest(".field");
        setError(box, "");
        const chosen = [...input.files];
        input.value = "";
        for (const file of chosen) {
          if (files.length >= MAX_FILES) { setError(box, `Limite de ${MAX_FILES} imagens no total.`); break; }
          if (!/^image\//.test(file.type) && !/\.heic$/i.test(file.name)) { setError(box, `${file.name} não é uma imagem.`); continue; }
          try { files.push({ grupo, name: file.name, data: await shrink(file) }); }
          catch { setError(box, `Não foi possível ler ${file.name}. Envie em JPG ou PNG.`); }
        }
        render(grupo);
      });
    });
    if (hint) hint.id = "upload-hint";
    return files;
  };

  const collect = (form) => {
    const fd = new FormData(form);
    const o = {};
    for (const [k, v] of fd.entries()) {
      if (k === "servicos") (o.servicos ||= []).push(v);
      else o[k] = v;
    }
    o.consentimento = Boolean(form.querySelector("[name=consentimento]")?.checked);
    return o;
  };

  const waMessage = (form) => {
    const o = collect(form);
    const svc = $$("[name=servicos]:checked", form).map((i) => i.dataset.label).join(", ");
    const lines = [
      form.dataset.form === "orcamento" ? "Olá, Andrade Renova! Gostaria de solicitar um orçamento." : "Olá, Andrade Renova! Vim pelo site.",
      "",
      o.nome && `*Nome:* ${o.nome}`,
      svc && `*Serviço:* ${svc}`,
      o.imovel && `*Imóvel:* ${o.imovel}`,
      o.ambiente && `*Ambiente:* ${o.ambiente}`,
      o.situacao && `*Situação:* ${o.situacao}`,
      o.metragem && `*Metragem:* ${o.metragem} m²`,
      o.prazo && `*Prazo:* ${o.prazo}`,
      o.cidade && `*Local:* ${o.cidade}${o.estado ? " – " + o.estado : ""}`,
      o.descricao && `*Projeto:* ${o.descricao}`,
      o.assunto && `*Assunto:* ${o.assunto}`,
      o.mensagem && `*Mensagem:* ${o.mensagem}`,
    ].filter((l) => l !== undefined && l !== false && l !== "");
    return `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(lines.join("\n").replace("\n", "\n\n"))}`;
  };

  const status = (form, kind, html) => {
    const el = $("[data-status]", form);
    el.className = "form__status" + (kind ? " is-" + kind : "");
    el.innerHTML = html;
    if (html) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  $$("form[data-form]").forEach((form) => {
    const kind = form.dataset.form;
    $("[data-started]", form).value = String(Date.now());
    $$("[data-mask=phone]", form).forEach((el) => el.addEventListener("input", () => (el.value = maskPhone(el.value))));
    form.addEventListener("focusout", (e) => {
      const el = e.target;
      if (el.matches("input:not([type=radio]):not([type=checkbox]):not([type=file]), textarea, select") && el.value) setError(fieldBox(el), validEl(el) ? "" : messages[el.name] || "");
    });
    form.addEventListener("change", (e) => {
      const g = e.target.closest("[data-group-required], [role=radiogroup], .check");
      if (g) setError(g.closest(".field, .check"), "");
    });

    const files = kind === "orcamento" ? setupUploads(form) : [];

    /* Etapas do orçamento */
    const steps = $$("[data-step]", form);
    let step = 0;
    const go = (n) => {
      steps.forEach((s, i) => (s.hidden = i !== n));
      $$("[data-progress]", form).forEach((p, i) => { p.classList.toggle("is-current", i === n); p.classList.toggle("is-done", i < n); });
      $(".wizard__progress li.is-current", form)?.setAttribute("aria-current", "step");
      $$(".wizard__progress li:not(.is-current)", form).forEach((li) => li.removeAttribute("aria-current"));
      step = n;
      form.scrollIntoView({ behavior: "smooth", block: "start" });
      steps[n].querySelector("legend")?.setAttribute("tabindex", "-1");
      steps[n].querySelector("legend")?.focus({ preventScroll: true });
    };
    $$("[data-next]", form).forEach((b) => b.addEventListener("click", () => validate(steps[step]) && go(step + 1)));
    $$("[data-prev]", form).forEach((b) => b.addEventListener("click", () => go(step - 1)));

    /* Pré-seleção vinda de "Solicitar orçamento" em serviços e obras */
    const params = new URL(location.href).searchParams;
    const pre = params.get("servico");
    if (pre) { const cb = $(`[name=servicos][value="${CSS.escape(pre)}"]`, form); if (cb) cb.checked = true; }
    const obra = params.get("obra");
    if (obra && $("[data-obra]", form)) $("[data-obra]", form).value = obra;

    $("[data-send-wa]", form)?.addEventListener("click", () => window.open(waMessage(form), "_blank", "noopener"));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validate(steps.length ? steps[step] : form)) return;
      if (steps.length && !steps.slice(0, step).every((s) => validate(s))) return;
      const btn = $("[data-submit]", form);
      btn.disabled = true;
      btn.classList.add("is-loading");
      status(form, "", "");
      const body = collect(form);
      if (files.length) body.anexos = files.map(({ grupo, data }) => ({ grupo, data }));
      try {
        const r = await fetch(form.getAttribute("action"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        const data = await r.json().catch(() => ({}));
        if (r.ok && data.ok) {
          steps.forEach((s) => (s.hidden = true));
          $(".wizard__progress", form)?.setAttribute("hidden", "");
          if (!steps.length) $$(".field, .field-row, .check, [data-submit], .h-sub", form).forEach((el) => (el.hidden = true));
          status(form, "ok", `<strong>${kind === "orcamento" ? "Pedido de orçamento enviado." : "Mensagem enviada."}</strong><span>Obrigado, ${body.nome.split(" ")[0]}! A equipe da Andrade Renova vai responder pelo WhatsApp ou e-mail informado.</span>`);
          return;
        }
        if (r.status === 422 && data.fields) {
          Object.entries(data.fields).forEach(([name, msg]) => setError(fieldBox($(`[name="${name}"]`, form)), msg));
          status(form, "error", "<span>Confira os campos destacados.</span>");
        } else if (data.error === "not_configured") {
          status(form, "error", `<strong>O envio automático ainda não está ativo.</strong><span>Seus dados não foram enviados. Envie o mesmo pedido pelo WhatsApp:</span><a class="btn btn--wa" href="${waMessage(form)}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>`);
        } else if (r.status === 429) {
          status(form, "error", `<span>Muitos envios em pouco tempo. Tente de novo em alguns minutos ou fale pelo WhatsApp.</span><a class="btn btn--wa" href="${waMessage(form)}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>`);
        } else if (data.error === "too_large") {
          status(form, "error", "<span>As imagens ficaram grandes demais para o envio. Remova algumas e tente de novo.</span>");
        } else throw new Error(String(r.status));
      } catch {
        status(form, "error", `<strong>Não foi possível enviar agora.</strong><span>Verifique sua conexão e tente de novo, ou envie pelo WhatsApp:</span><a class="btn btn--wa" href="${waMessage(form)}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a>`);
      } finally {
        btn.disabled = false;
        btn.classList.remove("is-loading");
      }
    });
  });
})();
