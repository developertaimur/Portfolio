/**
 * ==========================================================================
 * UTILS — Shared helper functions
 * ==========================================================================
 */

const Utils = {
  /** Select single element */
  $(selector, parent = document) {
    return parent.querySelector(selector);
  },

  /** Select multiple elements */
  $$(selector, parent = document) {
    return [...parent.querySelectorAll(selector)];
  },

  /** Debounce function calls */
  debounce(fn, delay = 150) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  },

  /** Throttle function calls */
  throttle(fn, limit = 100) {
    let inThrottle;
    return (...args) => {
      if (!inThrottle) {
        fn(...args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  },

  /** Check if user prefers reduced motion */
  prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  },

  /** Check if touch device */
  isTouchDevice() {
    return "ontouchstart" in window || navigator.maxTouchPoints > 0;
  },

  /** Format number with suffix */
  formatNumber(num, suffix = "") {
    if (num >= 1000000) return (num / 1000000).toFixed(0) + "M" + suffix;
    if (num >= 1000) return (num / 1000).toFixed(0) + "K" + suffix;
    return num + suffix;
  },

  /** Animate counter from 0 to target */
  animateCounter(el, target, duration = 2, suffix = "") {
    if (!el || Utils.prefersReducedMotion()) {
      el.textContent = target + suffix;
      return;
    }

    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration,
      ease: "power2.out",
      onUpdate: () => {
        const current = Math.floor(obj.val);
        if (target >= 1000000) {
          el.textContent = (current / 1000000).toFixed(0) + "M" + suffix;
        } else if (target >= 1000) {
          el.textContent = (current / 1000).toFixed(0) + "K" + suffix;
        } else {
          el.textContent = current + suffix;
        }
      },
    });
  },

  /** Text scramble effect */
  scrambleText(el, finalText, duration = 1.5) {
    if (!el || Utils.prefersReducedMotion()) {
      el.textContent = finalText;
      return;
    }

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const length = finalText.length;
    let frame = 0;
    const totalFrames = Math.floor(duration * 60);

    const interval = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      let result = "";

      for (let i = 0; i < length; i++) {
        if (progress > i / length) {
          result += finalText[i];
        } else {
          result += chars[Math.floor(Math.random() * chars.length)];
        }
      }

      el.textContent = result;

      if (frame >= totalFrames) {
        clearInterval(interval);
        el.textContent = finalText;
      }
    }, 1000 / 60);
  },

  /** Copy text to clipboard */
  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      return true;
    }
  },

  /** Lock body scroll */
  lockScroll() {
    document.body.style.overflow = "hidden";
  },

  /** Unlock body scroll */
  unlockScroll() {
    document.body.style.overflow = "";
  },

  /** Get scroll progress 0-1 */
  getScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    return docHeight > 0 ? scrollTop / docHeight : 0;
  },
};

window.Utils = Utils;
