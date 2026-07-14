/**
 * ==========================================================================
 * LENIS — Smooth scroll initialization
 * ==========================================================================
 */

const SmoothScroll = {
  lenis: null,

  init() {
    if (typeof Lenis === "undefined") return;

    try {
      this.lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      if (typeof ScrollTrigger !== "undefined") {
        this.lenis.on("scroll", ScrollTrigger.update);
      }

      if (typeof gsap !== "undefined" && gsap.ticker) {
        gsap.ticker.add((time) => {
          this.lenis?.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          this.lenis?.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    } catch (err) {
      console.warn("[SmoothScroll] init failed, using native scroll", err);
      this.lenis = null;
    }
  },

  scrollTo(target, options = {}) {
    if (this.lenis) {
      this.lenis.scrollTo(target, options);
      return;
    }
    const el = typeof target === "string" ? Utils.$(target) : target;
    if (el) el.scrollIntoView({ behavior: "smooth" });
  },
};

window.SmoothScroll = SmoothScroll;
