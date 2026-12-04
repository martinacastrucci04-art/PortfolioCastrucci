// The site can run from the root of a domain or from a sub-folder (GitHub Pages uses /PortfolioCastrucci/)
// Vite gives the base as BASE_URL, so every internal link goes through the helpers below
const base = import.meta.env.BASE_URL;

// Adds the base to a path that starts with "/", like "/about"
// Anything else, like "#" or a full link, stays the same
export function withBase(path: string): string {
  return path.startsWith('/') ? base + path.slice(1) : path;
}

// Gives the current page as a route without the base, like "/projects/plant-buddy"
// The slash at the end is removed too
export function getRoute(): string {
  const { pathname } = window.location;
  const route = pathname.startsWith(base)
    ? `/${pathname.slice(base.length)}`
    : pathname;

  return route.replace(/\/+$/, '') || '/';
}
