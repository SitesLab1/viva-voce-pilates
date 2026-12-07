/* Viva Você Pilates & Fisioterapia: comportamento da página.
   Edite o bloco CONFIG para trocar contatos, horários, planos e textos variáveis.
   Efeitos inspirados no React Bits, recriados em JS puro. */

const CONFIG = {
  siteUrl: "https://siteslab1.github.io/viva-voce-pilates/",
  whatsapp: {
    number: "5571999502787",
    message: "Olá! Vi o site do Viva Você Pilates e gostaria de agendar uma aula experimental."
  },
  instagram: "https://www.instagram.com/jaidecleto",
  address: "R. Acácia Amarela, 101, Jardim das Margaridas, Salvador-BA, 41502-310",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Studio+Viva+Voc%C3%AA+Pilates+e+Fisioterapia+Salvador",
  rating: { score: "5,0", count: 25 },
  hours: [
    { day: "Segunda", open: "06:30", close: "20:00" },
    { day: "Terça", open: "05:30", close: "21:00" },
    { day: "Quarta", open: "06:30", close: "20:00" },
    { day: "Quinta", open: "05:30", close: "21:00" },
    { day: "Sexta", open: "06:30", close: "13:00" },
    { day: "Sábado", open: null, close: null },
    { day: "Domingo", open: null, close: null }
  ],
  plans: [
    { name: "2x por semana", price: 220, featured: true },
    { name: "3x por semana", price: 290, featured: false }
  ]
  // testimonials e faq entram nas próximas etapas
};

