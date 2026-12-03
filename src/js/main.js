/* ==========================================================================
   Silogerz — main.js (vanilla, no libraries)
   Soft reveals, rotating hero, silog builder, menu filter, order form.
   Everything works without JS; with "reduce motion" nothing moves on its own.
   ========================================================================== */
(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const body = document.body;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const peso = (n) => (n === 0 ? "Libre" : "₱" + n);

  const dataEl = document.getElementById("silog-data");
  const silogs = dataEl ? JSON.parse(dataEl.textContent) : [];
  const bySlug = Object.fromEntries(silogs.map((s) => [s.slug, s]));

  /* ------------------------------------------------------------------
     Mobile nav
     ------------------------------------------------------------------ */
  const menuBtn = $(".menu-btn");
  const nav = $("#nav");
  const setNav = (open) => {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    body.classList.toggle("nav-open", open);
  };
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => setNav(menuBtn.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && body.classList.contains("nav-open")) { setNav(false); menuBtn.focus(); }
    });
    document.addEventListener("click", (e) => {
      if (body.classList.contains("nav-open") && !e.target.closest(".header")) setNav(false);
    });
    window.matchMedia("(min-width: 861px)").addEventListener("change", (e) => e.matches && setNav(false));
  }

  /* ------------------------------------------------------------------
     Header: frosted background once the page scrolls
     ------------------------------------------------------------------ */
  const header = $(".header");
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------
     Soft reveal on scroll
     ------------------------------------------------------------------ */
  const revealTargets = $$("[data-reveal]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    revealTargets.forEach((el) => io.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-in"));
  }

  /* ------------------------------------------------------------------
     Plates turn a little as you scroll ([data-spin])
     ------------------------------------------------------------------ */
  const spinners = $$("[data-spin]");
  if (!reduceMotion && spinners.length) {
    let ticking = false;
    const spin = () => {
      spinners.forEach((el) => {
        const r = el.getBoundingClientRect();
        const progress = (window.innerHeight - r.top) / (window.innerHeight + r.height);
        el.style.setProperty("--spin", ((progress - 0.5) * 50).toFixed(2) + "deg");
      });
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(spin); } }, { passive: true });
    spin();
  }

  /* ------------------------------------------------------------------
     Plate swap helper (hero + builder): spin the old plate out, new one in
     ------------------------------------------------------------------ */
  const showPlate = (root, slug) => {
    $$("[data-plate]", root).forEach((p) => {
      const on = p.dataset.plate === slug;
      if (!on && p.classList.contains("is-active")) {
        p.classList.add("is-leaving");
        setTimeout(() => p.classList.remove("is-leaving"), 900);
      }
      p.classList.toggle("is-active", on);
    });
  };

  /* ------------------------------------------------------------------
     Hero: the silog family takes turns
     ------------------------------------------------------------------ */
  const hero = $("[data-cycle]");
  if (hero && silogs.length && !reduceMotion) {
    const word = $("[data-cycle-word]", hero);
    const name = $("[data-cycle-name]", hero);
    const price = $("[data-cycle-price]", hero);
    const sticker = $(".sticker--price", hero);
    let i = 0;
    let timer = null;

    const setLong = (s) => (s.ulam.length > 8 ? word.setAttribute("data-long", "") : word.removeAttribute("data-long"));
    setLong(silogs[0]);

    const next = () => {
      i = (i + 1) % silogs.length;
      const s = silogs[i];
      word.classList.add("is-out");
      sticker && sticker.classList.add("is-out");
      showPlate(hero, s.slug);
      setTimeout(() => {
        word.textContent = s.ulam + ".";
        setLong(s);
        if (name) name.textContent = s.name;
        if (price) price.textContent = peso(s.price);
        word.classList.remove("is-out");
        sticker && sticker.classList.remove("is-out");
      }, 450);
    };
    const start = () => { if (!timer) timer = setInterval(next, 3200); };
    const stop = () => { clearInterval(timer); timer = null; };

    // Only rotate while the hero is on screen and the tab is visible
    new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stop())).observe(hero);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  }

  /* ------------------------------------------------------------------
     Silog builder
     ------------------------------------------------------------------ */
  const builder = $(".builder");
  if (builder && silogs.length) {
    const field = (key) => $('[data-b="' + key + '"]', builder);
    const chips = $$("[data-pick]", builder);
    const nameEl = $(".builder_name", builder);

    chips.forEach((chip) => chip.addEventListener("click", () => {
      const s = bySlug[chip.dataset.pick];
      if (!s) return;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      showPlate(builder, s.slug);
      field("ulam").textContent = s.parts[0];
      field("si").textContent = s.parts[1];
      field("log").textContent = s.parts[2];
      field("protein").textContent = s.protein;
      field("desc").textContent = s.desc;
      field("price").textContent = peso(s.price);
      // replay the soft pop-in on the name tiles
      nameEl.querySelectorAll(".part").forEach((p) => {
        p.style.animation = "none";
        void p.offsetWidth;
        p.style.animation = "";
      });
    }));
  }

  /* ------------------------------------------------------------------
     Menu filter (home): Lahat / Classics / Dagat / Specials
     ------------------------------------------------------------------ */
  const filterBtns = $$("[data-filter]");
  const cards = $$("[data-cards] .card");
  filterBtns.forEach((btn) => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    let n = 0;
    cards.forEach((card) => {
      const show = f === "all" || card.dataset.cat === f;
      card.classList.toggle("is-hidden", !show);
      card.classList.remove("is-shown");
      if (show) {
        card.classList.add("is-in");
        card.style.setProperty("--n", n++);
        void card.offsetWidth;
        card.classList.add("is-shown");
      }
    });
  }));

  /* ------------------------------------------------------------------
     Order form — sends via fetch to a form service (e.g. Formspree)
     ------------------------------------------------------------------ */
  $$("form.form").forEach((form) => {
    const status = $(".form_status", form);
    const btn = $('[type="submit"]', form);
    const say = (msg, state) => {
      if (!status) return;
      status.textContent = msg;
      status.dataset.state = state || "";
    };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const action = form.getAttribute("action") || "";
      if (!action || action === "#") {
        say("Online ordering isn't connected yet. Please call or text us instead.", "error");
        return;
      }
      btn && (btn.disabled = true);
      say("Ipinapadala…", "pending");
      try {
        const res = await fetch(action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        say("Salamat! We got your order and will text you to confirm.", "success");
      } catch (err) {
        say("Sorry, something went wrong. Please try again or call us.", "error");
      } finally {
        btn && (btn.disabled = false);
      }
    });
  });
})();
