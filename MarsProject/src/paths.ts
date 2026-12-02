// The site can be served from the domain root (Vercel, local dev) or from a
// sub-folder (GitHub Pages: /<repository-name>/). Vite exposes the configured
// `base` as BASE_URL, and every internal link goes through these helpers.
const base = import.meta.env.BASE_URL;

/** Prefixes a root-relative path ("/about") with the site base. Anything else ("#", full URLs) is returned unchanged. */
export function withBase(path: string): string {
  return path.startsWith('/') ? base + path.slice(1) : path;
}

/** Returns the current page as a route without the base or trailing slash, e.g. "/projects/plant-buddy". */
export function getRoute(): string {
  const { pathname } = window.location;
  const route = pathname.startsWith(base)
    ? `/${pathname.slice(base.length)}`
    : pathname;

  return route.replace(/\/+$/, '') || '/';
}
