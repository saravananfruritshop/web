import useSeo from "../lib/seo";
import PageBanner from "../components/ui/PageBanner";
import ContactSection from "../components/sections/ContactSection";

export default function Contact() {
  useSeo(
    "Contact Us — Oddanchatram, Tamil Nadu | Saravanan Fruit",
    "Call, email or visit us near Oddanchatram Bus Stand — retail orders, bulk supply and international enquiries."
  );
  return (
    <>
      <PageBanner eyebrow="Contact" title="Get in touch">Retail orders, bulk supply and international enquiries.</PageBanner>
      <ContactSection />
    </>
  );
}
