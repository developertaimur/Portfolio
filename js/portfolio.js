/**
 * ==========================================================================
 * PORTFOLIO — Home preview + Work listing + fullscreen case study panel
 * ==========================================================================
 */

const Portfolio = {
  projects: [],
  allProjects: [],
  list: null,
  panel: null,
  currentFilter: "all",
  homeLimit: 4,

  init() {
    this.list = Utils.$("#portfolio-showcase");
    this.panel = Utils.$("#case-study-panel");
    if (!this.list) return;

    this.homeLimit = Number(this.list.dataset.limit) || 0;
    this.loadProjects();
    this.renderShowcase();
    this.initFilters();
    this.initCaseStudyLinks();
    this.initImageTilt();
    this.initScrollReveals();
    this.initPanel();
  },

  loadProjects() {
    const all = PortfolioData?.projects ? [...PortfolioData.projects] : [];
    this.allProjects = all;
    this.projects = this.homeLimit > 0 ? all.slice(0, this.homeLimit) : all;
  },

  renderShowcase() {
    if (!this.list) return;

    const items = this.projects
      .map((p, i) => {
        const isReverse = i % 2 === 1;
        return `
      <article class="project-showcase${isReverse ? " project-showcase--reverse" : ""}"
               data-project="${p.id}"
               data-category="${p.category}">
        <div class="project-showcase__media">
          <button class="project-showcase__image-wrap" type="button" data-open-case-study="${p.id}" data-tilt aria-label="View ${p.title} case study">
            <img src="${p.image}" alt="${p.title} case study" loading="lazy">
          </button>
        </div>
        <div class="project-showcase__content">
          <span class="project-showcase__index">${String(i + 1).padStart(2, "0")}</span>
          <h3 class="project-showcase__title">${p.title}${p.subtitle ? ` — ${p.subtitle}` : ""}</h3>
          <p class="project-showcase__desc">${p.description}</p>
          <div class="project-showcase__metrics">
            ${p.metrics
              .map(
                (m) => `
              <div class="project-showcase__metric">
                <span class="project-showcase__metric-value">${m.value}</span>
                <span class="project-showcase__metric-label">${m.label}</span>
              </div>
            `
              )
              .join("")}
          </div>
          <button class="project-showcase__link" data-open-case-study="${p.id}" type="button">
            View Case Study
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </button>
        </div>
      </article>
    `;
      })
      .join("");

    const viewAll =
      this.homeLimit > 0
        ? `<div class="portfolio__view-all" data-reveal>
            <a href="/work" class="btn btn--primary" data-magnetic data-cursor-label="All Work">
              View All Projects
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="width:18px;height:18px;margin-left:0.4rem">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
          </div>`
        : "";

    this.list.innerHTML = items + viewAll;
  },

  initFilters() {
    Utils.$$(".portfolio__filters [data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;
        this.currentFilter = filter;

        Utils.$$(".portfolio__filters [data-filter]").forEach((b) =>
          b.classList.remove("is-active")
        );
        btn.classList.add("is-active");

        const items = Utils.$$(".project-showcase", this.list);

        items.forEach((item, i) => {
          const show = filter === "all" || item.dataset.category === filter;

          if (show) {
            item.classList.remove("is-hidden");
            gsap.fromTo(
              item,
              { opacity: 0, y: 40 },
              { opacity: 1, y: 0, duration: 0.6, delay: i * 0.08, ease: "power3.out" }
            );
          } else {
            gsap.to(item, {
              opacity: 0,
              y: -20,
              duration: 0.3,
              ease: "power2.in",
              onComplete: () => {
                item.classList.add("is-hidden");
                item.style.opacity = "";
                item.style.transform = "";
              },
            });
          }
        });
      });
    });
  },

  initCaseStudyLinks() {
    this.list?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-case-study]");
      if (!btn) return;
      const project = this.allProjects.find((p) => p.id === btn.dataset.openCaseStudy);
      if (project) this.openPanel(project);
    });
  },

  initImageTilt() {
    if (Utils.isTouchDevice() || typeof VanillaTilt === "undefined") return;

    Utils.$$("[data-tilt]", this.list).forEach((el) => {
      VanillaTilt.init(el, {
        max: 6,
        speed: 400,
        glare: false,
        scale: 1.02,
      });
    });
  },

  initScrollReveals() {
    if (Utils.prefersReducedMotion()) return;

    Utils.$$(".project-showcase", this.list).forEach((item) => {
      const isReverse = item.classList.contains("project-showcase--reverse");
      const imageWrap = Utils.$(".project-showcase__image-wrap", item);
      const img = Utils.$("img", item);
      const contentEls = Utils.$$(
        ".project-showcase__index, .project-showcase__title, .project-showcase__desc, .project-showcase__metrics, .project-showcase__link",
        item
      );

      if (imageWrap) {
        gsap.fromTo(
          imageWrap,
          { clipPath: isReverse ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0%)",
            duration: 1.2,
            ease: "power4.inOut",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.2 },
          {
            scale: 1.08,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );

        gsap.to(img, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      gsap.from(contentEls, {
        opacity: 0,
        x: isReverse ? -40 : 40,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    });
  },

  initPanel() {
    if (!this.panel) return;

    Utils.$(".case-study-panel__close", this.panel)?.addEventListener("click", () =>
      this.closePanel()
    );

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.panel.classList.contains("is-open")) {
        this.closePanel();
      }
    });
  },

  openPanel(project) {
    if (!this.panel) return;

    const scroll = Utils.$(".case-study-panel__scroll", this.panel);
    const hero = Utils.$(".case-study-panel__hero", this.panel);
    const content = Utils.$(".case-study-panel__content", this.panel);
    const progress = Utils.$(".case-study-panel__progress", this.panel);

    if (!scroll || !hero || !content) return;

    const visitBtn = project.clientUrl
      ? `<a href="${project.clientUrl}" class="case-study-panel__btn-visit" target="_blank" rel="noopener noreferrer">
          Visit Client Website
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
            <polyline points="15 3 21 3 21 9"/>
            <line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
        </a>`
      : "";

    hero.innerHTML = `
      <div class="case-study-panel__hero-text">
        <span class="case-study-panel__hero-label">Case Study</span>
        <h2 class="case-study-panel__hero-title">
          ${project.title}${project.subtitle ? ` — ${project.subtitle}` : ""}
        </h2>
        <p class="case-study-panel__hero-desc">${project.description}</p>
        <div class="case-study-panel__hero-tags">
          ${project.tags.map((t) => `<span class="case-study-panel__tag">${t}</span>`).join("")}
        </div>
        ${visitBtn}
      </div>
      <div class="case-study-panel__hero-media">
        <img src="${project.image}" alt="${project.title}" loading="lazy">
      </div>
    `;

    const metaHtml =
      project.client || project.industry || project.duration || project.services
        ? `<div class="case-study-panel__meta" data-panel-block>
        ${project.client ? `<div class="case-study-panel__meta-card"><span>Client</span><strong>${project.client}</strong></div>` : ""}
        ${project.industry ? `<div class="case-study-panel__meta-card"><span>Industry</span><strong>${project.industry}</strong></div>` : ""}
        ${project.duration ? `<div class="case-study-panel__meta-card"><span>Duration</span><strong>${project.duration}</strong></div>` : ""}
        ${project.services ? `<div class="case-study-panel__meta-card"><span>Services</span><strong>${project.services}</strong></div>` : ""}
      </div>`
        : "";

    const overviewHtml = project.overview
      ? `<div class="case-study-panel__overview" data-panel-block>
        <span class="case-study-panel__eyebrow">Overview</span>
        <p>${project.overview}</p>
      </div>`
      : "";

    const challengeSolutionHtml =
      project.challenge || project.solution
        ? `<div class="case-study-panel__duo" data-panel-block>
        ${
          project.challenge
            ? `<article class="case-study-panel__duo-card">
            <div class="case-study-panel__duo-icon case-study-panel__duo-icon--dark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            </div>
            <h3>The Challenge</h3>
            <p>${project.challenge}</p>
          </article>`
            : ""
        }
        ${
          project.solution
            ? `<article class="case-study-panel__duo-card">
            <div class="case-study-panel__duo-icon case-study-panel__duo-icon--gold" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 017 7c0 2.38-1.19 4.47-3 5.74V17a1 1 0 01-1 1H9a1 1 0 01-1-1v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 017-7z"/></svg>
            </div>
            <h3>The Solution</h3>
            <p>${project.solution}</p>
          </article>`
            : ""
        }
      </div>`
        : "";

    const impactHtml = `
      <div class="case-study-panel__impact" data-panel-block>
        <span class="case-study-panel__eyebrow">Results</span>
        <h3 class="case-study-panel__impact-label">Measurable Impact</h3>
        <div class="case-study-panel__metrics">
          ${project.modalMetrics
            .map(
              (m) => `
            <div class="case-study-panel__metric">
              <div class="case-study-panel__metric-value">${m.value}</div>
              <div class="case-study-panel__metric-label">${m.label}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>`;

    const sectionsHtml = (project.sections || [])
      .map(
        (s, i) => `
      <article class="case-study-panel__section" data-panel-block>
        <div class="case-study-panel__section-head">
          <span class="case-study-panel__section-num">${String(i + 1).padStart(2, "0")}</span>
          <h3 class="case-study-panel__section-title">${s.title}</h3>
        </div>
        <p class="case-study-panel__section-desc">${s.description}</p>
        <figure class="case-study-panel__screenshot">
          <img src="${s.screenshot}" alt="${s.title} screenshot" loading="lazy">
        </figure>
        ${
          s.metrics?.length
            ? `<div class="case-study-panel__section-metrics">
          ${s.metrics
            .map(
              (m) => `
            <div class="case-study-panel__metric case-study-panel__metric--sm">
              <div class="case-study-panel__metric-value">${m.value}</div>
              <div class="case-study-panel__metric-label">${m.label}</div>
            </div>
          `
            )
            .join("")}
        </div>`
            : ""
        }
        ${
          s.highlights?.length
            ? `<div class="case-study-panel__highlights">
          ${s.highlights.map((h) => `<span class="case-study-panel__highlight">${h}</span>`).join("")}
        </div>`
            : ""
        }
      </article>
    `
      )
      .join("");

    const resultHtml = project.resultSummary
      ? `<div class="case-study-panel__block case-study-panel__block--result" data-panel-block>
        <h3>Result</h3>
        <p>${project.resultSummary}</p>
      </div>`
      : "";

    const deliverablesHtml = project.deliverables?.length
      ? `<div class="case-study-panel__deliverables" data-panel-block>
        <h3>What Was Delivered</h3>
        <ul>
          ${project.deliverables.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>`
      : "";

    const pdfHtml = project.pdfUrl
      ? `<a href="${project.pdfUrl}" class="case-study-panel__pdf" target="_blank" rel="noopener noreferrer" data-panel-block>
          Download Full Case Study PDF
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
        </a>`
      : "";

    content.innerHTML = `
      ${metaHtml}
      ${overviewHtml}
      ${challengeSolutionHtml}
      ${impactHtml}
      <div class="case-study-panel__breakdown" data-panel-block>
        <span class="case-study-panel__eyebrow">Case Study</span>
        <h3 class="case-study-panel__breakdown-title">Performance Breakdown</h3>
        <div class="case-study-panel__sections">
          ${sectionsHtml}
        </div>
      </div>
      ${resultHtml}
      ${deliverablesHtml}
      ${pdfHtml}
      <div class="case-study-panel__cta">
        <h3 class="case-study-page__cta-title">Let's Create a High-ROI Campaign Together!</h3>
        <a href="#contact" class="btn btn--primary" data-book>Contact Us Now</a>
      </div>
    `;

    if (progress) progress.textContent = project.title;

    this.panel.classList.add("is-open");
    SmoothScroll.lenis?.stop();
    Utils.lockScroll();
    scroll.scrollTop = 0;

    const tl = gsap.timeline();
    tl.fromTo(this.panel, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" });
    tl.from(
      Utils.$(".case-study-panel__hero-text", hero),
      { opacity: 0, x: -40, duration: 0.8, ease: "power3.out" },
      "-=0.1"
    );
    tl.fromTo(
      Utils.$(".case-study-panel__hero-media", hero),
      { clipPath: "inset(0 0 0 100%)" },
      { clipPath: "inset(0 0 0 0%)", duration: 1, ease: "power4.inOut" },
      "-=0.6"
    );
    tl.from(
      Utils.$$("[data-panel-block]", content),
      { opacity: 0, y: 28, duration: 0.55, stagger: 0.06, ease: "power3.out" },
      "-=0.45"
    );

    Utils.$$(".case-study-panel__screenshot img", content).forEach((img) => {
      img.addEventListener("click", () => window.open(img.src, "_blank", "noopener"));
    });

    Utils.$$("[data-book]", content).forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        this.closePanel();
        const target = document.querySelector("#contact")
          ? "#contact"
          : "/#contact";
        setTimeout(() => {
          if (target.startsWith("#") && typeof SmoothScroll !== "undefined") {
            SmoothScroll.scrollTo(target, { offset: -80 });
            setTimeout(() => document.querySelector("#contact-name")?.focus({ preventScroll: true }), 500);
          } else {
            window.location.href = target;
          }
        }, 450);
      });
    });
  },

  closePanel() {
    if (!this.panel) return;
    const scroll = Utils.$(".case-study-panel__scroll", this.panel);

    gsap.to(this.panel, {
      opacity: 0,
      duration: 0.35,
      ease: "power2.in",
      onComplete: () => {
        this.panel.classList.remove("is-open");
        Utils.unlockScroll();
        SmoothScroll.lenis?.start();
        if (scroll) scroll.scrollTop = 0;
      },
    });
  },
};

window.Portfolio = Portfolio;
