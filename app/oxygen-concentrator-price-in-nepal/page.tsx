import type { Metadata } from "next";
import "./price.css";

const site = "https://www.metsnepal.com";
const url = site + "/oxygen-concentrator-price-in-nepal";
const title = "Oxygen Concentrator Price in Nepal | 5L Rental NPR 5,000 | METS";
const description = "Rent a 5-litre oxygen concentrator for NPR 5,000 per month in Nepal. Get METS purchase quotes for AirSep 5L, 10L and CAIRE portable models.";
const image = (file: string) => site + "/images/optimized/" + file + ".webp";
const products = [
  ["AirSep VisionAire 5", "5 litre", "visionaire-oxygen-concentrator", "airsep-document-1-d0f3a4cb9b-700"],
  ["AirSep NewLife Intensity 10", "10 litre", "newlife-intensity-10-oxygen-concentrator", "airsep-document-2-ef99a56a40-255"],
  ["CAIRE SeQual Eclipse 5", "Portable", "caire-sequal-eclipse-5-portable-oxygen-concentrator", "caire-list-image1-5d3c761485-300"],
];
const photo = image(products[0][3]);
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "METS Nepal", images: [photo], type: "website" },
  twitter: { card: "summary", title, description, images: [photo] },
};
const whatsapp = (message: string) => "https://wa.me/9779841449957?text=" + encodeURIComponent("Hello METS Nepal. " + message);
const rental = whatsapp("I would like to rent a 5-litre oxygen concentrator for NPR 5,000 per month. Please confirm availability, deposit and delivery charges.");
const org = { "@id": site + "/#business", "@type": "Organization", name: "Multi Equipment Trade and Services Pvt. Ltd.", alternateName: "METS Nepal", url: site, telephone: "+9779841449957" };
const schema = {
  "@context": "https://schema.org", "@graph": [
    { "@type": "Service", name: "5-litre oxygen concentrator rental in Nepal", provider: org,
      areaServed: "Nepal", offers: { "@type": "Offer", url, price: 5000, priceCurrency: "NPR",
        priceSpecification: { "@type": "UnitPriceSpecification", price: 5000, priceCurrency: "NPR", unitText: "month" } } },
    { "@type": "BreadcrumbList", itemListElement: ["Home", "Oxygen concentrator price in Nepal"].map((name,i) =>
      ({ "@type": "ListItem", position: i+1, name, item: i ? url : site })) },
    { "@type": "ItemList", name: "Oxygen concentrators available for quotation", itemListElement: products.map(([name,,slug],i) =>
      ({ "@type": "ListItem", position: i+1, name, url: site + "/products/" + slug })) },
  ],
};

export default function PricePage() {
  return <div className="mets-price">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
    <div>
      <section id="rental">
        <div>
          <small>METS Nepal &nbsp; / &nbsp; Rental &amp; purchase</small>
          <h1>Oxygen concentrator price in Nepal</h1>
          <p>Rent a 5-litre oxygen concentrator from METS for</p>
          <div className="rate"><strong>NPR 5,000</strong> / month</div>
          <p>Tell us your location and start date so we can confirm availability and any delivery or deposit costs.</p>
          <a className="action" href={rental}>Check availability on WhatsApp ↗</a><p><a href="/oxygen-concentrator-rental-in-kathmandu-and-lalitpur">Rental costs and booking in Kathmandu and Lalitpur</a></p>
        </div>
        <figure><img fetchPriority="high" src={photo} alt="AirSep VisionAire 5 oxygen concentrator" />
          <figcaption>AirSep VisionAire 5 shown. Rental model may vary.</figcaption>
        </figure>
      </section>
      <section id="purchase">
        <small>Purchase options</small>
        <h2>How much does it cost to buy?</h2>
        <p>METS quotes each model individually in Nepalese rupees. The NPR 5,000 monthly rate applies only to a 5-litre rental. Ask for the purchase price, warranty period and delivery cost together.</p>
        {products.map(([name,type,slug,file])=><article key={slug}>
          <img src={image(file)} alt="" width="80" height="80" loading="lazy" />
          <div><small>{type}</small><h3><a href={site+"/products/"+slug}>{name}</a></h3></div>
          <a className="quote" href={whatsapp("Please quote the purchase price in NPR for the "+name+", including warranty terms and delivery charges.")} aria-label={"Get a purchase quote for "+name}>Get price ↗</a>
        </article>)}
        <p>Prefer a written enquiry? <a href={site+"/request-quote"}>Use our quote form</a> or call <a href="tel:+9779841449957">9841449957</a>.</p>
      </section>
      <section className="questions">
        <h2>Renting or buying in Nepal</h2>
        <details open><summary>What would a three-month rental cost?</summary>
          <p>At NPR 5,000 per month, three months cost NPR 15,000 in rental fees. Ask whether a refundable deposit, delivery, collection or accessories are extra before booking.</p></details>
        <details><summary>Is a specific model included in the rental?</summary>
          <p>The rate is for a 5-litre unit. Confirm the exact model, included accessories and support arrangements with METS before paying.</p></details>
        <details><summary>How can I compare a rental with a purchase?</summary>
          <p>Multiply NPR 5,000 by the number of months you expect to rent. Add any non-refundable charges, then compare that total with a written 5-litre purchase quote including delivery and servicing.</p></details>
        <details><summary>Can I get help with a concentrator I already own?</summary>
          <p>Send the brand, model and a description of the issue through our <a href={site+"/service-request"}>service request form</a> and ask for an estimate.</p></details>
      </section>
    </div>
  </div>;
}
