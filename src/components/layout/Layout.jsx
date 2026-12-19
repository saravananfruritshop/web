import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

export default function Layout() {
  const skipToMain = (event) => {
    event.preventDefault();
    const main = document.getElementById("main");
    main?.scrollIntoView();
    main?.focus({ preventScroll: true });
  };

  return (
    <>
      <ScrollToTop />
      <a className="skip" href="/" onClick={skipToMain}>Skip to content</a>
      <Header />
      <main id="main" tabIndex="-1"><Outlet /></main>
      <Footer />
    </>
  );
}
