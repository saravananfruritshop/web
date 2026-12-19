const CHECKS = ["Careful selection of fresh fruit", "Sorting and grading by variety", "Visual quality inspection", "Appropriate packaging and handling", "Clean handling throughout"];

export default function QualitySection() {
  return (
    <section className="section" id="quality">
      <div className="wrap two">
        <div>
          <p className="eyebrow dark">Quality</p>
          <h2>Quality is our priority</h2>
          <p>Every stage matters — from selecting suitable fruit to preparing an order for its next destination.</p>
          <p className="note">We aim to meet customer specifications and applicable food safety requirements. Certifications will be shown here only once they are held and verified.</p>
        </div>
        <ul className="checks">{CHECKS.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
    </section>
  );
}
