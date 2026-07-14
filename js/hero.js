/**
 * ==========================================================================
 * HERO — Split text, parallax, floating cards, counters
 * ==========================================================================
 */

const Hero = {
  init() {
    this.splitTitle();
    this.animateEntrance();
    this.initParallax();
    this.initCounters();
    this.initFloatCards();
  },

  /** Split hero title with SplitType */
  splitTitle() {
    const title = Utils.$("#hero-title");
    if (!title || typeof SplitType === "undefined") return;

    new SplitType(title, { types: "lines,words", lineClass: "line" });

    title.querySelectorAll(".line").forEach((line) => {
      line.style.overflow = "hidden";
      line.style.display = "block";
    });

    title.querySelectorAll(".word").forEach((word) => {
      word.style.display = "inline-block";
    });
  },

  /** Entrance animation after loader */
  animateEntrance() {
    const run = () => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      const words = Utils.$$("#hero-title .word");
      if (words.length) {
        tl.from(words, { y: "110%", duration: 1, stagger: 0.04 });
      }

      tl.from(
        [".hero__role", ".hero__subtitle", ".hero__badge", ".hero__actions"],
        { opacity: 0, y: 30, duration: 0.8, stagger: 0.1 },
        "-=0.5"
      );

      tl.from(
        ".hero__stat",
        { opacity: 0, y: 20, duration: 0.6, stagger: 0.08 },
        "-=0.4"
      );

      tl.from(
        ".hero__portrait-wrap",
        { opacity: 0, scale: 0.9, duration: 1 },
        "-=0.8"
      );

      tl.from(
        ".hero__float-card",
        { opacity: 0, y: 30, duration: 0.6, stagger: 0.15 },
        "-=0.6"
      );
    };

    if (document.body.classList.contains("is-loading")) {
      window.addEventListener("loaderComplete", run, { once: true });
    } else {
      run();
    }
  },

  /** Mouse parallax on hero visual */
  initParallax() {
    const visual = Utils.$(".hero__visual");
    if (!visual || Utils.isTouchDevice()) return;

    visual.addEventListener("mousemove", (e) => {
      const rect = visual.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(".hero__portrait-wrap", {
        x: x * 20,
        y: y * 15,
        duration: 0.6,
        ease: "power2.out",
      });

      gsap.to(".hero__float-card--1", { x: x * -30, y: y * -20, duration: 0.8 });
      gsap.to(".hero__float-card--2", { x: x * 25, y: y * 15, duration: 0.8 });
      gsap.to(".hero__float-card--3", { x: x * -15, y: y * 25, duration: 0.8 });
    });
  },

  /** Animated statistics counters */
  initCounters() {
    Utils.$$("[data-counter]").forEach((el) => {
      const target = parseFloat(el.dataset.counter);
      const suffix = el.dataset.suffix || "";

      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => Utils.animateCounter(el, target, 2, suffix),
      });
    });
  },

  /** Floating card subtle animation */
  initFloatCards() {
    if (Utils.prefersReducedMotion()) return;

    gsap.to(".hero__float-card--1", {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".hero__float-card--2", {
      y: 12,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 0.5,
    });

    gsap.to(".hero__float-card--3", {
      y: -10,
      duration: 3.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1,
    });
  },
};

window.Hero = Hero;
