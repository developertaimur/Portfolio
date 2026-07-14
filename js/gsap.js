/**
 * ==========================================================================
 * GSAP — Global scroll animations and reveal effects
 * ==========================================================================
 */

const GSAPAnimations = {
  init() {
    if (typeof gsap === "undefined") return;

    const hasST = typeof ScrollTrigger !== "undefined";
    if (hasST) gsap.registerPlugin(ScrollTrigger);

    if (hasST) {
      this.initScrollProgress();
      this.initScrollIndicator();
      this.initScrollTop();
      this.initReveals();
      this.initSectionTransitions();
      this.initMarquee();
      this.initHeroParticles();
    }

    this.initSpotlight();
  },

  /** Top scroll progress bar */
  initScrollProgress() {
    const bar = Utils.$(".scroll-progress");
    if (!bar) return;

    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        bar.style.width = `${self.progress * 100}%`;
      },
    });
  },

  /** Circular scroll percentage */
  initScrollIndicator() {
    const circle = Utils.$(".scroll-indicator__progress");
    const text = Utils.$(".scroll-indicator__text");
    if (!circle) return;

    const circumference = 126;

    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const offset = circumference - self.progress * circumference;
        circle.style.strokeDashoffset = offset;
        if (text) text.textContent = `${Math.round(self.progress * 100)}`;
      },
    });
  },

  /** Scroll to top button */
  initScrollTop() {
    const btn = Utils.$("#scroll-top");
    if (!btn) return;

    ScrollTrigger.create({
      start: "top -500",
      onEnter: () => btn.classList.add("is-visible"),
      onLeaveBack: () => btn.classList.remove("is-visible"),
    });

    btn.addEventListener("click", () => {
      SmoothScroll.scrollTo(0);
      gsap.fromTo(
        btn.querySelector("svg"),
        { y: 0 },
        { y: -12, duration: 0.3, yoyo: true, repeat: 1, ease: "power2.out" }
      );
    });
  },

  /** Mouse spotlight effect — transform-only, driven by rAF for cheap compositing */
  initSpotlight() {
    const spotlight = Utils.$("#spotlight");
    if (!spotlight || Utils.isTouchDevice() || Utils.prefersReducedMotion()) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let targetX = x;
    let targetY = y;
    let active = false;
    const setX = gsap.quickSetter(spotlight, "x", "px");
    const setY = gsap.quickSetter(spotlight, "y", "px");

    document.addEventListener(
      "mousemove",
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!active) {
          active = true;
          spotlight.classList.add("is-active");
        }
      },
      { passive: true }
    );

    /* Smooth follow using the shared GSAP ticker (no extra rAF loop) */
    gsap.ticker.add(() => {
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      setX(x);
      setY(y);
    });
  },

  /** Generic reveal animations — skipped on mobile (opacity:0 caused empty gaps) */
  initReveals() {
    if (this.isCompactViewport()) {
      /* Clear any leftover GSAP inline styles from desktop→mobile resize */
      Utils.$$("[data-reveal], [data-stagger], [data-stagger] > *").forEach((el) => {
        gsap.set(el, { clearProps: "opacity,transform,translate,rotate,scale,x,y" });
      });
      return;
    }

    Utils.$$("[data-reveal]").forEach((el) => {
      const direction = el.dataset.reveal || "up";
      const delay = parseFloat(el.dataset.revealDelay) || 0;

      const fromVars = { opacity: 0, duration: 1, ease: "power3.out", delay };
      if (direction === "up") fromVars.y = 60;
      if (direction === "left") fromVars.x = -60;
      if (direction === "right") fromVars.x = 60;

      gsap.from(el, {
        ...fromVars,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    });

    Utils.$$("[data-stagger]").forEach((parent) => {
      const children = parent.children;
      gsap.from(children, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: parent,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    });
  },

  isCompactViewport() {
    return (
      Utils.prefersReducedMotion() ||
      Utils.isTouchDevice() ||
      window.matchMedia("(max-width: 768px)").matches
    );
  },

  /** Section transitions — desktop only; never fade whole sections */
  initSectionTransitions() {
    if (this.isCompactViewport()) return;

    Utils.$$(".section[data-transition]").forEach((section) => {
      const target = section.querySelector(":scope > .container") || section;
      gsap.from(target, {
        y: 36,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: section,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    });
  },

  /** Marquee speed on scroll velocity */
  initMarquee() {
    const marquees = Utils.$$(".marquee__content");
    marquees.forEach((el) => {
      ScrollTrigger.create({
        trigger: el.closest(".marquee-section") || el,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity());
          const direction = self.direction;
          const base = 30;
          const speed = base + velocity * 0.01;
          el.style.animationDuration = `${speed}s`;
          el.style.animationDirection = direction < 0 ? "reverse" : "normal";
        },
      });
    });
  },

  /** Hero floating particles — lightweight, paused when hero is off-screen */
  initHeroParticles() {
    const container = Utils.$("#hero-particles");
    if (!container || Utils.prefersReducedMotion() || Utils.isTouchDevice()) return;

    const tweens = [];
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 10; i++) {
      const particle = document.createElement("div");
      particle.className = "hero__particle";
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      fragment.appendChild(particle);

      tweens.push(
        gsap.to(particle, {
          y: "random(-100, 100)",
          x: "random(-50, 50)",
          opacity: "random(0.1, 0.5)",
          duration: "random(4, 9)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: Math.random() * 2,
          paused: true,
        })
      );
    }

    container.appendChild(fragment);

    /* Only run particle tweens while the hero is visible */
    ScrollTrigger.create({
      trigger: "#hero",
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        tweens.forEach((t) => (self.isActive ? t.play() : t.pause()));
      },
    });

    tweens.forEach((t) => t.play());
  },
};

window.GSAPAnimations = GSAPAnimations;
