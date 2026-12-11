/**
 * ==========================================================================
 * LOADER — Instant dismiss (no cinematic delay)
 * ==========================================================================
 */

const Loader = {
  preloader: null,

  init() {
    this.preloader = Utils.$("#preloader");
    this.complete();
  },

  complete() {
    document.body.classList.remove("is-loading");
    if (this.preloader) {
      this.preloader.remove();
      this.preloader = null;
    }
    window.dispatchEvent(new Event("loaderComplete"));
  },
};

window.Loader = Loader;
