import { SITE } from "../../data/site";
import { waLink } from "../../lib/whatsapp";

export default function ContactSection() {
  return (
    <section className="section contact-section" id="contact">
      <div className="wrap center-text">
        <p className="eyebrow dark">Contact</p>
        <h2>Let's connect</h2>
        <p>Retail orders, bulk supply and international enquiries — let’s talk fruit.</p>
        <address>
          <p><b>Location:</b> {SITE.address}</p>
          <p><b>Phone:</b> <a href={SITE.phoneHref}>{SITE.phone}</a></p>
          <p><b>Email:</b> <a href={SITE.emailHref}>{SITE.email}</a></p>
        </address>
        <a className="btn btn-green" target="_blank" rel="noopener noreferrer" href={waLink("Hello Saravanan Fruit, I would like to know more about your products.")}>Chat on WhatsApp</a>
      </div>
    </section>
  );
}
