/**
 * ==========================================================================
 * TESTIMONIALS — Scroll-velocity marquee (ambient drift + scroll boost)
 * ==========================================================================
 * Each row glides continuously and reacts to scroll:
 *   scroll down -> top row drifts right, bottom row drifts left
 *   scroll up   -> directions reverse
 *   idle        -> gentle base drift
 * Position is driven per-frame via transform (no CSS animation, no stutter).
 */

const Testimonials = {
  rows: [],
  scrollVelocity: 0,
  ENABLE_SKEW: true, // set to false to disable the liquid stretch effect

  init() {
    this.rows = Utils.$$("[data-reviews-row]").map((row) => {
      const track = Utils.$(".reviews-row__track", row);
      const isLeft = row.classList.contains("reviews-row--left");
      return {
        el: row,
        track,
        isLeft,
        direction: isLeft ? 1 : -1, // base drift direction
        x: 0,
        halfWidth: 0,
        paused: false,
        currentSkew: 0,
      };
    });

    if (!this.rows.length || Utils.prefersReducedMotion()) return;

    this.measure();
    this.initHoverPause();
    this.initScrollTracking();
    this.initRenderLoop();
    this.initHeaderReveal();

    window.addEventListener("resize", Utils.debounce(() => this.measure(), 200));
  },

  /** Cache each track's loop width (half = one full set of cards) */
  measure() {
    this.rows.forEach((row) => {
      if (row.track) {
        row.halfWidth = row.track.scrollWidth / 2;
      }
    });
  },

  /** Pause a row's motion while hovering (still lets you read) */
  initHoverPause() {
    this.rows.forEach((row) => {
      row.el.addEventListener("mouseenter", () => (row.paused = true));
      row.el.addEventListener("mouseleave", () => (row.paused = false));
    });
  },

  /** Read scroll velocity from ScrollTrigger while section is in view */
  initScrollTracking() {
    ScrollTrigger.create({
      trigger: "#testimonials",
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        /* Normalize velocity to a manageable range */
        this.scrollVelocity = self.getVelocity() / 300;
      },
    });
  },

  /** Single render loop on the shared GSAP ticker */
  initRenderLoop() {
    const BASE_SPEED = 0.6; // ambient drift (px per frame)
    const SCROLL_BOOST = 6; // how strongly scroll adds to drift

    gsap.ticker.add(() => {
      /* Ease scroll velocity back toward 0 each frame */
      this.scrollVelocity *= 0.9;
      if (Math.abs(this.scrollVelocity) < 0.001) this.scrollVelocity = 0;

      this.rows.forEach((row) => {
        if (!row.track || !row.halfWidth) return;

        /* Ambient drift + scroll-driven boost, both along the row's direction */
        const drift = row.paused ? 0 : BASE_SPEED * row.direction;
        const boost = this.scrollVelocity * SCROLL_BOOST * row.direction;
        row.x += drift + boost;

        /* Seamless wrap: keep x within [-halfWidth, 0] */
        if (row.x <= -row.halfWidth) row.x += row.halfWidth;
        if (row.x >= 0) row.x -= row.halfWidth;

        /* Optional liquid skew based on total movement this frame */
        let skew = 0;
        if (this.ENABLE_SKEW) {
          const targetSkew = gsap.utils.clamp(-8, 8, (drift + boost) * 0.6);
          row.currentSkew += (targetSkew - row.currentSkew) * 0.1;
          skew = row.currentSkew;
        }

        gsap.set(row.track, { x: row.x, skewX: skew });
      });
    });
  },

  /** Header fade-in on scroll */
  initHeaderReveal() {
    const header = Utils.$(".testimonials__header");
    if (!header) return;

    gsap.from(header.children, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: header,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  },
};

window.Testimonials = Testimonials;
