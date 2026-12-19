import useSeo from "../lib/seo";
import PageBanner from "../components/ui/PageBanner";
import FruitRange from "../components/sections/FruitRange";
import ContactSection from "../components/sections/ContactSection";

export default function FreshFruits() {
  useSeo(
    "Fresh Fruit Range | Saravanan Fruit, Oddanchatram",
    "Apples, oranges, grapes, pomegranates and seasonal fruits, sourced carefully for retail and wholesale customers in Tamil Nadu."
  );
  return (
    <>
      <PageBanner eyebrow="Fresh fruits" title="Our fruit range">Apples, oranges, grapes, pomegranates and seasonal mangoes.</PageBanner>
      <FruitRange />
      <ContactSection />
    </>
  );
}
