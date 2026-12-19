export default function SectionHead({ eyebrow, title, center = false, onDark = false, children, note }) {
  return (
    <header className={"sec-head" + (center ? " center" : "")}>
      <p className={"eyebrow" + (onDark ? "" : " dark")}>{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
      {note && <small className="journey-note">{note}</small>}
    </header>
  );
}
