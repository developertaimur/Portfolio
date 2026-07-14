/**
 * ==========================================================================
 * CONTACT — Form submit, consultation CTA, copy email
 * ==========================================================================
 */

const Contact = {
  formEndpoint: "https://formsubmit.co/ajax/contactmuhammadharis22@gmail.com",

  init() {
    this.initCopyEmail();
    this.initConsultationCTA();
    this.initContactForm();
    this.initReveal();
  },

  /** Copy email to clipboard */
  initCopyEmail() {
    Utils.$$("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const text = btn.dataset.copy;
        const success = await Utils.copyToClipboard(text);

        if (success) {
          const original = btn.textContent;
          btn.textContent = "Copied!";
          btn.classList.add("is-copied");
          setTimeout(() => {
            btn.textContent = original;
            btn.classList.remove("is-copied");
          }, 2000);
        }
      });
    });
  },

  /** Book Consultation CTAs → scroll to contact (buttons only; anchors use Navbar) */
  initConsultationCTA() {
    Utils.$$("[data-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (btn.closest("form") || btn.type === "submit") return;

        /* Anchors with #contact are handled by Navbar */
        if (btn.tagName === "A" && btn.getAttribute("href")?.includes("#")) return;

        e.preventDefault();

        const target = Utils.$("#contact") || Utils.$("#contact-form");
        if (!target) {
          window.location.href = "/#contact";
          return;
        }

        if (typeof SmoothScroll !== "undefined" && SmoothScroll.scrollTo) {
          SmoothScroll.scrollTo("#contact", { offset: -80 });
        } else {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        if (history.pushState) {
          history.pushState(null, "", "#contact");
        } else {
          window.location.hash = "#contact";
        }

        setTimeout(() => {
          Utils.$("#contact-name")?.focus({ preventScroll: true });
        }, 600);
      });
    });
  },

  /** Contact form → email via FormSubmit */
  initContactForm() {
    const form = Utils.$("#contact-form");
    if (!form) return;

    const status = Utils.$("#contact-form-status");
    const submitBtn = Utils.$(".contact-form__submit", form);

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        this.setStatus(status, "Please fill in all required fields.", "error");
        return;
      }

      /* Honeypot — bots only */
      if (form.querySelector("[name='_gotcha']")?.value) {
        this.setStatus(status, "Message sent. Thank you!", "success");
        form.reset();
        return;
      }

      const payload = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        subject: form.subject.value.trim(),
        message: form.message.value.trim(),
        _subject: form._subject?.value || "New portfolio contact",
        _template: "table",
        _captcha: "false",
      };

      submitBtn.disabled = true;
      submitBtn.classList.add("is-loading");
      const originalLabel = submitBtn.textContent;
      submitBtn.textContent = "Sending…";
      this.setStatus(status, "Sending your message…", "pending");

      try {
        const res = await fetch(this.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          throw new Error(data.message || "Submit failed");
        }

        form.reset();
        this.setStatus(
          status,
          "Message sent! I’ll reply within one business day.",
          "success"
        );
      } catch (err) {
        console.error(err);
        this.setStatus(
          status,
          "Couldn’t send right now. Email me at contactmuhammadharis22@gmail.com",
          "error"
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.classList.remove("is-loading");
        submitBtn.textContent = originalLabel;
      }
    });
  },

  setStatus(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.classList.remove("is-success", "is-error", "is-pending");
    if (type === "success") el.classList.add("is-success");
    if (type === "error") el.classList.add("is-error");
    if (type === "pending") el.classList.add("is-pending");
  },

  /** Section reveal */
  initReveal() {
    if (typeof gsap === "undefined") return;

    gsap.from(".consultation__card", {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".consultation",
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    gsap.from(".contact-form-wrap", {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-form-wrap",
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });

    gsap.from(".contact-card", {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contact-cards",
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  },
};

window.Contact = Contact;
