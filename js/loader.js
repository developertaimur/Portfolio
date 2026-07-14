/**
 * ==========================================================================
 * LOADER — Cinematic preloader with GSAP timeline
 * ==========================================================================
 */

const Loader = {
  preloader: null,
  progress: 0,

  init() {
    this.preloader = Utils.$("#preloader");
    if (!this.preloader || Utils.prefersReducedMotion()) {
      this.complete();
      return;
    }

    document.body.classList.add("is-loading");
    this.animate();
  },

  animate() {
    const chars = Utils.$$(".preloader__logo-char");
    const fill = Utils.$(".preloader__progress-fill");
    const percent = Utils.$(".preloader__percent");

    const tl = gsap.timeline({
      onComplete: () => this.complete(),
    });

    /* Logo character reveal */
    tl.to(chars, {
      y: 0,
      duration: 0.8,
      stagger: 0.05,
      ease: "power4.out",
    });

    /* Progress simulation */
    const progressObj = { val: 0 };
    tl.to(
      progressObj,
      {
        val: 100,
        duration: 2,
        ease: "power1.inOut",
        onUpdate: () => {
          const v = Math.floor(progressObj.val);
          if (fill) fill.style.width = `${v}%`;
          if (percent) percent.textContent = `${v}%`;
        },
      },
      "-=0.4"
    );

    /* Hold briefly */
    tl.to({}, { duration: 0.3 });
  },

  complete() {
    if (!this.preloader) {
      document.body.classList.remove("is-loading");
      window.dispatchEvent(new Event("loaderComplete"));
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        this.preloader.remove();
        document.body.classList.remove("is-loading");
        window.dispatchEvent(new Event("loaderComplete"));
      },
    });

    tl.to(this.preloader, {
      opacity: 0,
      duration: 0.6,
      ease: "power2.inOut",
    });

    tl.to(
      this.preloader,
      {
        filter: "blur(20px)",
        duration: 0.4,
      },
      "-=0.4"
    );
  },
};

window.Loader = Loader;
