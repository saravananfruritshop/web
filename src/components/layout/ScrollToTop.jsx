import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useReducedMotion } from "../../hooks/useReducedMotion";

// New page -> top. Link with a #section -> scroll to that section (also when already on it).
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    const t = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }, 60);
    return () => clearTimeout(t);
  }, [pathname, hash, key, reduce]);
  return null;
}
