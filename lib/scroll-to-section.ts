import type { MouseEvent } from "react";

/**
 * Smooth-scrolls to an in-page section when the link points at a `#hash`
 * on the page we're already on. Otherwise does nothing, so Next.js handles
 * the navigation normally. Returns true when it handled the click.
 */
export function scrollToSection(
  event: MouseEvent<HTMLElement>,
  href: string,
): boolean {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return false;
  }

  const url = new URL(href, window.location.href);
  if (!url.hash || url.pathname !== window.location.pathname) return false;

  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return false;

  event.preventDefault();
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
  window.history.pushState(null, "", `${url.pathname}${url.hash}`);
  return true;
}
