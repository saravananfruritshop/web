import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Bananas from "./pages/Bananas";
import Mangoes from "./pages/Mangoes";
import FreshFruits from "./pages/FreshFruits";
import Journey from "./pages/Journey";
import Wholesale from "./pages/Wholesale";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="bananas" element={<Bananas />} />
        <Route path="mangoes" element={<Mangoes />} />
        <Route path="fruits" element={<FreshFruits />} />
        <Route path="journey" element={<Journey />} />
        <Route path="wholesale" element={<Wholesale />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
