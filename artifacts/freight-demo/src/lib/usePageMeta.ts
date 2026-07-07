import { useEffect } from "react";

const SITE_NAME = "Shree Krishna Logistics";

function upsertCanonical(href: string): { el: HTMLLinkElement; created: boolean; prevHref: string } {
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const created = !el;
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  const prevHref = el.getAttribute("href") ?? "";
  el.setAttribute("href", href);
  return { el, created, prevHref };
}

/**
 * Sets <title>, <meta name="description">, and <link rel="canonical"> for the current page.
 * Restores the previous values on unmount so navigation doesn't leak stale meta.
 */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title ? `${title} — ${SITE_NAME}` : SITE_NAME;

    const el = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const prevDesc = el?.getAttribute("content") ?? "";
    if (description && el) el.setAttribute("content", description);

    // Canonical URL — strips query + hash, drops trailing slash except at root.
    const { origin, pathname } = window.location;
    const path = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
    const canonical = upsertCanonical(`${origin}${path}`);

    return () => {
      document.title = prevTitle;
      if (description && el && prevDesc) el.setAttribute("content", prevDesc);
      if (canonical.created) {
        canonical.el.remove();
      } else if (canonical.prevHref) {
        canonical.el.setAttribute("href", canonical.prevHref);
      }
    };
  }, [title, description]);
}
