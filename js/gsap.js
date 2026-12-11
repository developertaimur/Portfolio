/**
 * ==========================================================================
 * GSAP — Minimal chrome only (no reveals / particles / spotlight)
 * ==========================================================================
 */

const GSAPAnimations = {
  init() {
    this.initScrollProgress();
    this.initScrollIndicator();
    this.initScrollTop();
  },

  /** Top scroll progress bar */
  initScrollProgress() {
    const bar = Utils.$(".scroll-progress");
    if (!bar) return;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      bar.style.width = `${progress * 100}%`;
    };

    window.addEventListener("scroll", Utils.throttle(update, 50), { passive: true });
    update();
  },

  /** Circular scroll percentage */
  initScrollIndicator() {
    const circle = Utils.$(".scroll-indicator__progress");
    const text = Utils.$(".scroll-indicator__text");
    if (!circle) return;

    const circumference = 126;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      circle.style.strokeDashoffset = circumference - progress * circumference;
      if (text) text.textContent = `${Math.round(progress * 100)}`;
    };

    window.addEventListener("scroll", Utils.throttle(update, 50), { passive: true });
    update();
  },

  /** Scroll to top button */
  initScrollTop() {
    const btn = Utils.$("#scroll-top");
    if (!btn) return;

    const update = () => {
      if (window.scrollY > 500) btn.classList.add("is-visible");
      else btn.classList.remove("is-visible");
    };

    window.addEventListener("scroll", Utils.throttle(update, 50), { passive: true });
    update();

    btn.addEventListener("click", () => {
      if (typeof SmoothScroll !== "undefined" && SmoothScroll.scrollTo) {
        SmoothScroll.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  },
};

window.GSAPAnimations = GSAPAnimations;
