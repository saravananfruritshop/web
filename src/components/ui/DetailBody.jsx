import { waLink } from "../../lib/whatsapp";

const BASE = [["Grade & size", "As per current availability"], ["Packaging", "Box / bulk options on request"], ["Price", "Request a quotation"]];

/** Description + facts table + WhatsApp button, shared by banana cards and fruit panels. */
export default function DetailBody({ item, category }) {
  const rows = [["Category", category]];
  if (item.taste) rows.push(["Taste & texture", item.taste]);
  if (item.use) rows.push(["Best for", item.use]);
  rows.push(["Origin", "India"], ...BASE);
  return (
    <div className="more-grid">
      <div>
        <h4>About {item.name}</h4>
        <p>{item.long || item.desc}</p>
      </div>
      <div>
        <table><tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
        <div className="cta">
          <a className="btn btn-green" target="_blank" rel="noopener noreferrer"
             href={waLink(`Hello Saravanan Fruit, please share availability and a quotation for ${item.name}.`)}>Enquire on WhatsApp</a>
        </div>
      </div>
    </div>
  );
}
