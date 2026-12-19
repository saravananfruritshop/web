import { Link } from "react-router-dom";
import SectionHead from "../ui/SectionHead";
import JourneyList from "../journey/JourneyList";

export default function JourneySection({ limit }) {
  return (
    <section className="section cream" id="journey">
      <div className="wrap">
        <SectionHead eyebrow="Farm to box" title="Our journey of freshness" center
          note="Illustrative process — update the stages to match your actual operations.">
          From growing fields and seasonal orchards to careful selection and prepared cartons. A closer look at the journey behind every order.
        </SectionHead>
        <JourneyList limit={limit} />
        {limit && <div className="more-link"><Link className="btn btn-green" to="/journey">See the full journey</Link></div>}
      </div>
    </section>
  );
}
