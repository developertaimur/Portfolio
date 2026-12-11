/**
 * ==========================================================================
 * PROCESS & FAQ — Workflow steps + international client FAQ accordion
 * ==========================================================================
 */

const ProcessFaq = {
  init() {
    this.initFaq();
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

        }
      });
    });
  },
};

window.ProcessFaq = ProcessFaq;
