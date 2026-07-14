/**
 * ==========================================================================
 * ABOUT — Timeline, skill wheels, progress bars, why-me
 * ==========================================================================
 */

const About = {
  init() {
    this.initSkillWheels();
    this.initProgressBars();
    this.initTimeline();
    this.initWhyMe();
  },

  /** Animate circular skill wheels */
  initSkillWheels() {
    Utils.$$(".skill-card__wheel-progress").forEach((circle) => {
      const percent = parseInt(circle.dataset.percent, 10) || 0;
      const offset = 226 - (226 * percent) / 100;

      ScrollTrigger.create({
        trigger: circle.closest(".skill-card"),
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(circle, {
            strokeDashoffset: offset,
            duration: 1.5,
            ease: "power2.out",
          });
        },
      });
    });
  },

  /** Progress bars in Why Me section */
  initProgressBars() {
    Utils.$$(".progress-bar__fill").forEach((fill) => {
      const width = fill.dataset.width || "0";

      ScrollTrigger.create({
        trigger: fill.closest(".progress-bar"),
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(fill, {
            width: `${width}%`,
            duration: 1.5,
            ease: "power2.out",
          });
        },
      });
    });
  },

  /** Timeline items stagger reveal */
  initTimeline() {
    const items = Utils.$$(".about__timeline-item");
    if (!items.length) return;
    if (this.isCompactViewport()) return;

    gsap.from(items, {
      opacity: 0,
      x: -30,
      duration: 0.7,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".about__timeline",
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });
  },

  /** Why me checklist reveal */
  initWhyMe() {
    const items = Utils.$$(".why-me__item");
    if (!items.length) return;
    if (this.isCompactViewport()) return;

    items.forEach((item, i) => {
      gsap.from(item, {
        opacity: 0,
        x: -40,
        duration: 0.6,
        delay: i * 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });

      const check = Utils.$(".why-me__check", item);
      if (check) {
        gsap.from(check, {
          scale: 0,
          rotation: -180,
          duration: 0.5,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      }
    });
  },

  isCompactViewport() {
    return (
      Utils.prefersReducedMotion() ||
      Utils.isTouchDevice() ||
      window.matchMedia("(max-width: 768px)").matches
    );
  },
};

window.About = About;
