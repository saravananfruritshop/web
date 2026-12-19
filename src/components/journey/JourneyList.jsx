import { useRef } from "react";
import { STEPS } from "../../data/journey";
import { img } from "../../lib/images";
import { useInView } from "../../hooks/useInView";

function JourneyStep({ step, index }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  return (
    <article ref={ref} className={"journey-step" + (index % 2 ? " reverse" : "") + (seen ? " in" : "")}>
      <div className="journey-photo">
        <img src={img(step.image)} alt={`${step.title} — banana supply journey`} width="1200" height="675" loading="lazy" />
      </div>
      <div className="journey-copy">
        <span className="journey-number">{String(index + 1).padStart(2, "0")}</span>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
      </div>
    </article>
  );
}

export default function JourneyList({ limit }) {
  return (
    <div className="journey-list">
      {(limit ? STEPS.slice(0, limit) : STEPS).map((s, i) => <JourneyStep key={s.title} step={s} index={i} />)}
    </div>
  );
}
