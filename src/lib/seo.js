import { useEffect } from "react";

const SITE_NAME = "Saravanan Fruit";

// create-or-update a <meta> tag in <head>
function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

// create-or-update the <link rel="canonical">
function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

// useSeo — call at the top of each page component.
// Sets the <title>, meta description and the Open Graph equivalents.
// Canonical / og:url are built from the live origin at runtime, so the site
// needs no edits when it moves from localhost to its final domain.
export default function useSeo(title, description) {
  useEffect(() => {
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:site_name", SITE_NAME);
    const url = window.location.origin + window.location.pathname;
    setCanonical(url);
    setMeta("property", "og:url", url);
  }, [title, description]);
}
