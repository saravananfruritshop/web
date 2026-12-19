import { Link } from "react-router-dom";
import SectionHead from "../ui/SectionHead";
import VarietyGrid from "../catalogue/VarietyGrid";

export default function BananaCatalogue({ limit }) {
  return (
    <section className="section cream" id="bananas">
      <div className="wrap">
        <SectionHead eyebrow="Catalogue" title="The world of bananas">Tap View details on any variety to open the full description right in the card.</SectionHead>
        <VarietyGrid limit={limit} />
        {limit && <div className="more-link"><Link className="btn btn-green" to="/bananas">See all banana varieties</Link></div>}
      </div>
    </section>
  );
}
