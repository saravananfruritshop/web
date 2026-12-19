import { useCallback, useEffect, useRef, useState } from "react";
import { VARIETIES } from "../../data/varieties";
import { img } from "../../lib/images";
import { useInView } from "../../hooks/useInView";
import { useReducedMotion } from "../../hooks/useReducedMotion";

// 7 varieties ride a dashed 180° arc (right → left). The one at the top slot is "active"
// and shown on the big plate. Everything is positioned in % of a square box, so it scales.
const N = VARIETIES.length, TOP = 3, CX = 50, CY = 56, R = 43, STEP = 30;
const mod = (a, m) => ((a % m) + m) % m;

export default function AboutOrbit() {
  const reduce = useReducedMotion();
  const box = useRef(null);
  const onScreen = useInView(box);
  const [progress, setProgress] = useState(0);
  const target = useRef(0), current = useRef(0), raf = useRef(0), swipeX = useRef(null);

  const goTo = useCallback((t) => {
    target.current = t;
    cancelAnimationFrame(raf.current);
    if (reduce) { current.current = t; setProgress(t); return; }
    const from = current.current, t0 = performance.now(), dur = 850;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      current.current = from + (t - from) * e;
      setProgress(current.current);
      if (k < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, [reduce]);

  const goToItem = (i) => goTo(target.current + Math.round(mod(i - TOP - target.current + N / 2, N) - N / 2));

  useEffect(() => {                                   // autoplay only while visible
    if (reduce || !onScreen) return;
    const id = setInterval(() => goTo(target.current + 1), 3200);
    return () => clearInterval(id);
  }, [reduce, onScreen, goTo]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const active = mod(Math.round(progress) + TOP, N);
  const [shown, setShown] = useState(active), [swap, setSwap] = useState(false);
  useEffect(() => {                                   // quick fade when the big plate changes
    if (shown === active) return;
    if (reduce) { setShown(active); return; }
    setSwap(true);
    const t = setTimeout(() => { setShown(active); setSwap(false); }, 170);
    return () => clearTimeout(t);
  }, [active, shown, reduce]);

  const v = VARIETIES[active];
  return (
    <div className="wrap about-grid">
      <div className="orbit" id="orbit" ref={box}
           onPointerDown={(e) => { swipeX.current = e.clientX; }}
           onPointerUp={(e) => {
             if (swipeX.current == null) return;
             const dx = e.clientX - swipeX.current; swipeX.current = null;
             if (Math.abs(dx) > 40) goTo(target.current + (dx < 0 ? 1 : -1));
           }}
           onPointerCancel={() => { swipeX.current = null; }}
           onKeyDown={(e) => { if (e.key === "ArrowRight") goTo(target.current + 1); if (e.key === "ArrowLeft") goTo(target.current - 1); }}>
        <div className="orbit-bg" aria-hidden="true" />
        <svg className="orbit-path" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path d="M 7 56 A 43 43 0 0 1 93 56" fill="none" /></svg>
        <div className="orbit-items" role="group" aria-label="Banana varieties">
          {VARIETIES.map((b, i) => {
            const rel = mod(i - progress + 0.5, N) - 0.5;
            const th = ((180 - rel * STEP) * Math.PI) / 180;
            let o = 1;
            if (rel < 0) o = 1 + rel * 2; else if (rel > N - 1) o = 1 - (rel - (N - 1)) * 2;
            const near = Math.max(0, 1 - Math.abs(rel - TOP));
            return (
              <button key={b.id} type="button" className="orbit-item" aria-label={b.name} aria-pressed={i === active}
                      tabIndex={o < 0.5 ? -1 : 0} onClick={() => goToItem(i)}
                      style={{ left: `${(CX + R * Math.cos(th)).toFixed(2)}%`, top: `${(CY - R * Math.sin(th)).toFixed(2)}%`,
                               opacity: Math.max(0, Math.min(1, o)), transform: `scale(${(1 + 0.22 * near).toFixed(3)})`,
                               zIndex: 10 + Math.round(near * 10), pointerEvents: o < 0.5 ? "none" : "auto" }}>
                <img src={img(b.image)} alt="" width="120" height="96" draggable="false" />
              </button>
            );
          })}
        </div>
        <div className="orbit-main"><img className={swap ? "swap" : ""} src={img(VARIETIES[shown].image)} alt={`${VARIETIES[shown].name} bananas`} width="500" height="400" /></div>
      </div>

      <div className="about-copy">
        <p className="eyebrow dark">About us</p>
        <h2>Bringing nature's finest fruits to the world</h2>
        <p>Based in Oddanchatram, Dindigul, Saravanan Fruit brings together a wide selection of banana varieties and seasonal fresh fruits. Alongside our banana range, we offer mangoes for wholesale buyers, with different varieties available during the mango season. We welcome retail customers, traders, distributors and international buyers looking for a dependable connection to Indian produce.</p>
        <p>Our fruit range changes with the season. Share your preferred variety, quantity and destination, and we can confirm current availability, specifications and packing options.</p>
        <div className="variety" aria-live="polite">
          <small>{String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}</small>
          <h3>{/banana/i.test(v.name) ? v.name : `${v.name} Banana`}</h3>
          <p>{v.desc}</p>
        </div>
      </div>
    </div>
  );
}
