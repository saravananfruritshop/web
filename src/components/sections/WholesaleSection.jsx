import EnquiryForm from "./EnquiryForm";

export default function WholesaleSection() {
  return (
    <section className="section green" id="wholesale">
      <div className="wrap two">
        <div>
          <p className="eyebrow">Wholesale &amp; export</p>
          <h2>Looking for a reliable fruit supplier from India?</h2>
          <p>Importers, distributors, supermarkets and wholesalers are welcome. We handle enquiries for banana varieties and seasonal mangoes, alongside other fresh fruits. Tell us your preferred variety, quantity, destination and packing needs so we can confirm what is available and prepare a quotation.</p>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
