/* Andrade Renova — interações do site (sem dependências). */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Cabeçalho: some ao descer, volta ao subir ---------- */
  const nav = $("[data-nav]");
  let lastY = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY;
    const menuOpen = nav.classList.contains("menu-open");
    nav.classList.toggle("is-hidden", !menuOpen && y > 240 && y > lastY + 4);
    if (y < lastY - 4 || y < 240) nav.classList.remove("is-hidden");
    lastY = y;
  }, { passive: true });

  /* ---------- Menu móvel ---------- */
  const toggle = $("[data-menu-toggle]");
  const menu = $("[data-menu]");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".sr-only").textContent = open ? "Fechar menu" : "Abrir menu";
    nav.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add("is-open"));
      menu.querySelector("a").focus();
    } else {
      menu.classList.remove("is-open");
      setTimeout(() => { if (!menu.classList.contains("is-open")) menu.hidden = true; }, 250);
    }
  };
  toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") { setMenu(false); toggle.focus(); } });
  matchMedia("(min-width: 1081px)").addEventListener("change", (e) => e.matches && setMenu(false));

  /* ---------- Nome da marca ocupando a largura (banner e rodapé) ---------- */
  const fit = () => {
    $$(".hero__name, .footer__name").forEach((el) => {
      if (getComputedStyle(el).whiteSpace !== "nowrap") return (el.style.fontSize = "");
      el.style.fontSize = "";
      const avail = el.clientWidth;
      const need = el.scrollWidth;
      if (need > avail) el.style.fontSize = parseFloat(getComputedStyle(el).fontSize) * (avail / need) * 0.99 + "px";
    });
  };
  document.fonts?.ready.then(fit);
  addEventListener("resize", fit);
  fit();

  /* ---------- Entradas suaves por seção ---------- */
  const revealables = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduced) {
    const groups = new Map();
    revealables.forEach((el) => {
      const sec = el.closest("section, footer, article") || document.body;
      const i = groups.get(sec) || 0;
      groups.set(sec, i + 1);
      el.style.setProperty("--d", Math.min(i, 6) * 80 + "ms");
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealables.forEach((el) => io.observe(el));
  } else revealables.forEach((el) => el.classList.add("is-in"));

  /* ---------- Links de WhatsApp (número em config.js) ---------- */
  const cfg = window.SITE_CONFIG || {};
  if (cfg.whatsappNumber) {
    $$("a[href^='https://wa.me/']").forEach((a) => {
      const u = new URL(a.href);
      a.href = `https://wa.me/${cfg.whatsappNumber}${u.search}`;
    });
  }

  /* ---------- Vídeo em modal ---------- */
  const vdlg = $("[data-video-dialog]");
  const openVideo = (src, poster, caption, ratio = 0.5625) => {
    const stage = $("[data-video-stage]", vdlg);
    stage.style.setProperty("--r", ratio);
    stage.innerHTML = "";
    const v = document.createElement("video");
    Object.assign(v, { src, poster, controls: true, playsInline: true, preload: "metadata" });
    v.setAttribute("controlslist", "nodownload");
    stage.append(v);
    $("[data-video-caption]", vdlg).textContent = caption || "";
    vdlg.showModal();
    v.play().catch(() => {});
  };
  const closeVideo = () => { $("[data-video-stage]", vdlg).innerHTML = ""; if (vdlg.open) vdlg.close(); };
  $$("[data-video]").forEach((b) => b.addEventListener("click", () => openVideo(b.dataset.video, b.dataset.poster, b.dataset.caption, b.dataset.ratio)));
  vdlg?.querySelector("[data-video-close]").addEventListener("click", closeVideo);
  vdlg?.addEventListener("close", () => ($("[data-video-stage]", vdlg).innerHTML = ""));
  vdlg?.addEventListener("click", (e) => { if (e.target === vdlg) closeVideo(); });

  /* ---------- Sobre: lista "Como trabalhamos" troca a foto ---------- */
  const values = $("[data-values]");
  if (values) {
    const img = $("[data-value-img]");
    values.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      const li = btn.parentElement;
      $$("li", values).forEach((x) => { x.classList.toggle("is-active", x === li); x.querySelector("button").setAttribute("aria-expanded", String(x === li)); });
      if (img && li.dataset.img) {
        img.style.opacity = "0";
        setTimeout(() => { img.removeAttribute("srcset"); img.src = li.dataset.img; img.alt = li.dataset.alt || ""; img.onload = () => (img.style.opacity = "1"); }, reduced ? 0 : 220);
      }
    });
  }

  /* ---------- Filtros (portfólio e blog) ---------- */
  const filterBar = (attr, items, match, statusEl) => {
    const btns = $$(`[${attr}]`);
    if (!btns.length) return;
    const apply = (key, push) => {
      btns.forEach((b) => { const on = b.getAttribute(attr) === key; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
      let n = 0;
      items().forEach((el) => { const show = key === "todas" || match(el, key); el.classList.toggle("is-out", !show); el.hidden = !show; if (show) { n++; el.classList.add("is-in"); } });
      if (statusEl) statusEl.textContent = `${n} ${n === 1 ? "obra" : "obras"} nesta categoria`;
      if (push) { const u = new URL(location.href); key === "todas" ? u.searchParams.delete("categoria") : u.searchParams.set("categoria", key); history.replaceState(null, "", u); }
    };
    btns.forEach((b) => b.addEventListener("click", () => apply(b.getAttribute(attr), true)));
    const initial = new URL(location.href).searchParams.get("categoria");
    if (initial && btns.some((b) => b.getAttribute(attr) === initial)) apply(initial, false);
  };
  filterBar("data-filter", () => $$("[data-work-list] > *"), (el, k) => el.dataset.category.split(" ").includes(k), $("[data-filter-status]"));
  filterBar("data-post-filter", () => $$("[data-post-list] > *"), (el, k) => el.dataset.cat === k);

  /* ---------- Visualizador de obras ---------- */
  const viewer = $("[data-viewer]");
  const dataEl = $("#obras-data");
  if (viewer && dataEl) {
    const obras = JSON.parse(dataEl.textContent);
    const stage = $("[data-viewer-stage]", viewer);
    const thumbs = $("[data-viewer-thumbs]", viewer);
    let obra = null, idx = 0, opener = null;

    const show = (i) => {
      idx = (i + obra.itens.length) % obra.itens.length;
      const it = obra.itens[idx];
      stage.innerHTML = "";
      let el;
      if (it.tipo === "video") {
        el = document.createElement("video");
        Object.assign(el, { src: it.src, poster: it.poster, controls: true, playsInline: true, preload: "metadata" });
      } else {
        el = new Image();
        el.src = it.src; el.alt = it.alt; el.decoding = "async";
      }
      stage.append(el);
      $("[data-viewer-count]", viewer).textContent = `${idx + 1} / ${obra.itens.length}`;
      $$("button", thumbs).forEach((b, j) => b.setAttribute("aria-current", String(j === idx)));
      const nxt = obra.itens[(idx + 1) % obra.itens.length];
      if (nxt.tipo === "foto") new Image().src = nxt.src;
    };
    const open = (slug, from) => {
      obra = obras.find((o) => o.slug === slug);
      if (!obra) return;
      opener = from || null;
      $("[data-viewer-title]", viewer).textContent = obra.titulo;
      $("[data-viewer-cat]", viewer).textContent = obra.categorias;
      $("[data-viewer-svc]", viewer).textContent = "Serviço: " + obra.servico;
      $("[data-viewer-desc]", viewer).textContent = obra.descricao;
      $("[data-viewer-cta]", viewer).href = `/orcamento/?servico=${obra.servicoSlug}&obra=${obra.slug}`;
      thumbs.innerHTML = obra.itens
        .map((it, j) => `<li><button type="button" data-j="${j}" aria-label="${it.tipo === "video" ? "Vídeo" : "Foto " + (j + 1)}"><img src="${it.tipo === "video" ? it.poster : it.src}" alt="" loading="lazy">${it.tipo === "video" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-play"/></svg>' : ""}</button></li>`)
        .join("");
      viewer.showModal();
      show(0);
      if (location.hash !== "#" + slug) history.replaceState(null, "", "#" + slug);
    };
    const close = () => { stage.innerHTML = ""; if (viewer.open) viewer.close(); };
    viewer.addEventListener("close", () => {
      stage.innerHTML = "";
      obra = null;
      history.replaceState(null, "", location.pathname + location.search);
      opener?.focus();
    });
    $$("[data-open-obra]").forEach((b) => b.addEventListener("click", () => open(b.dataset.openObra, b)));
    thumbs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(Number(b.dataset.j)); });
    $("[data-viewer-prev]", viewer).addEventListener("click", () => show(idx - 1));
    $("[data-viewer-next]", viewer).addEventListener("click", () => show(idx + 1));
    $("[data-viewer-close]", viewer).addEventListener("click", close);
    $("[data-viewer-full]", viewer).addEventListener("click", () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else (stage.requestFullscreen || stage.webkitRequestFullscreen)?.call(stage);
    });
    viewer.addEventListener("keydown", (e) => {
      if (e.target.closest("video")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); show(idx + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); show(idx - 1); }
    });
    let sx = null, sy = 0;
    stage.addEventListener("pointerdown", (e) => { if (e.target.tagName !== "VIDEO") { sx = e.clientX; sy = e.clientY; } });
    stage.addEventListener("pointerup", (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(idx + (dx < 0 ? 1 : -1));
      sx = null;
    });
    const fromHash = () => { const s = decodeURIComponent(location.hash.slice(1)); if (s && obras.some((o) => o.slug === s) && obra?.slug !== s) open(s, $(`[data-open-obra="${s}"]`)); };
    addEventListener("hashchange", fromHash);
    fromHash();
  }

  /* ---------- Portfólio: vídeo controlado pelo controle deslizante ---------- */
  const scrubVideo = $("[data-scrub-video]");
  const scrub = $("[data-scrub]");
  if (scrubVideo && scrub) {
    const stages = $$("[data-stages] li");
    const names = stages.map((s) => s.querySelector("strong").textContent);
    let pending = null;
    const update = () => {
      const p = scrub.value / 1000;
      if (scrubVideo.duration) {
        if (scrubVideo.seeking) pending = p;
        else scrubVideo.currentTime = p * (scrubVideo.duration - 0.05);
      }
      const k = Math.min(stages.length - 1, Math.floor(p * stages.length));
      stages.forEach((s, i) => s.classList.toggle("is-on", i === k));
      scrub.setAttribute("aria-valuetext", names[k]);
    };
    scrubVideo.addEventListener("seeked", () => { if (pending !== null) { const p = pending; pending = null; scrubVideo.currentTime = p * (scrubVideo.duration - 0.05); } });
    scrub.addEventListener("input", update);
    stages.forEach((s, i) => { s.style.cursor = "pointer"; s.addEventListener("click", () => { scrub.value = Math.round(((i + 0.5) / stages.length) * 1000); update(); }); });
  }
})();
