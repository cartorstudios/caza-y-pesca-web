/* ==========================================================
   Club Atlético Caza y Pesca — Funcionalidad
   ========================================================== */

/* Formulario de contacto.
   Para recibir las consultas por email sin servidor propio, crear un formulario gratuito
   en https://formspree.io (o similar) y pegar aquí la URL que entrega, ej.:
   const FORM_ENDPOINT = "https://formspree.io/f/xxxxxxx";
   Si queda vacío y hay email en data.js, se abre el correo del usuario con la consulta armada. */
const FORM_ENDPOINT = "";

document.documentElement.classList.add("js");

const ICONOS = {
  basket: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3.5 3.5 3.5 9.3 0 12.8M18.4 5.6c-3.5 3.5-3.5 9.3 0 12.8"/>',
  futbol: '<circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1.5 4.5h-5L8 10Z"/><path d="M12 3v4M16 10l4.5-1.5M14.5 14.5 17 19M9.5 14.5 7 19M8 10 3.5 8.5"/>',
  hockey: '<path d="M14 3 8.5 17a3 3 0 0 1-2.8 2H3"/><path d="M3 21h4"/><circle cx="17" cy="18" r="2.5"/>',
  voley: '<circle cx="12" cy="12" r="9"/><path d="M12 3c0 5 2 8 6.5 10.5M12 12c-4 2.5-6.5 2.5-9 1.5M12 12c-1 4.5.5 7 3 9"/>',
  tenis: '<ellipse cx="10" cy="9" rx="6" ry="6.5"/><path d="m14.3 13.5 6.2 6.5M5 6.5l10 5M6.5 13l7-9"/><circle cx="19" cy="5" r="1.5"/>',
  gimnasia: '<circle cx="12" cy="4.5" r="2"/><path d="M5 9l7 2 7-2M12 11v4l-4 6M12 15l4 6"/>',
  patin: '<path d="M5 4h5v8l7 2a2 2 0 0 1 2 2v1H4V5a1 1 0 0 1 1-1Z"/><circle cx="7" cy="20" r="1.6"/><circle cx="16" cy="20" r="1.6"/>',
  iniciacion: '<circle cx="8" cy="5" r="2"/><path d="M8 7v6l-3 7M8 13l3 7M5 10h6"/><circle cx="17" cy="17" r="3.5"/>',
  marcial: '<circle cx="12" cy="4.5" r="2"/><path d="M12 7v6M12 9l-6-2M12 9l5 3 2-3M12 13l-4 8M12 13l3 8"/>',
  funcional: '<path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"/>',
  personal: '<circle cx="12" cy="7" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/><path d="m15.5 14.5 1.5 1.5 3-3"/>',
  yoga: '<circle cx="12" cy="4.5" r="2"/><path d="M12 7v6M6 10l6 1 6-1M5 19c2-1 4.5-2 7-2s5 1 7 2M8 17l4-4 4 4"/>',
  adulma: '<circle cx="9" cy="7" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M14 20a4.5 4.5 0 0 1 7.5-3.3"/>',
  regalo: '<rect x="3" y="8" width="18" height="13" rx="1.5"/><path d="M12 8v13M3 12h18M12 8S10.5 3 8 3.5 7 8 12 8ZM12 8s1.5-5 4-4.5S17 8 12 8Z"/>',
  flecha: '<path d="M7 17 17 7M9 7h8v8"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
};
const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONOS[k] || ""}</svg>`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Escudo: si no carga, queda el monograma ---------- */
  document.querySelectorAll(".js-logo").forEach((img) => {
    const ok = () => img.parentElement.classList.add("logo-ok");
    const fail = () => {
      if (img.closest(".hero__crest")) img.closest(".hero__crest").hidden = true;
      img.hidden = true;
    };
    if (img.complete && img.naturalWidth) ok();
    else { img.addEventListener("load", ok, { once: true }); img.addEventListener("error", fail, { once: true }); }
    if (img.complete && !img.naturalWidth && img.src) fail();
  });

  /* ---------- Aviso de demo ---------- */
  const demoBar = document.getElementById("demo-bar");
  if (demoBar) {
    try { if (sessionStorage.getItem("demoBar") === "0") demoBar.hidden = true; } catch (e) {}
    document.getElementById("demo-close").addEventListener("click", () => {
      demoBar.hidden = true;
      try { sessionStorage.setItem("demoBar", "0"); } catch (e) {}
    });
  }

  /* ---------- Header y menú ---------- */
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    if (open) nav.style.setProperty("--nav-top", Math.max(0, header.getBoundingClientRect().bottom) + "px");
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.classList.toggle("no-scroll", open);
  };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  window.addEventListener("resize", () => { if (innerWidth > 940) setMenu(false); });

  /* Link activo */
  const links = [...document.querySelectorAll(".nav__link")];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle("is-active", l.hash === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((l) => { const s = document.querySelector(l.hash); if (s) spy.observe(s); });

  /* ---------- Historia ---------- */
  const track = document.getElementById("history-track");
  track.innerHTML = HISTORIA_IMAGENES.map((src, i) =>
    `<button type="button" class="history__item" data-full="${src}" aria-label="Ver imagen ${i + 1} de la historia del club">
       <img src="${src}" alt="Historia del Club Atlético Caza y Pesca, imagen ${i + 1}" loading="lazy">
     </button>`).join("");
  document.querySelectorAll("[data-scroll]").forEach((b) => b.addEventListener("click", () => {
    track.scrollBy({ left: Number(b.dataset.scroll) * track.clientWidth * 0.8 });
  }));

  /* ---------- Disciplinas ---------- */
  const grid = document.getElementById("disc-grid");
  const filters = document.getElementById("filters");
  filters.innerHTML = Object.entries(GRUPOS).map(([k, v], i) =>
    `<button type="button" class="chip" role="tab" data-g="${k}" aria-selected="${i === 0}">${v}</button>`).join("");

  const renderDisc = (g = "todas") => {
    const list = DISCIPLINAS.filter((d) => g === "todas" || d.grupo === g);
    grid.innerHTML = list.map((d, i) => `
      <a class="dcard" href="#disciplina/${d.id}" style="animation-delay:${i * 40}ms">
        <span class="dcard__icon">${svg(d.icono)}</span>
        <span class="dcard__more">${svg("flecha")}</span>
        <span class="dcard__name">${esc(d.nombre)}</span>
        <span class="dcard__cat">${esc(d.categorias)}</span>
      </a>`).join("");
  };
  renderDisc();
  filters.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    filters.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-selected", String(c === b)));
    renderDisc(b.dataset.g);
  });

  /* ---------- Modal (ficha de disciplina y noticias) ---------- */
  const modal = document.getElementById("modal");
  const modalBody = document.getElementById("modal-body");
  let lastFocus = null;
  let modalFromHash = false;

  const openModal = (html) => {
    lastFocus = document.activeElement;
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    modal.querySelector(".modal__close").focus();
  };
  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (modalFromHash) { history.replaceState(null, "", location.pathname + location.search + "#disciplinas"); modalFromHash = false; }
    if (lastFocus) lastFocus.focus();
  };
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });

  const discHTML = (d) => `
    <div class="mhead">
      <div class="mhead__icon">${svg(d.icono)}</div>
      <div class="mhead__group">${esc(GRUPOS[d.grupo])}</div>
      <h2 class="mhead__title" id="modal-title">${esc(d.nombre)}</h2>
    </div>
    <div class="mbody">
      <p class="mbody__desc">${esc(d.descripcion)}</p>
      <dl class="mtable">
        ${d.categorias ? `<div><dt>Categorías</dt><dd>${esc(d.categorias)}</dd></div>` : ""}
        <div><dt>Días y horarios</dt><dd>Consultar en la secretaría del club, ${esc(CLUB.horario)}.</dd></div>
        <div><dt>Inscripción</dt><dd>Acercate a Av. Ángel T. de Alvear 2100 o llamá al <span style="white-space:nowrap">${esc(CLUB.telefono)}</span>.</dd></div>
      </dl>
      <div class="mactions">
        <a class="btn btn--primary" href="tel:${CLUB.telefonoLink}">Llamar al club</a>
        <a class="btn btn--ghost js-consultar" href="#contacto" data-disc="${esc(d.nombre)}">Enviar una consulta</a>
      </div>
    </div>`;

  const route = () => {
    const m = location.hash.match(/^#disciplina\/([\w-]+)$/);
    if (m) {
      const d = DISCIPLINAS.find((x) => x.id === m[1]);
      if (d) { modalFromHash = true; openModal(discHTML(d)); }
    } else if (!modal.hidden && modalFromHash) {
      modalFromHash = false; modal.hidden = true; document.body.classList.remove("no-scroll");
    }
  };
  window.addEventListener("hashchange", route);
  route();

  /* "Enviar una consulta" desde la ficha: precarga el formulario */
  modal.addEventListener("click", (e) => {
    const a = e.target.closest(".js-consultar"); if (!a) return;
    e.preventDefault();
    const disc = a.dataset.disc;
    closeModal();
    motivo.value = "Consulta por una disciplina";
    toggleDisc();
    discSelect.value = disc;
    document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("c-nombre").focus({ preventScroll: true }), 700);
  });

  /* ---------- Novedades ---------- */
  const newsGrid = document.getElementById("news-grid");
  newsGrid.innerHTML = NOVEDADES.map((n, i) => `
    <article class="ncard reveal">
      <div class="ncard__media">
        <span class="ncard__tag">${esc(n.categoria)}</span>
        ${n.imagen ? `<img src="${n.imagen}" alt="" loading="lazy">` : `<span class="ncard__cover">${svg("regalo")}</span>`}
      </div>
      <div class="ncard__body">
        ${n.fecha ? `<span class="ncard__date">${esc(n.fecha)}</span>` : ""}
        <h3 class="ncard__title">${esc(n.titulo)}</h3>
        <p class="ncard__text">${esc(n.resumen)}</p>
        <button type="button" class="link-arrow" data-news="${i}">Leer más ${svg("arrow")}</button>
      </div>
    </article>`).join("");
  newsGrid.addEventListener("click", (e) => {
    const c = e.target.closest("[data-news]"); if (!c) return;
    const n = NOVEDADES[c.dataset.news];
    openModal(`
      <div class="mhead">
        <div class="mhead__group">${esc(n.categoria)}${n.fecha ? " &middot; " + esc(n.fecha) : ""}</div>
        <h2 class="mhead__title" id="modal-title">${esc(n.titulo)}</h2>
      </div>
      <div class="mbody">
        ${n.imagen ? `<img class="mbody__img" src="${n.imagen}" alt="${esc(n.titulo)}">` : ""}
        ${n.texto.map((p) => `<p class="mbody__desc" style="margin-bottom:12px">${esc(p)}</p>`).join("")}
        <div class="mactions" style="margin-top:20px">
          <a class="btn btn--primary" href="tel:${CLUB.telefonoLink}">Consultar al ${esc(CLUB.telefono)}</a>
        </div>
      </div>`);
  });

  /* ---------- Animaciones al desplazarse ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const sib = [...e.target.parentElement.children].filter((c) => c.classList.contains("reveal"));
      e.target.style.transitionDelay = Math.min(Math.max(0, sib.indexOf(e.target)) * 70, 350) + "ms";
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Visor de imágenes ---------- */
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector(".lightbox__img");
  let group = [], idx = 0, lbFocus = null;
  const show = (i) => { idx = (i + group.length) % group.length; lbImg.src = group[idx].dataset.full; lbImg.alt = group[idx].querySelector("img").alt; };
  const openLb = (el) => {
    lbFocus = document.activeElement;
    group = [...el.parentElement.querySelectorAll("[data-full]")];
    show(group.indexOf(el));
    lb.hidden = false; document.body.classList.add("no-scroll");
    lb.querySelector(".lightbox__close").focus();
  };
  const closeLb = () => { lb.hidden = true; document.body.classList.remove("no-scroll"); if (lbFocus) lbFocus.focus(); };
  document.addEventListener("click", (e) => { const el = e.target.closest("[data-full]"); if (el) openLb(el); });
  lb.querySelector(".lightbox__close").addEventListener("click", closeLb);
  lb.querySelector(".lightbox__nav--prev").addEventListener("click", () => show(idx - 1));
  lb.querySelector(".lightbox__nav--next").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (!lb.hidden) closeLb(); else if (!modal.hidden) closeModal(); else if (nav.classList.contains("is-open")) setMenu(false); }
    if (!lb.hidden && e.key === "ArrowLeft") show(idx - 1);
    if (!lb.hidden && e.key === "ArrowRight") show(idx + 1);
  });

  /* Imágenes que no cargan: se oculta el ícono roto */
  document.addEventListener("error", (e) => {
    if (e.target.tagName === "IMG" && !e.target.classList.contains("js-logo")) e.target.style.visibility = "hidden";
  }, true);

  /* ---------- WhatsApp y redes (solo si están cargados en data.js) ---------- */
  const actions = document.getElementById("contact-actions");
  if (CLUB.whatsapp) {
    actions.insertAdjacentHTML("beforeend",
      `<a class="btn btn--wa btn--block" target="_blank" rel="noopener" href="https://wa.me/${CLUB.whatsapp}?text=${encodeURIComponent("Hola, quisiera hacer una consulta.")}">Escribir por WhatsApp</a>`);
  }
  const social = document.getElementById("social");
  const redes = [
    [CLUB.instagram, "Instagram", '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>'],
    [CLUB.facebook, "Facebook", '<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h2Z"/>']
  ].filter((r) => r[0]);
  social.innerHTML = redes.map(([url, name, path]) =>
    `<a href="${url}" target="_blank" rel="noopener" aria-label="${name} del club"><svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg></a>`).join("");
  if (!redes.length) social.hidden = true;

  /* ---------- Formulario ---------- */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const motivo = document.getElementById("c-motivo");
  const discField = document.getElementById("field-disciplina");
  const discSelect = document.getElementById("c-disciplina");
  discSelect.innerHTML = '<option value="">Seleccioná una disciplina</option>' +
    DISCIPLINAS.map((d) => `<option>${esc(d.nombre)}</option>`).join("");
  const toggleDisc = () => { discField.hidden = motivo.value !== "Consulta por una disciplina"; };
  motivo.addEventListener("change", toggleDisc);

  const setErr = (el, msg) => {
    const f = el.closest(".field");
    f.classList.toggle("has-error", !!msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    const s = f.querySelector(".field__error"); if (s) s.textContent = msg || "";
  };
  form.querySelectorAll("input, select, textarea").forEach((el) =>
    el.addEventListener("input", () => { if (el.closest(".field").classList.contains("has-error")) setErr(el, ""); }));

  const showStatus = (cls, html) => { status.className = "form__status " + cls; status.innerHTML = html; status.hidden = false; };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    let first = null;
    form.querySelectorAll("[required]").forEach((el) => {
      const v = el.value.trim();
      let msg = !v ? "Este campo es obligatorio." : "";
      if (!msg && el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = "Ingresá un email válido.";
      setErr(el, msg); if (msg && !first) first = el;
    });
    const tel = document.getElementById("c-telefono");
    if (tel.value.trim() && tel.value.replace(/\D/g, "").length < 8) { setErr(tel, "Ingresá un teléfono válido."); first = first || tel; }
    if (first) { first.focus(); return; }

    const data = Object.fromEntries(new FormData(form).entries());
    const btn = form.querySelector("[type=submit]");

    if (FORM_ENDPOINT) {
      btn.disabled = true; btn.textContent = "Enviando...";
      try {
        const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error();
        form.reset(); toggleDisc();
        showStatus("is-ok", "<strong>Gracias por tu consulta.</strong> Te vamos a responder a la brevedad.");
      } catch (err) {
        showStatus("is-info", `No se pudo enviar la consulta. Podés comunicarte al <a href="tel:${CLUB.telefonoLink}">${esc(CLUB.telefono)}</a>.`);
      }
      btn.disabled = false; btn.textContent = "Enviar consulta";
      return;
    }

    if (CLUB.email) {
      const body = [`Nombre: ${data.nombre}`, `Email: ${data.email}`, data.telefono && `Teléfono: ${data.telefono}`,
        data.disciplina && `Disciplina: ${data.disciplina}`, "", data.mensaje].filter((x) => x !== undefined && x !== "").join("\n");
      location.href = `mailto:${CLUB.email}?subject=${encodeURIComponent("Consulta web: " + data.motivo)}&body=${encodeURIComponent(body)}`;
      showStatus("is-ok", "Se abrió tu programa de correo con la consulta lista para enviar.");
      return;
    }

    showStatus("is-info", `Para enviar tu consulta comunicate con la secretaría al <a href="tel:${CLUB.telefonoLink}">${esc(CLUB.telefono)}</a>.`);
  });
});
