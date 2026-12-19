// Title strip for inner pages (the home page has the full hero instead).
export default function PageBanner({ eyebrow, title, children }) {
  return (
    <section className="page-banner">
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {children && <p className="lead">{children}</p>}
      </div>
    </section>
  );
}
