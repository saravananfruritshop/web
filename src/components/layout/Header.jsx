import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NAV, SITE } from "../../data/site";
import { img } from "../../lib/images";
import { pageTo } from "../../lib/links";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, key } = useLocation();
  const active = pathname === "/" ? "home" : pathname.replace(/^\//, "").split("/")[0];

  useEffect(() => setOpen(false), [pathname, key]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header" id="top">
      <div className="wrap bar">
        <Link className="brand" to="/" aria-label={`${SITE.name} home`}>
          <img src={img("logo.png")} alt="" width="48" height="48" />
          <span>Saravanan <b>Fruit</b></span>
        </Link>
        <nav id="nav" className={open ? "open" : ""} aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.id} to={pageTo(n.id)} className={active === n.id ? "active" : ""} aria-current={active === n.id ? "page" : undefined}>{n.label}</Link>
          ))}
        </nav>
        <div className="actions">
          <button className="menu-btn" aria-label="Menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
