import useSeo from "../lib/seo";
import Hero from "../components/home/Hero";
import AboutSection from "../components/sections/AboutSection";
import BananaCatalogue from "../components/sections/BananaCatalogue";
import FruitRange from "../components/sections/FruitRange";
import MangoFeature from "../components/sections/MangoFeature";
import JourneySection from "../components/sections/JourneySection";
import QualitySection from "../components/sections/QualitySection";
import WholesaleSection from "../components/sections/WholesaleSection";
import ContactSection from "../components/sections/ContactSection";

// The home page carries every section; the navbar links jump to them.
export default function Home() {
  useSeo(
    "Saravanan Fruit | Bananas & Fresh Fruits, Oddanchatram",
    "Saravanan Fruit supplies banana varieties and fresh fruits from Oddanchatram, Tamil Nadu. Retail, wholesale and export enquiries welcome."
  );
  return (
    <>
      <Hero />
      <AboutSection />
      <BananaCatalogue />
      <FruitRange><MangoFeature /></FruitRange>
      <JourneySection />
      <QualitySection />
      <WholesaleSection />
      <ContactSection />
    </>
  );
}
