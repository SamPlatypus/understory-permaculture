import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { ServiceWorkerRegistration } from "@/components/service-worker";
import { asset } from "@/lib/asset";
import appCss from "../styles.css?url";

const APP_NAME = "Understory";

/**
 * The GitHub Pages build (`npm run build:pages`) is a static, installable PWA:
 * it ships its own manifest, icons and service worker from `public/`. Other
 * builds keep the platform's `/__grok/` manifest, which a server renders.
 */
const GITHUB_PAGES = import.meta.env.VITE_GITHUB_PAGES === "true";

const pwaMeta = GITHUB_PAGES
  ? [
      { name: "application-name", content: APP_NAME },
      { name: "apple-mobile-web-app-title", content: APP_NAME },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black" },
    ]
  : [];

const pwaLinks = GITHUB_PAGES
  ? [
      { rel: "manifest", href: asset("manifest.webmanifest") },
      { rel: "apple-touch-icon", href: asset("icons/apple-touch-icon.png") },
      { rel: "icon", type: "image/png", sizes: "192x192", href: asset("icons/icon-192.png") },
    ]
  : [
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ];

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Understory is a 72-hour Permaculture Design Course organised by Holmgren's twelve principles, with lectures, quizzes, a design record, and a completion certificate.",
      },
      { name: "theme-color", content: "#14110e" },
      ...pwaMeta,
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: asset("favicon.svg") },
      { rel: "stylesheet", href: appCss },
      ...pwaLinks,
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,620&family=Outfit:wght@400;500;600&display=swap",
      },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        {GITHUB_PAGES ? <ServiceWorkerRegistration /> : null}
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
