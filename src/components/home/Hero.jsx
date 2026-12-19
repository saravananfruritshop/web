import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { img } from "../../lib/images";
import { sectionTo } from "../../lib/links";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {   // banana + script word drift at different speeds via --sy
    if (reduce) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ref.current?.style.setProperty("--sy", Math.min(window.scrollY, 900)); ticking = false; });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [reduce]);

  return (
    <section className="hero" id="home" ref={ref}>
      <div className="fog fog-1" aria-hidden="true" />
      <div className="fog fog-2" aria-hidden="true" />
      <div className="hero-stage wrap">
        <div className="dial" aria-hidden="true" />
        <p className="script" aria-hidden="true">Bananas</p>
        <div className="px px-a"><img className="fl fl-a" src={img("banana-a.webp")} alt="A fresh bunch of ripe bananas" width="1024" height="682" fetchPriority="high" /></div>
        <div className="px px-b" aria-hidden="true"><img className="fl fl-b" src={img("banana-b.webp")} alt="" width="1024" height="682" /></div>
        <div className="px px-c" aria-hidden="true"><img className="fl fl-c" src={img("mango-splash.gif")} alt="" width="418" height="418" /></div>
      </div>
      <div className="hero-copy wrap">
        <p className="eyebrow">Oddanchatram · Tamil Nadu · India</p>
        <h1>From Indian farms <em>to the world.</em></h1>
        <p className="lead">Premium banana varieties and carefully selected fresh fruits for retail customers, wholesalers and international buyers.</p>
        <div className="cta">
          <Link className="btn btn-yellow" to={sectionTo("bananas")}>Shop bananas</Link>
          <Link className="btn btn-light" to={sectionTo("wholesale")}>Wholesale enquiry</Link>
        </div>
      </div>
    </section>
  );
}
