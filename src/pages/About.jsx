import useSeo from "../lib/seo";
import PageBanner from "../components/ui/PageBanner";
import AboutSection from "../components/sections/AboutSection";
import QualitySection from "../components/sections/QualitySection";
import ContactSection from "../components/sections/ContactSection";

export default function About() {
  useSeo(
    "About Us — Rooted in Oddanchatram | Saravanan Fruit",
    "Who we are, what we supply and how we look after every order — the story behind Saravanan Fruit of Oddanchatram."
  );
  return (
    <>
      <PageBanner eyebrow="About us" title="Rooted in Oddanchatram">Who we are, what we supply and how we look after every order.</PageBanner>
      <AboutSection />
      <QualitySection />
      <ContactSection />
    </>
  );
}
