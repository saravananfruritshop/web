import useSeo from "../lib/seo";
import PageBanner from "../components/ui/PageBanner";
import BananaCatalogue from "../components/sections/BananaCatalogue";
import WholesaleSection from "../components/sections/WholesaleSection";

export default function Bananas() {
  useSeo(
    "Banana Varieties — Retail, Wholesale & Export | Saravanan Fruit",
    "Seven banana varieties from Oddanchatram, Tamil Nadu — for retail buyers, wholesalers and exporters, matched to your order."
  );
  return (
    <>
      <PageBanner eyebrow="Catalogue" title="Banana varieties">Seven varieties for retail, wholesale and export, matched to your order.</PageBanner>
      <BananaCatalogue />
      <WholesaleSection />
    </>
  );
}
