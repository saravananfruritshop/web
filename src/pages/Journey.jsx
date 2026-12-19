import useSeo from "../lib/seo";
import PageBanner from "../components/ui/PageBanner";
import JourneySection from "../components/sections/JourneySection";
import QualitySection from "../components/sections/QualitySection";

export default function Journey() {
  useSeo(
    "Farm to Box — From Field to Your Order | Saravanan Fruit",
    "Seven stages from growing to dispatch — how every Saravanan Fruit order travels from the field to your box."
  );
  return (
    <>
      <PageBanner eyebrow="Farm to box" title="From the field to your order">Seven stages, from growing to dispatch.</PageBanner>
      <JourneySection />
      <QualitySection />
    </>
  );
}
