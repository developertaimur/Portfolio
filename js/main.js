/**
 * ==========================================================================
 * MAIN — Application entry point (calm motion)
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
  safeInit("Loader", () => {
    if (typeof Loader !== "undefined") Loader.init();
  });

  /* No custom cursor, no Lenis — native scroll + cursor */
  safeInit("Navbar", () => Navbar.init());

  safeInit("GSAPAnimations", () => {
    if (typeof GSAPAnimations !== "undefined") GSAPAnimations.init();
  });

  safeInit("Hero", () => {
    if (typeof Hero !== "undefined") Hero.init();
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
  /* Marquee + testimonials use CSS-only motion — no JS init */
  safeInit("ProcessFaq", () => {
    if (typeof ProcessFaq !== "undefined") ProcessFaq.init();
  });
  safeInit("Contact", () => {
    if (typeof Contact !== "undefined") Contact.init();
  });
});
