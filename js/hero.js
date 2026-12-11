/**
 * ==========================================================================
 * HERO — Calm: counters only (no split / entrance / parallax / float loops)
 * ==========================================================================
 */

const Hero = {
  init() {
    this.initCounters();
  },

  /** Animated statistics counters */
  initCounters() {
    const els = Utils.$$("[data-counter]");
    if (!els.length) return;

    const run = (el) => {
      const target = parseFloat(el.dataset.counter);
      const suffix = el.dataset.suffix || "";
      if (typeof Utils.animateCounter === "function") {
        Utils.animateCounter(el, target, 2, suffix);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      els.forEach(run);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          run(entry.target);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    els.forEach((el) => io.observe(el));
  },
};

window.Hero = Hero;
