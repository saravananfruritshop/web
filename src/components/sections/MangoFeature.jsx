import { Link } from "react-router-dom";
import { img } from "../../lib/images";
import { sectionTo } from "../../lib/links";

const PHOTOS = [
  { file: "mango-3.webp", alt: "Fresh mangoes arranged in a basket", caption: "Fresh seasonal mango selection", large: true },
  { file: "mango-1.webp", alt: "Ripe mangoes with golden flesh", caption: "Ripe mango fruit" },
  { file: "mango-5.webp", alt: "Golden mangoes ready for selection", caption: "Selected for buyer requirements" },
];

export default function MangoFeature() {
  return (
    <div className="mango-feature" id="mangoes">
      <div className="mango-intro">
        <p className="eyebrow">Seasonal spotlight · Wholesale</p>
        <h3>Mango season, many varieties.</h3>
        <p>We offer mangoes in season for wholesale enquiries. Variety selection and volumes depend on the harvest period and current sourcing. Contact us for the latest availability, grades and packing requirements.</p>
        <p className="mango-varieties"><strong>Varieties may include:</strong> Alphonso, Banganapalli, Kesar, Totapuri, Neelam and other seasonal selections — subject to availability.</p>
        <Link className="btn btn-yellow" to={sectionTo("wholesale")}>Enquire about mangoes</Link>
      </div>
      <div className="mango-photos">
        {PHOTOS.map((p) => (
          <figure key={p.file} className={"mango-photo" + (p.large ? " mango-photo-large" : "")}>
            <img src={img(p.file)} alt={p.alt} loading="lazy" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
