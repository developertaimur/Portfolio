/**
 * ==========================================================================
 * NAVBAR — Sticky nav, hash URLs, mobile menu
 * ==========================================================================
 */

const Navbar = {
  navbar: null,
  links: [],
  sections: [],
  lastScroll: 0,
  hashLoadTimer: null,
  userNavigated: false,

  init() {
    this.navbar = Utils.$("#navbar");
    if (!this.navbar) return;

    this.links = Utils.$$(".navbar__link, .mobile-menu__link");
    this.sections = Utils.$$("section[id]");

    this.bindEvents();
    this.initActiveNav();
    this.scrollToHashOnLoad();
  },

  isHomePage() {
    const path = (window.location.pathname || "/").replace(/\/+$/, "") || "/";
    return (
      path === "/" ||
      path.toLowerCase().endsWith("/index.html") ||
      /index\.html$/i.test(window.location.pathname)
    );
  },

  /** Parse "#about" | "/#about" | "index.html#about" → "#about" or null */
  getHash(href) {
    if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return null;
    }
    const i = href.indexOf("#");
    if (i === -1) return null;

    const path = href.slice(0, i);
    const hash = href.slice(i);
    if (!hash || hash === "#") return null;

    const homePath =
      path === "" ||
      path === "/" ||
      path === "/index.html" ||
      path === "index.html" ||
      path === "./" ||
      path === "./index.html";

    if (!homePath) return null;
    return hash;
  },

  /** Full path + hash — Hostinger-safe (never hash-only pushState) */
  setUrl(hash, { replace = false } = {}) {
    let url = "/";
    if (hash && hash !== "/" && hash !== "#" && hash !== "#hero") {
      url = "/#" + String(hash).replace(/^#/, "");
    }

    try {
      if (replace && history.replaceState) {
        history.replaceState(null, "", url);
      } else if (history.pushState) {
        history.pushState(null, "", url);
      } else if (url === "/") {
        window.location.hash = "";
      } else {
        window.location.hash = "#" + String(hash).replace(/^#/, "");
      }
    } catch (_) {
      if (url === "/") window.location.hash = "";
      else window.location.hash = "#" + String(hash).replace(/^#/, "");
    }
  },

  goToSection(hash, { replace = false } = {}) {
    const id = hash.slice(1);
    const target = document.getElementById(id);
    if (!target) return false;

    const offset = hash === "#hero" ? 0 : -80;
    if (typeof SmoothScroll !== "undefined" && SmoothScroll.scrollTo) {
      SmoothScroll.scrollTo(target, { offset });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    this.setUrl(hash, { replace });
    this.closeMobileMenu();
    return true;
  },

  scrollToHashOnLoad() {
    const hash = window.location.hash;
    if (!hash || hash === "#") return;

    if (hash === "#hero") {
      this.setUrl("#hero", { replace: true });
      return;
    }

    if (!document.getElementById(hash.slice(1))) return;

    requestAnimationFrame(() => {
      this.hashLoadTimer = setTimeout(() => {
        if (this.userNavigated) return;
        this.goToSection(hash, { replace: true });
      }, 180);
    });
  },

  cancelHashLoad() {
    this.userNavigated = true;
    if (this.hashLoadTimer) {
      clearTimeout(this.hashLoadTimer);
      this.hashLoadTimer = null;
    }
  },

  bindEvents() {
    window.addEventListener("scroll", Utils.throttle(() => this.onScroll(), 50));

    const logo = Utils.$(".navbar__logo");
    if (logo) {
      logo.addEventListener("click", (e) => {
        const href = logo.getAttribute("href");
        if (href !== "/" && href !== "/index.html" && href !== "#hero") return;

        if (this.isHomePage() && Utils.$("#hero")) {
          e.preventDefault();
          this.cancelHashLoad();
          if (typeof SmoothScroll !== "undefined" && SmoothScroll.scrollTo) {
            SmoothScroll.scrollTo("#hero", { offset: 0 });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
          this.setUrl("#hero", { replace: true });
          this.closeMobileMenu();
        }
      });
    }

    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;

      const href = link.getAttribute("href");
      const hash = this.getHash(href);
      if (!hash) return;

      if (this.isHomePage() && document.getElementById(hash.slice(1))) {
        e.preventDefault();
        this.cancelHashLoad();
        this.goToSection(hash);

        if (hash === "#contact") {
          setTimeout(() => {
            Utils.$("#contact-name")?.focus({ preventScroll: true });
          }, 600);
        }
        return;
      }

      if (!this.isHomePage()) {
        e.preventDefault();
        window.location.assign("/#" + hash.replace(/^#/, ""));
      }
    });

    const hamburger = Utils.$("#hamburger");
    if (hamburger) {
      hamburger.addEventListener("click", () => this.toggleMobileMenu());
    }
  },

  onScroll() {
    if (!this.navbar) return;
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      this.navbar.classList.add("is-scrolled");
    } else {
      this.navbar.classList.remove("is-scrolled");
    }

    if (scrollY > this.lastScroll && scrollY > 200) {
      this.navbar.classList.add("is-hidden");
    } else {
      this.navbar.classList.remove("is-hidden");
    }

    this.lastScroll = scrollY;
    this.updateActiveLink();
  },

  initActiveNav() {
    if (typeof ScrollTrigger === "undefined" || typeof gsap === "undefined") return;

    this.sections.forEach((section) => {
      if (section.id === "hero") return;
      ScrollTrigger.create({
        trigger: section,
        start: "top center",
        end: "bottom center",
        onEnter: () => this.setActive(section.id),
        onEnterBack: () => this.setActive(section.id),
      });
    });
  },

  setActive(id) {
    this.links.forEach((link) => {
      const href = link.getAttribute("href") || "";
      const hash = this.getHash(href);
      const isWork = href === "/work" || href.endsWith("/work");

      let active = false;
      if (isWork) {
        active = !this.isHomePage() || id === "work";
      } else if (hash) {
        active = hash === `#${id}`;
      }

      link.classList.toggle("is-active", active);
    });
  },

  updateActiveLink() {
    if (!this.isHomePage()) {
      this.links.forEach((link) => {
        const href = link.getAttribute("href") || "";
        const isWork = href === "/work" || href.endsWith("/work");
        link.classList.toggle("is-active", isWork);
      });
      return;
    }

    let current = "";
    this.sections.forEach((section) => {
      if (section.id === "hero") return;
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.id;
    });
    if (current) this.setActive(current);
  },

  toggleMobileMenu() {
    const menu = Utils.$("#mobile-menu");
    const hamburger = Utils.$("#hamburger");
    if (!menu || !hamburger) return;

    const isOpen = menu.classList.toggle("is-open");
    hamburger.classList.toggle("is-active", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    document.body.style.overflow = isOpen ? "hidden" : "";
  },

  closeMobileMenu() {
    const menu = Utils.$("#mobile-menu");
    const hamburger = Utils.$("#hamburger");
    if (menu) menu.classList.remove("is-open");
    if (hamburger) {
      hamburger.classList.remove("is-active");
      hamburger.setAttribute("aria-expanded", "false");
    }
    document.body.style.overflow = "";
  },
};

window.Navbar = Navbar;
