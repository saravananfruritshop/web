import { useEffect, useRef } from "react";
import DetailBody from "../ui/DetailBody";
import { img } from "../../lib/images";
import { useReducedMotion } from "../../hooks/useReducedMotion";

export default function VarietyCard({ variety, open, onToggle }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const panelId = `more-${variety.id}`;

  useEffect(() => {   // bring the grown card into view once its panel has opened
    if (!open) return;
    const t = setTimeout(() => ref.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }), 480);
    return () => clearTimeout(t);
  }, [open, reduce]);

  return (
    <article ref={ref} className={"card editorial-card" + (open ? " open" : "")}>
      <button className="card-photo" type="button" tabIndex={-1} aria-hidden="true" onClick={onToggle}>
        <img src={img(variety.image)} alt={`${variety.name} bananas`} width="700" height="525" loading="lazy" />
      </button>
      <div className="card-b">
        <span className="tag">Retail &amp; wholesale</span>
        <h3>{variety.name}</h3>
        <p>{variety.desc}</p>
        <button className="btn btn-green" type="button" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
          {open ? "Hide details" : "View details"}
        </button>
      </div>
      <div className="more" id={panelId}><div className="more-in"><DetailBody item={variety} category="Banana" /></div></div>
    </article>
  );
}
