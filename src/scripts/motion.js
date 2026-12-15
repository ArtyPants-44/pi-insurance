/* ============================================================
   Motion layer
   - [data-reveal]        : fade/slide in once on entering viewport
   - [data-parallax]      : translateY on scroll (speed = attr value)
   - [data-cursor-parallax]: translate toward cursor (hero arrow)
   All of it no-ops under prefers-reduced-motion.
   ============================================================ */

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 1. Scroll reveal ---------- */
function initReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!items.length) return;

  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target); // reveal once, then stop watching
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
  );

  items.forEach((el) => io.observe(el));
}

/* ---------- 2. Scroll parallax ---------- */
function initScrollParallax() {
  const items = [...document.querySelectorAll("[data-parallax]")];
  if (!items.length || reduced) return;

  let ticking = false;

  const update = () => {
    const vh = window.innerHeight;
    items.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.15;
      const rect = el.getBoundingClientRect();
      // progress: -1 (just below viewport) → 1 (just above).
      // Clamped: past the viewport the raw ratio keeps growing, so an
      // element with limited overhang (the hero figure) would translate
      // far enough to expose its own frame edge.
      const raw = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
      const progress = Math.max(-1, Math.min(1, raw));
      const shift = -progress * speed * 100;
      el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
    });
    ticking = false;
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

/* ---------- 3. Cursor parallax (hero arrow) ---------- */
function initCursorParallax() {
  const items = [...document.querySelectorAll("[data-cursor-parallax]")];
  if (!items.length || reduced) return;
  if (window.matchMedia("(pointer: coarse)").matches) return; // skip on touch

  const state = items.map((el) => ({
    el,
    strength: parseFloat(el.dataset.cursorParallax) || 24,
    tx: 0, ty: 0, cx: 0, cy: 0,
  }));

  let targetX = 0, targetY = 0, raf = null;

  const onMove = (e) => {
    // -0.5 → 0.5 across the viewport
    targetX = e.clientX / window.innerWidth - 0.5;
    targetY = e.clientY / window.innerHeight - 0.5;
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const tick = () => {
    let moving = false;
    state.forEach((s) => {
      s.tx = targetX * s.strength;
      s.ty = targetY * s.strength;
      // ease toward target so it drifts rather than snaps
      s.cx += (s.tx - s.cx) * 0.075;
      s.cy += (s.ty - s.cy) * 0.075;
      if (Math.abs(s.tx - s.cx) > 0.05 || Math.abs(s.ty - s.cy) > 0.05) moving = true;
      s.el.style.transform = `translate3d(${s.cx.toFixed(2)}px, ${s.cy.toFixed(2)}px, 0)`;
    });
    raf = moving ? requestAnimationFrame(tick) : null;
  };

  window.addEventListener("mousemove", onMove, { passive: true });
}

/* ---------- 4. Sticky nav state ---------- */
function initNav() {
  const nav = document.querySelector("[data-nav]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const panel = document.querySelector("[data-nav-panel]");

  if (nav) {
    const onScroll = () => nav.classList.toggle("is-stuck", window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (toggle && panel && nav) {
    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      panel.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle.addEventListener("click", () =>
      setOpen(!panel.classList.contains("is-open"))
    );

    panel.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => setOpen(false))
    );

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Close if the viewport grows past the mobile breakpoint while open.
    window.matchMedia("(min-width: 1081px)").addEventListener("change", (e) => {
      if (e.matches) setOpen(false);
    });
  }
}

/* ---------- 5. How-it-works stepper ---------- */
function initStepper() {
  const root = document.querySelector("[data-stepper]");
  if (!root) return;

  const triggers = [...root.querySelectorAll("[data-step-trigger]")];
  const panels = [...root.querySelectorAll("[data-step-panel]")];
  const shots = [...root.querySelectorAll("[data-step-image]")];

  const select = (index) => {
    triggers.forEach((t, i) => {
      t.classList.toggle("is-active", i === index);
      t.setAttribute("aria-selected", String(i === index));
    });
    panels.forEach((p, i) => p.classList.toggle("is-active", i === index));
    shots.forEach((s, i) => s.classList.toggle("is-active", i === index));
  };

  triggers.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("mouseenter", () => select(i));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        const next = (i + 1) % triggers.length;
        triggers[next].focus(); select(next);
      }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = (i - 1 + triggers.length) % triggers.length;
        triggers[prev].focus(); select(prev);
      }
    });
  });

  select(0);
}

/* ---------- 6. Counter roll-up for Our Numbers ---------- */
function initCounters() {
  const counters = [...document.querySelectorAll("[data-count-to]")];
  if (!counters.length) return;

  if (reduced || !("IntersectionObserver" in window)) {
    counters.forEach((el) => (el.textContent = el.dataset.countTo));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.countTo);
      const suffix = el.dataset.countSuffix || "";
      const prefix = el.dataset.countPrefix || "";
      const dur = 1400;
      const start = performance.now();

      const step = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach((el) => io.observe(el));
}

