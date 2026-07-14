/**
 * ==========================================================================
 * PROCESS & FAQ — Workflow steps + international client FAQ accordion
 * ==========================================================================
 */

const ProcessFaq = {
  init() {
    this.initFaq();
    this.initProcessReveal();
    this.initFaqReveal();
  },

  initFaq() {
    const list = Utils.$("#faq-list");
    if (!list) return;

    Utils.$$(".faq-item", list).forEach((item) => {
      const trigger = Utils.$(".faq-item__trigger", item);
      const panel = Utils.$(".faq-item__panel", item);

      trigger.addEventListener("click", () => {
        const isOpen = trigger.getAttribute("aria-expanded") === "true";

        Utils.$$(".faq-item", list).forEach((faqItem) => {
          const t = Utils.$(".faq-item__trigger", faqItem);
          const p = Utils.$(".faq-item__panel", faqItem);
          t.setAttribute("aria-expanded", "false");
          faqItem.classList.remove("is-open");
          p.hidden = true;
          p.style.height = "";
        });

        if (!isOpen) {
          trigger.setAttribute("aria-expanded", "true");
          item.classList.add("is-open");
          panel.hidden = false;

          if (!Utils.prefersReducedMotion()) {
            gsap.fromTo(
              panel,
              { height: 0, opacity: 0 },
              { height: "auto", opacity: 1, duration: 0.35, ease: "power3.out" }
            );
          }
        }
      });
    });
  },

  initProcessReveal() {
    gsap.from(".process-step", {
      opacity: 0,
      y: 40,
      duration: 0.7,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".process__steps",
        start: "top 82%",
        toggleActions: "play none none none",
      },
    });
  },

  initFaqReveal() {
    gsap.from(".faq__intro", {
      opacity: 0,
      x: -24,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".faq__grid",
        start: "top 82%",
        toggleActions: "play none none none",
      },
    });

    gsap.from(".faq-item", {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.07,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".faq__list",
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  },
};

window.ProcessFaq = ProcessFaq;
