function normalizePath(pathname) {
  let clean = pathname.replace(/\.html$/, "").replace(/\/index$/, "");
  if (clean.length > 1 && clean.endsWith("/")) {
    clean = clean.slice(0, -1);
  }
  return clean || "/";
}

class RouterStore {
  path = $state(typeof window !== "undefined" ? normalizePath(window.location.pathname) : "/");
  copyStatus = $state("");

  constructor() {
    if (typeof window === "undefined") return;
    window.addEventListener("popstate", () => {
      this.path = normalizePath(window.location.pathname);
    });
  }

  navigate(href, event) {
    if (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      event.preventDefault();
    }

    const url = new URL(href, window.location.origin);
    const nextPath = normalizePath(url.pathname);
    const nextFull = nextPath + url.hash;

    if (window.location.pathname + window.location.hash !== nextFull) {
      window.history.pushState({}, "", nextFull);
    }
    this.path = nextPath;

    if (url.hash) {
      const id = url.hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView();
      });
    } else {
      window.scrollTo({ top: 0 });
    }
  }

  announceCopy(message) {
    this.copyStatus = message;
  }
}

export const router = new RouterStore();
