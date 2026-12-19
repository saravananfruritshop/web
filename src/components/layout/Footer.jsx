import { Link } from "react-router-dom";
import { NAV, SITE } from "../../data/site";
import { img } from "../../lib/images";
import { sectionTo } from "../../lib/links";
import { waLink } from "../../lib/whatsapp";

const LINKS = NAV.filter((n) => n.id !== "home" && n.id !== "contact");

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <Link className="brand" to="/" aria-label={`${SITE.name} home`}>
            <img src={img("logo.png")} alt="" width="56" height="56" />
            <span>Saravanan <b>Fruit</b></span>
          </Link>
          <p>Bananas, seasonal mangoes and fresh fruits from Oddanchatram, Tamil Nadu. Retail, wholesale and export enquiries welcome.</p>
        </div>
        <nav className="foot-col" aria-label="Footer">
          <h4>Explore</h4>
          {LINKS.map((n) => <Link key={n.id} to={sectionTo(n.id)}>{n.label}</Link>)}
        </nav>
        <div className="foot-col">
          <h4>Get in touch</h4>
          <p>{SITE.addressLines.map((l, i) => <span key={l}>{l}{i < SITE.addressLines.length - 1 && <br />}</span>)}</p>
          <a href={SITE.phoneHref}>{SITE.phone}</a>
          <a href={SITE.emailHref}>{SITE.email}</a>
          <a className="btn btn-yellow foot-btn" href={waLink("Hello Saravanan Fruit, I would like to know more about your products.")} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        </div>
      </div>
      <div className="wrap foot-bar">
        <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <Link to="/">Back to top</Link>
      </div>
    </footer>
  );
}
