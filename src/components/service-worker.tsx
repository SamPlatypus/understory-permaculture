import { useEffect } from "react";

/**
 * Registers the offline service worker that `npm run build:pages` writes to
 * the site root (`sw.js`, beside `index.html`). Mounted only in that build, so
 * the dev server and other deploys never get a worker caching their assets.
 */
export function ServiceWorkerRegistration() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const base = import.meta.env.BASE_URL;
    const register = () => {
      navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch((error) => {
        console.warn("Offline support is unavailable:", error);
      });
    };
    if (document.readyState === "complete") {
      register();
      return;
    }
    window.addEventListener("load", register, { once: true });
    return () => window.removeEventListener("load", register);
  }, []);

  return null;
}
