/**
 * ==========================================================================
 * THEME — Dark/Light toggle with localStorage persistence
 * ==========================================================================
 */

const Theme = {
  STORAGE_KEY: "portfolio-theme",
  toggle: null,

  init() {
    this.toggle = Utils.$("#theme-toggle");
    const saved = localStorage.getItem(this.STORAGE_KEY);

    /* Default light — preserves HarisMedia logo contrast on white navbar */
    document.documentElement.setAttribute("data-theme", saved || "light");

    if (this.toggle) {
      this.toggle.addEventListener("click", (e) => this.switch(e));
    }
  },

  switch(e) {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";

    /* Morphing clip-path transition */
    const overlay = document.createElement("div");
    overlay.className = "theme-transition-overlay";
    if (e) {
      overlay.style.setProperty("--x", `${(e.clientX / window.innerWidth) * 100}%`);
      overlay.style.setProperty("--y", `${(e.clientY / window.innerHeight) * 100}%`);
    }
    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
      overlay.classList.add("is-active");
      setTimeout(() => {
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem(this.STORAGE_KEY, next);
        setTimeout(() => overlay.remove(), 600);
      }, 300);
    });
  },

  get current() {
    return document.documentElement.getAttribute("data-theme") || "light";
  },
};

window.Theme = Theme;