(() => {
  const doc = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Links de WhatsApp a partir do CONFIG */
  const waUrl = `https://wa.me/${CONFIG.whatsapp.number}?text=${encodeURIComponent(CONFIG.whatsapp.message)}`;
  document.querySelectorAll("[data-wa]").forEach((a) => { a.href = waUrl; });

  /* Imagens abaixo da dobra: depois do carregamento inicial, buscar todas em segundo plano
     (assim não "pipocam" ao rolar). Mantém o lazy nativo enquanto a página carrega. */
  const preload = () => document.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = "eager"; });
  const afterLoad = () => ("requestIdleCallback" in window ? requestIdleCallback(preload, { timeout: 1500 }) : setTimeout(preload, 300));
  if (document.readyState === "complete") afterLoad(); else window.addEventListener("load", afterLoad, { once: true });

  /* Cabeçalho: vira pílula e barra de progresso (efeito 16) */
  const header = document.querySelector(".header");
  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.getElementById("menu");
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-pill", y > 24);
    const max = doc.scrollHeight - window.innerHeight;
    header.style.setProperty("--p", max > 0 ? Math.min(1, y / max).toFixed(4) : "0");
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  const setMenu = (open) => {
    header.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };
  menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); }
  });

  /* Entrada suave ao rolar (efeito 3): uma vez, escalonada */
  const items = document.querySelectorAll("[data-reveal]");
  if (!reduced && "IntersectionObserver" in window && items.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0, rootMargin: "0px 0px 14% 0px" });
    items.forEach((el) => {
      const group = el.closest("[data-reveal-group]");
      if (group) el.style.setProperty("--d", [...group.querySelectorAll("[data-reveal]")].indexOf(el));
      el.classList.add("is-pending");
      io.observe(el);
    });
  }

  /* Botão WhatsApp magnético (efeito 6): atração de 25% a até 140px */
  const magnets = [...document.querySelectorAll("[data-magnet]")];
  if (!reduced && finePointer && magnets.length) {
    let raf = 0;
    let px = 0, py = 0;
    const update = () => {
      raf = 0;
      magnets.forEach((el) => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const dx = px - cx, dy = py - cy;
        const near = Math.hypot(dx, dy) < 140 + Math.max(r.width, r.height) / 2;
        el.style.transform = near ? `translate(${(dx * 0.25).toFixed(1)}px, ${(dy * 0.25).toFixed(1)}px)` : "";
      });
    };
    window.addEventListener("pointermove", (e) => {
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    }, { passive: true });
  }

  /* Textos vindos do CONFIG: links, preços e horários */
  document.querySelectorAll("[data-maps]").forEach((a) => { a.href = CONFIG.mapsUrl; });
  document.querySelectorAll("[data-insta]").forEach((a) => { a.href = CONFIG.instagram; });
  const brl = (n) => `R$ ${n.toLocaleString("pt-BR")}`;
  document.querySelectorAll("[data-plan]").forEach((card) => {
    const plan = CONFIG.plans[Number(card.dataset.plan)];
    if (!plan) return;
    card.querySelector("[data-price]").textContent = brl(plan.price);
    const link = card.querySelector("[data-wa-plan]");
    const msg = `Olá! Vi o site do Viva Você Pilates e gostaria de saber mais sobre o plano de ${plan.name}.`;
    link.href = `https://wa.me/${CONFIG.whatsapp.number}?text=${encodeURIComponent(msg)}`;
  });
  const hoursEl = document.getElementById("hours");
  if (hoursEl) {
    hoursEl.innerHTML = "";
    CONFIG.hours.forEach((h) => {
      const li = document.createElement("li");
      const d = document.createElement("span");
      const t = document.createElement("span");
      d.textContent = h.day;
      t.textContent = h.open ? `${h.open} às ${h.close}` : "Fechado";
      li.append(d, t);
      hoursEl.append(li);
    });
  }

  /* Contador (efeito 4): dispara ao entrar na tela */
  const counters = document.querySelectorAll("[data-count]");
  if (!reduced && "IntersectionObserver" in window) {
    const fmt = (v, dec) => v.toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    const co = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        co.unobserve(en.target);
        const el = en.target;
        const to = parseFloat(el.dataset.count);
        const dec = Number(el.dataset.decimals || 0);
        const t0 = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - t0) / 1600);
          const e = 1 - Math.pow(1 - p, 3);
          el.textContent = fmt(to * e, dec);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => co.observe(el));
  }

  /* Manifesto que se preenche ao rolar (efeito 13) */
  const fill = document.querySelector("[data-fill]");
  if (fill && !reduced) {
    const words = [];
    const wrap = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(part); return; }
            const s = document.createElement("span");
            s.className = "fw";
            s.textContent = part;
            words.push(s);
            frag.append(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) {
          wrap(n);
        }
      });
    };
    wrap(fill);
    const paint = () => {
      const r = fill.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.45 + r.height)));
      const n = words.length;
      words.forEach((w, i) => {
        const k = Math.min(1, Math.max(0, p * (n + 2) - i));
        w.style.setProperty("--o", (0.18 + 0.82 * k).toFixed(3));
      });
    };
    let paintQueued = false;
    window.addEventListener("scroll", () => {
      if (paintQueued) return;
      paintQueued = true;
      requestAnimationFrame(() => { paintQueued = false; paint(); });
    }, { passive: true });
    paint();
  }

  /* Lótus que respira: legenda inspire/expire (efeito 15) */
  const label = document.querySelector("[data-breathe]");
  if (label && !reduced) {
    let inhale = true;
    label.textContent = "inspire";
    setInterval(() => { inhale = !inhale; label.textContent = inhale ? "inspire" : "expire"; }, 4000);
  }

  /* Faixa de depoimentos: setas (efeito 9) */
  const strip = document.getElementById("strip");
  document.querySelectorAll("[data-strip]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = strip.querySelector(".tcard");
      const step = card ? card.getBoundingClientRect().width + 24 : 300;
      strip.scrollBy({ left: Number(btn.dataset.strip) * step, behavior: reduced ? "auto" : "smooth" });
    });
  });
  if (strip) {
    strip.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        strip.scrollBy({ left: dir * 320, behavior: reduced ? "auto" : "smooth" });
      }
    });
  }

  /* FAQ (efeito 14): um aberto por vez, aria-expanded */
  const accBtns = document.querySelectorAll(".acc__btn");
  accBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      accBtns.forEach((b) => b.setAttribute("aria-expanded", "false"));
      btn.setAttribute("aria-expanded", String(!open));
    });
  });

  /* Cartões de plano com holofote (efeito 5) */
  if (!reduced && finePointer) {
    document.querySelectorAll(".plan").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
        card.classList.add("is-lit");
      });
      card.addEventListener("pointerleave", () => card.classList.remove("is-lit"));
    });
  }

  /* Brilho que atravessa a foto (efeito 11): no toque, dispara uma vez */
  if (!reduced) {
    document.querySelectorAll(".media").forEach((m) => {
      m.addEventListener("touchstart", () => {
        m.classList.remove("shine");
        void m.offsetWidth;
        m.classList.add("shine");
      }, { passive: true });
    });
  }

  /* Pétalas flutuantes no CTA final (efeito 10): 12, ou 5 em aparelho fraco */
  const cta = document.querySelector(".cta");
  if (cta && !reduced && "IntersectionObserver" in window) {
    const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 2;
    const colors = ["#8BD218", "#2345C8", "#F5A000", "#7A24D6", "#3F7A25"];
    const po = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      po.disconnect();
      const n = weak ? 5 : 12;
      for (let i = 0; i < n; i++) {
        const p = document.createElement("span");
        p.className = "petal-float";
        p.setAttribute("aria-hidden", "true");
        p.style.left = `${Math.random() * 96}%`;
        p.style.background = colors[i % colors.length];
        p.style.setProperty("--t", `${7 + Math.random() * 5}s`);
        p.style.setProperty("--dl", `${Math.random() * 6}s`);
        p.style.setProperty("--dx", `${Math.round(-40 + Math.random() * 100)}px`);
        cta.append(p);
      }
    }, { threshold: 0.2 });
    po.observe(cta);
  }
})();
