/* ==========================================================================
   Birth, Labor & Newborn Care Hub — Shared Interactive Utilities
   ========================================================================== */

(function () {
  const THEME_KEY = "bnc_theme_v1";
  const CHECKLIST_KEY = "bnc_checklist_v1";
  const CUSTOM_ITEMS_KEY = "bnc_custom_items_v1";
  const DECISIONS_KEY = "bnc_decisions_v1";

  // Apply saved night-mode preference immediately (avoids flash)
  if (localStorage.getItem(THEME_KEY) === "night") {
    document.documentElement.setAttribute("data-theme", "night");
  }

  const CHEVRON_SVG =
    "<svg viewBox='0 0 20 20' width='16' height='16' aria-hidden='true'><path d='M5 7.5l5 5 5-5' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/></svg>";

  window.BNCHub = {
    CHECKLIST_KEY,
    CUSTOM_ITEMS_KEY,
    DECISIONS_KEY,
    CHEVRON_SVG,

    getChecklistState() {
      try {
        return JSON.parse(localStorage.getItem(CHECKLIST_KEY) || "{}");
      } catch {
        return {};
      }
    },
    saveChecklistState(state) {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state));
    },
    getDecisionsState() {
      try {
        return JSON.parse(localStorage.getItem(DECISIONS_KEY) || "{}");
      } catch {
        return {};
      }
    },
    saveDecisionsState(state) {
      localStorage.setItem(DECISIONS_KEY, JSON.stringify(state));
    },
    escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    },
    toggleTheme() {
      const isNight = document.documentElement.getAttribute("data-theme") === "night";
      if (isNight) {
        document.documentElement.removeAttribute("data-theme");
        localStorage.setItem(THEME_KEY, "day");
      } else {
        document.documentElement.setAttribute("data-theme", "night");
        localStorage.setItem(THEME_KEY, "night");
      }
      updateThemeButtons();
    }
  };

  function updateThemeButtons() {
    const isNight = document.documentElement.getAttribute("data-theme") === "night";
    const compact = window.matchMedia("(max-width: 480px)").matches;
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(isNight));
      btn.innerHTML = isNight ? "☀️ Day" : compact ? "🌙 Night" : "🌙 2 a.m. Night";
    });
  }

  /* ---------- Reading progress + back-to-top ---------- */
  function setupScrollCues() {
    const header = document.querySelector(".site-header");
    let bar = null;
    if (header) {
      const wrap = document.createElement("div");
      wrap.className = "read-progress";
      wrap.innerHTML = "<span></span>";
      header.appendChild(wrap);
      bar = wrap.querySelector("span");
    }

    const toTop = document.createElement("button");
    toTop.type = "button";
    toTop.className = "to-top no-print";
    toTop.setAttribute("aria-label", "Back to top");
    toTop.innerHTML =
      "<svg viewBox='0 0 20 20' width='18' height='18' aria-hidden='true'><path d='M5 12.5l5-5 5 5' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/></svg>";
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.body.appendChild(toTop);

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
        if (bar) bar.style.width = pct + "%";
        toTop.classList.toggle("show", window.scrollY > 700);
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  /* ---------- Mobile-collapsible TOC ---------- */
  function setupMobileToc() {
    const toc = document.querySelector(".toc-sidebar");
    if (!toc) return;
    const title = toc.querySelector(".toc-title");
    if (!title) return;
    const mq = window.matchMedia("(max-width: 980px)");
    const apply = () => toc.classList.toggle("toc-collapsed", mq.matches);
    apply();
    mq.addEventListener("change", apply);
    title.setAttribute("role", "button");
    title.setAttribute("tabindex", "0");
    const toggle = () => {
      if (mq.matches) toc.classList.toggle("toc-collapsed");
    };
    title.addEventListener("click", toggle);
    title.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
    toc.querySelectorAll(".toc-list a").forEach((a) =>
      a.addEventListener("click", () => {
        if (mq.matches) toc.classList.add("toc-collapsed");
      })
    );
  }

  /* ---------- Collapsible class modules (Labor Class page) ---------- */
  function setupCollapsibleModules() {
    const mods = Array.from(document.querySelectorAll(".class-module"));
    if (!mods.length) return;

    function setOpen(mod, open) {
      mod.classList.toggle("is-open", open);
      const head = mod.querySelector(".module-head");
      if (head) head.setAttribute("aria-expanded", String(open));
    }

    mods.forEach((mod) => {
      const header = mod.querySelector(":scope > .section-header");
      if (!header) return;

      const body = document.createElement("div");
      body.className = "module-body";
      while (header.nextSibling) body.appendChild(header.nextSibling);

      const head = document.createElement("div");
      head.className = "module-head";
      head.setAttribute("role", "button");
      head.setAttribute("tabindex", "0");
      head.setAttribute("aria-expanded", "false");
      mod.insertBefore(head, header);
      head.appendChild(header);

      // Topic preview chips built from the module's own sub-headings
      const titles = Array.from(body.querySelectorAll("h3, h4"))
        .map((h) => h.textContent.replace(/\s+/g, " ").trim())
        .filter(Boolean);
      const uniq = [...new Set(titles)];
      if (uniq.length) {
        const chips = document.createElement("div");
        chips.className = "module-chips";
        uniq.slice(0, 4).forEach((t) => {
          const c = document.createElement("span");
          c.className = "module-chip";
          c.textContent = t.length > 44 ? t.slice(0, 42) + "…" : t;
          chips.appendChild(c);
        });
        if (uniq.length > 4) {
          const more = document.createElement("span");
          more.className = "module-chip";
          more.textContent = `+${uniq.length - 4} more`;
          chips.appendChild(more);
        }
        header.appendChild(chips);
      }

      const chev = document.createElement("span");
      chev.className = "module-chevron";
      chev.innerHTML = CHEVRON_SVG;
      head.appendChild(chev);

      mod.appendChild(body);
      mod.classList.add("is-collapsible");

      const toggle = () => setOpen(mod, !mod.classList.contains("is-open"));
      head.addEventListener("click", toggle);
      head.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });

    // Expand / collapse all toolbar
    const toolbar = document.createElement("div");
    toolbar.className = "module-toolbar no-print";
    toolbar.innerHTML = `
      <span class="hint">💡 Tap any module to expand it — topic chips preview what's inside.</span>
      <button type="button" class="btn btn--secondary btn--sm" data-expand-all>Expand all</button>
      <button type="button" class="btn btn--secondary btn--sm" data-collapse-all>Collapse all</button>`;
    const anchor = document.getElementById("class-search-count");
    if (anchor && anchor.parentNode) {
      anchor.parentNode.appendChild(toolbar);
    } else {
      mods[0].parentNode.insertBefore(toolbar, mods[0]);
    }
    toolbar.querySelector("[data-expand-all]").addEventListener("click", () =>
      mods.forEach((m) => m.style.display !== "none" && setOpen(m, true))
    );
    toolbar.querySelector("[data-collapse-all]").addEventListener("click", () =>
      mods.forEach((m) => setOpen(m, false))
    );

    // Open module when navigated to via TOC / hash links
    function openFromHash(hash) {
      if (!hash || hash.length < 2) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      const mod = target.classList.contains("class-module") ? target : target.closest(".class-module");
      if (mod) setOpen(mod, true);
    }
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href^='#']");
      if (a) openFromHash(a.getAttribute("href"));
    });
    window.addEventListener("hashchange", () => openFromHash(location.hash));
    if (location.hash) {
      openFromHash(location.hash);
      const t = document.getElementById(location.hash.slice(1));
      if (t) setTimeout(() => t.scrollIntoView(), 60);
    } else {
      // Open the first module of Day 1 and Day 2 by default so the page feels immediately rich
      ["m01", "d2-01"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) setOpen(el, true);
      });
    }

    // Auto-expand matches while searching
    const search = document.getElementById("class-search");
    if (search) {
      search.addEventListener("input", () => {
        if (search.value.trim()) {
          mods.forEach((m) => setOpen(m, m.style.display !== "none"));
        }
      });
    }
  }

  /* ---------- Scroll-spy for sidebar TOC ---------- */
  function setupScrollSpy() {
    const tocLinks = Array.from(document.querySelectorAll(".toc-list a[href^='#']"));
    if (!tocLinks.length || !("IntersectionObserver" in window)) return;
    const sections = tocLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            tocLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-18% 0px -70% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  /* ---------- Mobile swipe wrappers for wide SVGs & tables ---------- */
  function setupMobileSwipeContainers() {
    document.querySelectorAll(".diagram-card svg[viewBox]").forEach((svg) => {
      const vb = (svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
      if (vb.length === 4 && vb[2] >= 600 && !svg.closest(".svg-scroll-wrap")) {
        svg.setAttribute("data-wide-svg", "true");
        const hint = document.createElement("div");
        hint.className = "swipe-hint no-print";
        hint.setAttribute("aria-hidden", "true");
        hint.textContent = "← Swipe diagram →";
        const wrap = document.createElement("div");
        wrap.className = "svg-scroll-wrap";
        svg.parentNode.insertBefore(hint, svg);
        svg.parentNode.insertBefore(wrap, svg);
        wrap.appendChild(svg);
      }
    });

    document.querySelectorAll(".table-wrap").forEach((tw) => {
      if (tw.previousElementSibling && tw.previousElementSibling.classList.contains("swipe-hint")) return;
      const hint = document.createElement("div");
      hint.className = "swipe-hint no-print";
      hint.setAttribute("aria-hidden", "true");
      hint.textContent = "← Swipe table →";
      tw.parentNode.insertBefore(hint, tw);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateThemeButtons();
    window.matchMedia("(max-width: 480px)").addEventListener("change", updateThemeButtons);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) =>
      btn.addEventListener("click", () => window.BNCHub.toggleTheme())
    );

    const menuBtn = document.querySelector("[data-menu-toggle]");
    const navLinks = document.querySelector(".nav-links");
    if (menuBtn && navLinks) {
      const closeMenu = () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      };
      menuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
      document.addEventListener("click", (e) => {
        if (navLinks.classList.contains("open") && !e.target.closest(".site-header")) {
          closeMenu();
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && navLinks.classList.contains("open")) closeMenu();
      });
    }

    setupMobileSwipeContainers();
    setupCollapsibleModules();
    setupScrollSpy();
    setupMobileToc();
    setupScrollCues();
  });
})();
