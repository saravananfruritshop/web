import useSeo from "../lib/seo";
import PageBanner from "../components/ui/PageBanner";
import WholesaleSection from "../components/sections/WholesaleSection";
import QualitySection from "../components/sections/QualitySection";

export default function Wholesale() {
  useSeo(
    "Wholesale & Export Supply from India | Saravanan Fruit",
    "Bulk banana and fruit supply for importers, distributors, supermarkets and wholesalers. Export enquiries welcome."
  );
  return (
    <>
      <PageBanner eyebrow="Wholesale & export" title="Supply from India">Importers, distributors, supermarkets and wholesalers are welcome.</PageBanner>
      <WholesaleSection />
      <QualitySection />
    </>
  );
}
