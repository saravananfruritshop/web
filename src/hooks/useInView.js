import { useEffect, useState } from "react";

/** True while the element is on screen. With `once`, stays true after the first time. */
export function useInView(ref, { once = false, threshold = 0.12 } = {}) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting);
      if (e.isIntersecting && once) io.disconnect();
    }, { threshold });
    io.observe(node);
    return () => io.disconnect();
  }, [ref, once, threshold]);
  return seen;
}
