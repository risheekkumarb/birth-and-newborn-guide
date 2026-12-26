/* ==========================================================================
   Birth, Labor & Newborn Care Hub — Shared Interactive Utilities
   ========================================================================== */

(function () {
  const THEME_KEY = "bnc_theme_v1";
  const CHECKLIST_KEY = "bnc_checklist_v1";
  const CUSTOM_ITEMS_KEY = "bnc_custom_items_v1";
  const DECISIONS_KEY = "bnc_decisions_v1";

  // 1. Apply saved night-mode preference immediately
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "night") {
    document.documentElement.setAttribute("data-theme", "night");
  }

  window.BNCHub = {
    CHECKLIST_KEY,
    CUSTOM_ITEMS_KEY,
    DECISIONS_KEY,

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
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(isNight));
      btn.innerHTML = isNight ? "☀️ Day" : "🌙 2 a.m. Night";
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Theme toggle wiring
    updateThemeButtons();
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => window.BNCHub.toggleTheme());
    });

    // Mobile menu toggle
    const menuBtn = document.querySelector("[data-menu-toggle]");
    const navLinks = document.querySelector(".nav-links");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
    }

    // Active TOC scroll-spy
    const tocLinks = Array.from(document.querySelectorAll(".toc-list a[href^='#']"));
    if (tocLinks.length > 0 && "IntersectionObserver" in window) {
      const sections = tocLinks
        .map((a) => document.querySelector(a.getAttribute("href")))
        .filter(Boolean);

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = "#" + entry.target.id;
              tocLinks.forEach((a) => {
                a.classList.toggle("active", a.getAttribute("href") === id);
              });
            }
          });
        },
        { rootMargin: "-18% 0px -70% 0px", threshold: 0.01 }
      );

      sections.forEach((sec) => observer.observe(sec));
    }
  });
})();
