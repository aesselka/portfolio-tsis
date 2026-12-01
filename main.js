(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = matchMedia("(pointer: coarse)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  const intro = document.querySelector(".intro");
  const sticky = document.getElementById("sticky");
  const reveal = document.getElementById("reveal");
  const dot = document.querySelector(".cursor-dot");
  const glow = document.querySelector(".cursor-glow");

  const mouse = { x: innerWidth / 2, y: innerHeight / 2, seen: false };
  const glowPos = { x: mouse.x, y: mouse.y };
  const lens = { x: innerWidth * 0.62, y: innerHeight * 0.5, r: 0 };
  let progress = 0;

  addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.seen = true;
  }, { passive: true });

  document.addEventListener("pointerover", (e) => {
    dot.classList.toggle("is-hover", !!e.target.closest("[data-cursor='hover']"));
  });

  function onScroll() {
    const rect = intro.getBoundingClientRect();
    progress = clamp(-rect.top / (rect.height - innerHeight));

    // thin bar first (ref #2), then it opens up to the full screen (ref #3 → #4)
    const b = clamp(progress / 0.62);
    const height = b < 0.18 ? (b / 0.18) * 0.035 : 0.035 + ((b - 0.18) / 0.82) * 0.965;
    sticky.style.setProperty("--inset", `${(1 - height) * 50}%`);
    sticky.style.setProperty("--inner", clamp((progress - 0.58) / 0.3).toFixed(3));
    sticky.style.setProperty("--p", progress.toFixed(3));
    document.body.classList.toggle("is-dark", progress > 0.45);
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();


  /* ---------- languages (KK / RU / EN) ---------- */
  const LANGS = ["kk", "ru", "en"];
  const dict = window.I18N || {};
  const store = {
    get() { try { return localStorage.getItem("lang"); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem("lang", v); } catch (e) { /* storage blocked: ignore */ } }
  };
  function pickLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    const saved = store.get();
    if (LANGS.includes(saved)) return saved;
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return nav === "kk" ? "kk" : nav === "ru" ? "ru" : "en";
  }
  let lang = "en";
  const t = (key) => (dict[lang] && dict[lang][key]) || (dict.en && dict.en[key]) || "";
  function applyLang(next) {
    lang = LANGS.includes(next) ? next : "en";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = t(el.dataset.i18n);
      if (!v) return;
      if (el.tagName === "TITLE") document.title = v.replace(/<[^>]+>/g, "");
      else el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":");
        const v = t(key);
        if (attr && v) el.setAttribute(attr.trim(), v);
      });
    });
    document.querySelectorAll(".lang__btn").forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.querySelectorAll(".form__err").forEach((e) => { if (e.textContent) e.textContent = t(e.dataset.key); });
    store.set(lang);
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);
  }
  document.querySelectorAll(".lang__btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));
  applyLang(pickLang());

  /* ---------- contact form (client-side only, opens mail app) ---------- */
  const form = document.getElementById("contact-form");
  if (form) {
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const rules = [
      { el: form.elements.name, err: "e-name", key: "form.err.name", ok: (v) => v.trim().length >= 2 },
      { el: form.elements.email, err: "e-email", key: "form.err.email", ok: (v) => EMAIL_RE.test(v.trim()) },
      { el: form.elements.message, err: "e-msg", key: "form.err.msg", ok: (v) => v.trim().length >= 10 }
    ];
    const check = (r) => {
      const good = r.ok(r.el.value);
      const box = document.getElementById(r.err);
      box.dataset.key = r.key;
      box.textContent = good ? "" : t(r.key);
      r.el.setAttribute("aria-invalid", good ? "false" : "true");
      return good;
    };
    rules.forEach((r) => r.el.addEventListener("blur", () => check(r)));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const results = rules.map(check);
      if (results.includes(false)) {
        rules[results.indexOf(false)].el.focus();
        return;
      }
      const body = `${form.elements.message.value.trim()}\n\n— ${form.elements.name.value.trim()} (${form.elements.email.value.trim()})`;
      document.getElementById("form-status").textContent = t("form.ok");
      location.href = "mailto:a.bazhikey@gmail.com?subject=" + encodeURIComponent(t("form.subject")) + "&body=" + encodeURIComponent(body);
    });
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal-up").forEach((el) => io.observe(el));

  if (reduce) {
    reveal.style.setProperty("--r", "0px");
    return;
  }

  const baseR = () => Math.max(120, Math.min(innerWidth, innerHeight) * 0.2);

  function tick(t) {
    if (!coarse) {
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      glowPos.x += (mouse.x - glowPos.x) * 0.12;
      glowPos.y += (mouse.y - glowPos.y) * 0.12;
      glow.style.transform = `translate3d(${glowPos.x}px, ${glowPos.y}px, 0)`;
    }

    // lens target: the cursor, or a slow drift on touch screens / before the mouse moves
    let tx, ty;
    if (coarse || !mouse.seen) {
      const s = t / 1000;
      tx = innerWidth * (0.5 + 0.28 * Math.sin(s * 0.6));
      ty = innerHeight * (0.5 + 0.16 * Math.sin(s * 0.9 + 1));
    } else {
      tx = mouse.x;
      ty = mouse.y;
    }
    const heroVisible = progress < 0.1;
    const tr = heroVisible ? baseR() * (1 - progress * 6) : 0;
    lens.x += (tx - lens.x) * 0.16;
    lens.y += (ty - lens.y) * 0.16;
    lens.r += (tr - lens.r) * 0.1;
    reveal.style.setProperty("--x", `${lens.x}px`);
    reveal.style.setProperty("--y", `${lens.y}px`);
    reveal.style.setProperty("--r", `${Math.max(0, lens.r).toFixed(1)}px`);

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
