import useSeo from "../lib/seo";
import { Link } from "react-router-dom";
import PageBanner from "../components/ui/PageBanner";

export default function NotFound() {
  useSeo(
    "Page Not Found | Saravanan Fruit",
    "The page you were looking for doesn't exist. Head back to the Saravanan Fruit home page."
  );
  return (
    <>
      <PageBanner eyebrow="404" title="Page not found">That page doesn’t exist.</PageBanner>
      <section className="section"><div className="wrap center-text"><Link className="btn btn-green" to="/">Back to home</Link></div></section>
    </>
  );
}
