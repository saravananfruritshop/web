import useSeo from "../lib/seo";
import PageBanner from "../components/ui/PageBanner";
import MangoFeature from "../components/sections/MangoFeature";
import WholesaleSection from "../components/sections/WholesaleSection";

export default function Mangoes() {
  useSeo(
    "Mangoes in Season — Wholesale Enquiries | Saravanan Fruit",
    "Wholesale mango supply from Tamil Nadu, with varieties following the harvest. Enquiries welcome from buyers of every size."
  );
  return (
    <>
      <PageBanner eyebrow="Seasonal" title="Mangoes in season">Wholesale mango enquiries, with varieties following the harvest.</PageBanner>
      <section className="section green page-solo"><div className="wrap"><MangoFeature /></div></section>
      <WholesaleSection />
    </>
  );
}
