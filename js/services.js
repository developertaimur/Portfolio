/**
 * ==========================================================================
 * SERVICES — Interactive explorer (nav + detail panel / mobile accordion)
 * ==========================================================================
 */

const Services = {
  services: [],
  currentId: null,
  isAnimating: false,
  nav: null,
  panel: null,
  accordion: null,

  icons: {
    campaign: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 11l18-5v12L3 13v-2z"/><path d="M11.6 16.8a3 3 0 11-5.8-1.6"/></svg>`,
    insights: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 16l4-8 4 4 5-9"/></svg>`,
    shopping_cart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>`,
    monitoring: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M7 10h2v4H7zM11 8h2v6h-2zM15 11h2v3h-2z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>`,
    fact_check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>`,
  },

  init() {
    this.nav = Utils.$("#services-nav");
    this.panel = Utils.$("#services-panel");
    this.accordion = Utils.$("#services-accordion");

    if (!this.nav || !this.panel || !this.accordion) return;

    this.loadServices();
    this.render();
    this.switchService(this.services[0].id, false);
    this.initNav();
    this.initAccordion();
    this.initKeyboard();
    this.initReveal();
  },

  loadServices() {
    this.services = [
      {
        id: "google-ads",
        number: "01",
        title: "Google Ads Management",
        description:
          "Plan, launch, optimize, and scale Google Ads campaigns focused on leads, sales, and ROI across search, display, and performance channels.",
        deliverables: [
          "Search, Display & Performance Max campaigns",
          "Lead and sales-focused optimization",
          "Budget scaling with ROI guardrails",
        ],
        icon: "campaign",
      },
      {
        id: "ppc-strategy",
        number: "02",
        title: "PPC Strategy",
        description:
          "Build data-driven paid advertising strategies for search, shopping, display, and performance campaigns that align with your business goals.",
        deliverables: [
          "Multi-channel campaign planning",
          "Audience and keyword strategy",
          "Budget allocation & bid frameworks",
        ],
        icon: "insights",
      },
      {
        id: "merchant-center",
        number: "03",
        title: "Google Merchant Center",
        description:
          "Set up, optimize, and manage Merchant Center feeds for eCommerce brands to drive profitable shopping campaign performance.",
        deliverables: [
          "Feed setup and product optimization",
          "Shopping & Performance Max structure",
          "Profit-focused ROAS improvements",
        ],
        icon: "shopping_cart",
      },
      {
        id: "ga4-gtm",
        number: "04",
        title: "GA4 & GTM Tracking",
        description:
          "Set up accurate conversion tracking, event tracking, analytics, and reporting using GA4 and Google Tag Manager for clear performance data.",
        deliverables: [
          "Conversion & event tracking setup",
          "GA4 property configuration",
          "Custom dashboards and reporting",
        ],
        icon: "monitoring",
      },
      {
        id: "seo",
        number: "05",
        title: "SEO Optimization",
        description:
          "Improve organic visibility with SEO audits, keyword planning, on-page SEO, and technical improvements for long-term search growth.",
        deliverables: [
          "Technical SEO audits",
          "Keyword research & on-page SEO",
          "Long-term organic growth roadmap",
        ],
        icon: "search",
      },
      {
        id: "audit",
        number: "06",
        title: "Campaign Audit & Consultation",
        description:
          "Review existing campaigns, identify wasted spend, and deliver clear action plans for better performance and stronger ROAS.",
        deliverables: [
          "Full account performance review",
          "Wasted spend identification",
          "Prioritized action roadmap",
        ],
        icon: "fact_check",
      },
    ];
  },

  iconSvg(name) {
    return this.icons[name] || this.icons.campaign;
  },

  render() {
    this.renderNav();
    this.renderAccordion();
  },

  renderNav() {
    this.nav.innerHTML = this.services
      .map(
        (s) => `
      <button
        type="button"
        class="services__nav-item"
        role="tab"
        id="service-tab-${s.id}"
        aria-selected="false"
        aria-controls="services-panel"
        data-service="${s.id}"
      >
        <span class="services__nav-number">${s.number}</span>
        <span class="services__nav-label">${s.title}</span>
        <span class="services__nav-indicator" aria-hidden="true"></span>
      </button>
    `
      )
      .join("");
  },

  renderAccordion() {
    this.accordion.innerHTML = this.services
      .map(
        (s, i) => `
      <div class="services__accordion-item${i === 0 ? " is-open" : ""}" data-service="${s.id}">
        <button
          type="button"
          class="services__accordion-trigger"
          aria-expanded="${i === 0 ? "true" : "false"}"
          aria-controls="service-accordion-${s.id}"
          id="service-accordion-trigger-${s.id}"
        >
          <span class="services__accordion-number">${s.number}</span>
          <span class="services__accordion-title">${s.title}</span>
          <svg class="services__accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>
        <div
          class="services__accordion-panel"
          id="service-accordion-${s.id}"
          role="region"
          aria-labelledby="service-accordion-trigger-${s.id}"
          ${i === 0 ? "" : 'hidden'}
        >
          ${this.panelMarkup(s, "accordion")}
        </div>
      </div>
    `
      )
      .join("");
  },

  panelMarkup(service, variant = "desktop") {
    return `
      <div class="services__panel-inner" data-variant="${variant}">
        <div class="services__panel-glow" aria-hidden="true"></div>
        <div class="services__panel-icon">${this.iconSvg(service.icon)}</div>
        <span class="services__panel-number">${service.number}</span>
        <h3 class="services__panel-title">${service.title}</h3>
        <p class="services__panel-desc">${service.description}</p>
        <ul class="services__panel-list">
          ${service.deliverables
            .map(
              (item) => `
            <li class="services__panel-list-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              <span>${item}</span>
            </li>
          `
            )
            .join("")}
        </ul>
        <a href="#contact" class="btn btn--primary services__panel-cta magnetic-wrap" data-magnetic data-cursor-label="Book" data-book>
          Book Consultation
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </a>
      </div>
    `;
  },

  getService(id) {
    return this.services.find((s) => s.id === id);
  },

  initNav() {
    const items = Utils.$$(".services__nav-item", this.nav);

    items.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.switchService(btn.dataset.service);
      });

      if (!Utils.isTouchDevice()) {
        btn.addEventListener("mouseenter", () => {
          this.switchService(btn.dataset.service);
        });
      }
    });
  },

  switchService(id, animate = true) {
    const service = this.getService(id);
    if (!service || (this.currentId === id && animate)) return;

    this.currentId = id;

    Utils.$$(".services__nav-item", this.nav).forEach((btn) => {
      const isActive = btn.dataset.service === id;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    if (!animate || Utils.prefersReducedMotion()) {
      this.panel.innerHTML = this.panelMarkup(service);
      this.bindPanelCta();
      return;
    }

    if (this.isAnimating) {
      gsap.killTweensOf(this.panel);
    }

    this.isAnimating = true;

    gsap.to(this.panel, {
      opacity: 0,
      y: 16,
      duration: 0.22,
      ease: "power2.in",
      onComplete: () => {
        this.panel.innerHTML = this.panelMarkup(service);
        this.bindPanelCta();

        gsap.fromTo(
          this.panel,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power3.out",
            onComplete: () => {
              this.isAnimating = false;
            },
          }
        );

        gsap.from(".services__panel-inner > *", {
          opacity: 0,
          y: 12,
          duration: 0.4,
          stagger: 0.05,
          ease: "power3.out",
          delay: 0.05,
        });
      },
    });
  },

  bindPanelCta() {
    const cta = Utils.$("[data-book]", this.panel);
    if (!cta) return;

    cta.addEventListener("click", (e) => {
      e.preventDefault();
      const target = Utils.$("#contact") || Utils.$("#contact-form");
      if (target && typeof SmoothScroll !== "undefined") {
        SmoothScroll.scrollTo("#contact", { offset: -80 });
        setTimeout(() => Utils.$("#contact-name")?.focus({ preventScroll: true }), 600);
      } else if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.location.href = "/#contact";
      }
    });
  },

  initAccordion() {
    Utils.$$(".services__accordion-item", this.accordion).forEach((item) => {
      const trigger = Utils.$(".services__accordion-trigger", item);
      const panel = Utils.$(".services__accordion-panel", item);

      trigger.addEventListener("click", () => {
        const isOpen = trigger.getAttribute("aria-expanded") === "true";

        Utils.$$(".services__accordion-trigger", this.accordion).forEach((t) => {
          t.setAttribute("aria-expanded", "false");
          t.parentElement.classList.remove("is-open");
        });
        Utils.$$(".services__accordion-panel", this.accordion).forEach((p) => {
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

  initKeyboard() {
    this.nav.addEventListener("keydown", (e) => {
      const items = Utils.$$(".services__nav-item", this.nav);
      const currentIndex = items.findIndex((item) => item.classList.contains("is-active"));
      let nextIndex = currentIndex;

      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        nextIndex = (currentIndex + 1) % items.length;
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        nextIndex = (currentIndex - 1 + items.length) % items.length;
      } else if (e.key === "Home") {
        e.preventDefault();
        nextIndex = 0;
      } else if (e.key === "End") {
        e.preventDefault();
        nextIndex = items.length - 1;
      } else {
        return;
      }

      items[nextIndex].focus();
      this.switchService(items[nextIndex].dataset.service);
    });
  },

  initReveal() {
    gsap.from(".services__nav-item", {
      opacity: 0,
      x: -24,
      duration: 0.7,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#services-explorer",
        start: "top 82%",
        toggleActions: "play none none none",
      },
    });

    gsap.from(".services__panel-wrap", {
      opacity: 0,
      x: 32,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#services-explorer",
        start: "top 82%",
        toggleActions: "play none none none",
      },
    });

    gsap.from(".services__accordion-item", {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.07,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#services-explorer",
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  },
};

window.Services = Services;
