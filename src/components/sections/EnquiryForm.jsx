import { useState } from "react";
import { waLink } from "../../lib/whatsapp";

export default function EnquiryForm() {
  const [invalid, setInvalid] = useState({});
  const [msg, setMsg] = useState("");
  const [link, setLink] = useState(null);

  function onSubmit(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const bad = { name: !d.get("name").trim(), need: !d.get("need").trim() };
    setInvalid(bad); setLink(null);
    if (bad.name || bad.need) { setMsg("Please fill in the highlighted fields."); e.currentTarget.elements[bad.name ? "name" : "need"].focus(); return; }
    setMsg("");
    const url = waLink(`Wholesale enquiry\nName: ${d.get("name")}\nCompany/Country: ${d.get("company") || "-"}\nRequirement: ${d.get("need")}\nMessage: ${d.get("msg") || "-"}`);
    let win = null;
    try { win = window.open(url, "_blank", "noopener"); } catch { /* sandboxed preview */ }
    if (!win) { setMsg("Your message is ready. "); setLink(url); }   // popup blocked: offer a real link
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <label>Name<input name="name" autoComplete="name" required aria-invalid={!!invalid.name} /></label>
      <label>Company / country<input name="company" autoComplete="organization" /></label>
      <label>Product &amp; quantity<input name="need" required aria-invalid={!!invalid.need} placeholder="e.g. Cavendish bananas or seasonal mangoes, quantity and destination" /></label>
      <label>Message<textarea name="msg" rows="3" /></label>
      <button className="btn btn-yellow" type="submit">Send on WhatsApp</button>
      <p className="form-msg" role="status">{msg}{link && <a href={link} target="_blank" rel="noopener noreferrer">Open WhatsApp to send it</a>}</p>
    </form>
  );
}
