/**
 * ==========================================================================
 * ABOUT — Skill wheels + progress bars (no scroll-reveal fades)
 * ==========================================================================
 */

const About = {
  init() {
    this.initSkillWheels();
    this.initProgressBars();
  },

  _whenVisible(el, fn) {
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      fn();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          fn();
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.35 }
    );
    io.observe(el);
  },

  initSkillWheels() {
    Utils.$$(".skill-card__wheel-progress").forEach((circle) => {
      const percent = parseInt(circle.dataset.percent, 10) || 0;
      const offset = 226 - (226 * percent) / 100;
      circle.style.strokeDashoffset = "226";
      this._whenVisible(circle.closest(".skill-card"), () => {
        circle.style.strokeDashoffset = String(offset);
      });
    });
  },

  initProgressBars() {
    Utils.$$(".progress-bar__fill").forEach((fill) => {
      const width = fill.dataset.width || "0";
      fill.style.width = "0%";
      this._whenVisible(fill.closest(".progress-bar"), () => {
        fill.style.width = `${width}%`;
      });
    });
  },
};

window.About = About;
