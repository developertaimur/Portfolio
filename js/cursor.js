/**
 * ==========================================================================
 * CURSOR — Custom follower cursor with magnetic & preview
 * ==========================================================================
 */

const Cursor = {
  cursor: null,
  dot: null,
  ring: null,
  label: null,
  preview: null,
  mouseX: 0,
  mouseY: 0,
  ringX: 0,
  ringY: 0,
  /* gsap.quickTo setters — reused instead of spawning a tween per mousemove */
  dotX: null,
  dotY: null,

  init() {
    if (Utils.isTouchDevice() || Utils.prefersReducedMotion()) return;

    this.cursor = Utils.$("#cursor");
    if (!this.cursor) return;

    this.dot = Utils.$(".cursor__dot", this.cursor);
    this.ring = Utils.$(".cursor__ring", this.cursor);
    this.label = Utils.$(".cursor__label", this.cursor);
    this.preview = Utils.$(".cursor__preview", this.cursor);

    document.body.classList.add("custom-cursor-active");

    /* Create reusable quickTo setters (no per-frame tween allocation) */
    if (this.dot) {
      this.dotX = gsap.quickTo(this.dot, "x", { duration: 0.15, ease: "power3.out" });
      this.dotY = gsap.quickTo(this.dot, "y", { duration: 0.15, ease: "power3.out" });
    }

    document.addEventListener("mousemove", (e) => this.onMove(e), { passive: true });
    document.addEventListener("mousedown", () => this.cursor.classList.add("is-clicking"));
    document.addEventListener("mouseup", () => this.cursor.classList.remove("is-clicking"));

    this.bindHoverElements();
    this.animate();
  },

  onMove(e) {
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;

    if (this.dotX) {
      this.dotX(this.mouseX);
      this.dotY(this.mouseY);
    }
  },

  animate() {
    const tick = () => {
      this.ringX += (this.mouseX - this.ringX) * 0.15;
      this.ringY += (this.mouseY - this.ringY) * 0.15;

      if (this.ring) {
        gsap.set(this.ring, { x: this.ringX, y: this.ringY });
      }
      if (this.label) {
        gsap.set(this.label, {
          x: this.ringX,
          y: this.ringY + 40,
        });
      }
      if (this.preview && this.cursor.classList.contains("is-preview")) {
        gsap.set(this.preview, {
          x: this.mouseX,
          y: this.mouseY - 120,
        });
      }

      requestAnimationFrame(tick);
    };
    tick();
  },

  bindHoverElements() {
    /* Magnetic buttons */
    Utils.$$("[data-magnetic]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        this.cursor.classList.add("is-hovering");
        const label = el.dataset.cursorLabel || "View";
        if (this.label) this.label.textContent = label;
      });

      el.addEventListener("mouseleave", () => {
        this.cursor.classList.remove("is-hovering");
        gsap.to(el, { x: 0, y: 0, duration: 0.4, ease: "power2.out" });
      });

      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(el, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: "power2.out" });
      });
    });

    /* Project preview */
    Utils.$$("[data-cursor-preview]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        const src = el.dataset.cursorPreview;
        if (this.preview && src) {
          this.preview.innerHTML = `<img src="${src}" alt="" loading="lazy">`;
          this.cursor.classList.add("is-preview", "is-hovering");
          if (this.label) this.label.textContent = "Case Study";
        }
      });

      el.addEventListener("mouseleave", () => {
        this.cursor.classList.remove("is-preview");
        if (this.preview) this.preview.innerHTML = "";
      });
    });

    /* Cursor labels on non-magnetic elements */
    Utils.$$("[data-cursor-label]:not([data-magnetic])").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        this.cursor.classList.add("is-hovering");
        if (this.label) this.label.textContent = el.dataset.cursorLabel;
      });
      el.addEventListener("mouseleave", () => {
        this.cursor.classList.remove("is-hovering");
        if (this.label) this.label.textContent = "";
      });
    });

    /* Generic hover targets */
    Utils.$$("a, button, .btn, .project-card, .services__nav-item, .services__accordion-trigger, .faq-item__trigger").forEach((el) => {
      if (el.dataset.magnetic || el.dataset.cursorPreview) return;

      el.addEventListener("mouseenter", () => {
        this.cursor.classList.add("is-hovering");
      });
      el.addEventListener("mouseleave", () => {
        this.cursor.classList.remove("is-hovering");
      });
    });

    /* Ripple on click */
    document.addEventListener("click", (e) => {
      const ripple = document.createElement("div");
      ripple.className = "cursor__ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      this.cursor.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  },
};

window.Cursor = Cursor;
