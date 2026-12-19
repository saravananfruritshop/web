import SectionHead from "../ui/SectionHead";
import FruitGrid from "../catalogue/FruitGrid";

export default function FruitRange({ children }) {
  return (
    <section className="section green" id="fruits">
      <div className="wrap">
        <SectionHead eyebrow="Fresh fruits" title="More from our fruit range" onDark>Availability changes with season. Ask us for current stock.</SectionHead>
        <FruitGrid />
        {children}
      </div>
    </section>
  );
}
