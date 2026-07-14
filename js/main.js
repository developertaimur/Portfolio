/**
 * ==========================================================================
 * MAIN — Application entry point
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const safeInit = (name, fn) => {
    try {
      fn();
    } catch (err) {
      console.warn(`[init] ${name} failed`, err);
    }
  };

  safeInit("Theme", () => Theme.init());
  safeInit("Loader", () => Loader.init());
  safeInit("Cursor", () => Cursor.init());

  const initApp = () => {
    /* Navbar first — must work even if GSAP/Lenis CDN failed */
    safeInit("Navbar", () => Navbar.init());

    safeInit("SmoothScroll", () => {
      if (typeof SmoothScroll !== "undefined") SmoothScroll.init();
    });

    safeInit("GSAPAnimations", () => {
      if (typeof gsap === "undefined") return;
      if (typeof GSAPAnimations !== "undefined") GSAPAnimations.init();
    });

    safeInit("Hero", () => {
      if (typeof Hero !== "undefined" && typeof gsap !== "undefined") Hero.init();
    });
    safeInit("About", () => {
      if (typeof About !== "undefined") About.init();
    });
    safeInit("Services", () => {
      if (typeof Services !== "undefined") Services.init();
    });
    safeInit("Portfolio", () => {
      if (typeof Portfolio !== "undefined") Portfolio.init();
    });
    safeInit("Testimonials", () => {
      if (typeof Testimonials !== "undefined") Testimonials.init();
    });
    safeInit("ProcessFaq", () => {
      if (typeof ProcessFaq !== "undefined") ProcessFaq.init();
    });
    safeInit("Contact", () => {
      if (typeof Contact !== "undefined") Contact.init();
    });

    if (typeof ScrollTrigger !== "undefined") {
      try {
        ScrollTrigger.refresh();
      } catch (_) {}
    }
  };

  if (document.body.classList.contains("is-loading")) {
    window.addEventListener("loaderComplete", initApp, { once: true });
  } else {
    initApp();
  }
});

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (typeof ScrollTrigger !== "undefined") {
      try {
        ScrollTrigger.refresh();
      } catch (_) {}
    }
  }, 250);
});
