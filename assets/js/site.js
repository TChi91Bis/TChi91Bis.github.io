(function () {
  "use strict";

  const THEME_KEY = "tchi91bis-theme";

  /* 1. Theme Toggle (Dark-First, persists user preference) */
  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const next = theme === "light" ? "dark" : "light";
      btn.setAttribute("aria-label", "Switch to " + next + " mode");
      btn.setAttribute("title", "Switch to " + next + " mode");
      btn.setAttribute("aria-pressed", String(theme === "light"));
    });
  }

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = getTheme() === "light" ? "dark" : "light";
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (_) {}
      applyTheme(next);
    });
  });
  applyTheme(getTheme());

  /* 2. Hydrate Google Play / Closed Testing CTAs from PORTFOLIO_CONFIG */
  const cfg = window.PORTFOLIO_CONFIG;
  if (cfg && cfg.apps) {
    const devEmail = (cfg.developer && cfg.developer.email) || "fethi.dechaicha@gmail.com";

    document.querySelectorAll("[data-app-status]").forEach((el) => {
      const appKey = el.getAttribute("data-app-status");
      const app = cfg.apps[appKey];
      if (!app) return;

      const isLive = app.status === "live" && Boolean(app.playStoreUrl);
      const labelEl = el.querySelector("[data-status-text]") || el;
      labelEl.textContent = isLive ? app.liveStatusLabel : app.statusLabel;

      if (el.classList.contains("media-badge")) {
        el.classList.toggle("media-badge--live", isLive);
      } else if (el.classList.contains("pill")) {
        el.classList.toggle("pill--safe", isLive);
        el.classList.toggle("pill--warn", !isLive);
      }
    });

    document.querySelectorAll("[data-store-cta]").forEach((link) => {
      const appKey = link.getAttribute("data-store-cta");
      const app = cfg.apps[appKey];
      if (!app) return;

      const isLive = app.status === "live" && Boolean(app.playStoreUrl);
      const textEl = link.querySelector("[data-cta-text]") || link;

      if (isLive) {
        link.setAttribute("href", app.playStoreUrl);
        link.setAttribute("target", "_blank");
        link.setAttribute("rel", "noopener noreferrer");
        textEl.textContent = "Get it on Google Play";
      } else {
        const subject = encodeURIComponent(app.betaMailtoSubject || ("Closed Testing — " + app.name));
        const body = encodeURIComponent(app.betaMailtoBody || "");
        link.setAttribute("href", "mailto:" + devEmail + "?subject=" + subject + "&body=" + body);
        link.removeAttribute("target");
        link.removeAttribute("rel");
        textEl.textContent = "Join Closed Testing";
      }
    });
  }

  /* 3. Homepage Category Filter */
  const filterBtns = Array.from(document.querySelectorAll("[data-filter]"));
  const filterCards = Array.from(document.querySelectorAll("[data-category]"));

  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        filterCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          card.hidden = selected !== "all" && cat !== selected;
        });
      });
    });
  }

  /* 4. Copy Email Helper */
  document.querySelectorAll("[data-copy-text]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy-text");
      if (!value) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch (_) {
        window.location.href = "mailto:" + value;
      }
    });
  });

  /* 5. Interactive Screenshot Lightbox */
  const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
  if (triggers.length) {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.hidden = true;
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Screenshot viewer");
    lightbox.innerHTML =
      '<div class="lightbox-stage">' +
      '  <img src="" alt="" data-lb-img />' +
      '  <div class="lightbox-bar">' +
      '    <span data-lb-caption></span>' +
      '    <div class="lightbox-controls">' +
      '      <button type="button" class="lightbox-btn" data-lb-prev aria-label="Previous screenshot">&#8592;</button>' +
      '      <button type="button" class="lightbox-btn" data-lb-next aria-label="Next screenshot">&#8594;</button>' +
      '      <button type="button" class="lightbox-btn" data-lb-close aria-label="Close viewer">Close</button>' +
      '    </div>' +
      '  </div>' +
      '</div>';
    document.body.appendChild(lightbox);

    const imgEl = lightbox.querySelector("[data-lb-img]");
    const capEl = lightbox.querySelector("[data-lb-caption]");
    const prevBtn = lightbox.querySelector("[data-lb-prev]");
    const nextBtn = lightbox.querySelector("[data-lb-next]");
    const closeBtn = lightbox.querySelector("[data-lb-close]");

    let activeIndex = 0;
    let lastFocused = null;

    function showSlide(index) {
      activeIndex = (index + triggers.length) % triggers.length;
      const trigger = triggers[activeIndex];
      imgEl.src = trigger.getAttribute("data-lightbox-src");
      imgEl.alt = trigger.getAttribute("data-lightbox-alt") || "";
      const caption = trigger.getAttribute("data-lightbox-caption") || "";
      capEl.textContent = caption + " (" + (activeIndex + 1) + " / " + triggers.length + ")";
    }

    function openLightbox(index) {
      lastFocused = document.activeElement;
      showSlide(index);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    triggers.forEach((btn, idx) => {
      btn.addEventListener("click", () => openLightbox(idx));
    });

    prevBtn.addEventListener("click", () => showSlide(activeIndex - 1));
    nextBtn.addEventListener("click", () => showSlide(activeIndex + 1));
    closeBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showSlide(activeIndex - 1);
      else if (e.key === "ArrowRight") showSlide(activeIndex + 1);
    });
  }
})();