/* ---------- 7. Hero video under reduced motion ---------- */
function initHeroVideo() {
  const video = document.querySelector("[data-hero-video]");
  if (!video || !reduced) return;
  // Freeze on the poster frame rather than looping behind the copy.
  video.removeAttribute("autoplay");
  video.pause();
  video.removeAttribute("loop");
}

/* ---------- 8. Occupation finder ----------
   Live filter over the occupation list, with full keyboard support.
   Matches the label and the extra `terms` on each entry, so "dev"
   finds IT consultants and "payroll" finds bookkeepers. */
function initFinder() {
  const root = document.querySelector("[data-finder]");
  if (!root) return;

  const input = root.querySelector("[data-finder-input]");
  const list = root.querySelector("[data-finder-results]");
  const empty = root.querySelector("[data-finder-empty]");
  const clear = root.querySelector("[data-finder-clear]");
  const items = [...root.querySelectorAll("[data-finder-item]")];
  if (!input || !list) return;

  let active = -1;

  const visible = () => items.filter((el) => !el.hidden);

  const setActive = (i) => {
    const vis = visible();
    items.forEach((el) => {
      el.classList.remove("is-active");
      el.setAttribute("aria-selected", "false");
    });
    active = i;
    if (i >= 0 && vis[i]) {
      vis[i].classList.add("is-active");
      vis[i].setAttribute("aria-selected", "true");
      vis[i].scrollIntoView({ block: "nearest" });
    }
  };

  const open = (state) => {
    root.classList.toggle("is-open", state);
    input.setAttribute("aria-expanded", String(state));
    if (!state) setActive(-1);
  };

  const filter = () => {
    const q = input.value.trim().toLowerCase();
    root.classList.toggle("has-query", q.length > 0);

    let shown = 0;
    items.forEach((el) => {
      const hay = (
        (el.dataset.label || "") + " " + (el.dataset.terms || "")
      ).toLowerCase();
      // every word typed has to appear somewhere in the entry
      const hit = q === "" || q.split(/\s+/).every((w) => hay.includes(w));
      el.hidden = !hit;
      if (hit) shown++;
    });

    if (empty) empty.hidden = shown !== 0;
    setActive(-1);
    open(true);
  };

  input.addEventListener("input", filter);
  input.addEventListener("focus", () => {
    root.classList.add("is-active");
    open(true);
  });

  input.addEventListener("keydown", (e) => {
    const vis = visible();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      open(true);
      setActive(active + 1 >= vis.length ? 0 : active + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(active - 1 < 0 ? vis.length - 1 : active - 1);
    } else if (e.key === "Enter") {
      if (active >= 0 && vis[active]) {
        e.preventDefault();
        vis[active].click();
      }
    } else if (e.key === "Escape") {
      open(false);
      input.blur();
    }
  });

  if (clear) {
    clear.addEventListener("click", () => {
      input.value = "";
      filter();
      input.focus();
    });
  }

  document.addEventListener("click", (e) => {
    if (!root.contains(e.target)) {
      root.classList.remove("is-active");
      open(false);
    }
  });
}

/* ---------- 9. FAQ accordion ----------
   Height is animated from the measured content, so it stays smooth
   whatever the answer length. */
function initAccordion() {
  const items = [...document.querySelectorAll("[data-accordion-item]")];
  if (!items.length) return;

  items.forEach((item) => {
    const btn = item.querySelector("[data-accordion-trigger]");
    const panel = item.querySelector("[data-accordion-panel]");
    if (!btn || !panel) return;

    const close = () => {
      item.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      panel.style.height = "0px";
    };
    const openIt = () => {
      item.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
      panel.style.height = reduced ? "auto" : panel.scrollHeight + "px";
    };

    close();

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      // one at a time
      items.forEach((other) => {
        if (other === item) return;
        const ob = other.querySelector("[data-accordion-trigger]");
        const op = other.querySelector("[data-accordion-panel]");
        other.classList.remove("is-open");
        if (ob) ob.setAttribute("aria-expanded", "false");
        if (op) op.style.height = "0px";
      });
      isOpen ? close() : openIt();
    });

    // keep an open panel correct when the text reflows
    window.addEventListener("resize", () => {
      if (item.classList.contains("is-open")) {
        panel.style.height = panel.scrollHeight + "px";
      }
    }, { passive: true });
  });
}

function init() {
  initReveal();
  initFinder();
  initAccordion();
  initHeroVideo();
  initScrollParallax();
  initCursorParallax();
  initNav();
  initStepper();
  initCounters();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
