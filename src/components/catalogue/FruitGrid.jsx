import { useRef, useState } from "react";
import { FRUITS } from "../../data/fruits";
import { img } from "../../lib/images";
import DetailBody from "../ui/DetailBody";

export default function FruitGrid() {
  const [active, setActive] = useState(null);
  const last = useRef(0);                        // keeps the panel filled while it closes
  if (active !== null) last.current = active;
  const fruit = FRUITS[last.current];

  return (
    <>
      <div className="fruit-grid">
        {FRUITS.map((f, i) => (
          <button key={f.name} type="button" className="fruit" aria-expanded={active === i} aria-controls="fruitDetail"
                  onClick={() => setActive(active === i ? null : i)}>
            <img src={img(f.image)} alt="" width="360" height="270" loading="lazy" />
            <span className="fname">{f.name}</span>
          </button>
        ))}
      </div>
      <div className={"more fruit-more" + (active !== null ? " open" : "")} id="fruitDetail" aria-live="polite">
        <div className="more-in">
          <div className="detail-card">
            <img className="dimg" src={img(fruit.image)} alt={fruit.name} />
            <DetailBody item={fruit} category={fruit.cat} />
            <button type="button" className="dclose" aria-label="Close details" onClick={() => setActive(null)}>×</button>
          </div>
        </div>
      </div>
    </>
  );
}
