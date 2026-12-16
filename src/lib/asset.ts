/**
 * URL for a file in `public/`, prefixed with the site's base path.
 *
 * The app is served from `/` in development and on its default host, but from
 * a sub-path on GitHub Pages (`/<repo>/`). Root-absolute paths such as
 * `/media/hero.jpg` would miss that prefix, so public files go through here.
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}
