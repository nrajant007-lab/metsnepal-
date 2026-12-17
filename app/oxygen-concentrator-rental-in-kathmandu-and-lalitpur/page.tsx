import type { Metadata } from 'next';
import { company, siteOrigin, wa } from '@/lib/catalog';
import styles from './rental.module.css';

const url = siteOrigin + '/oxygen-concentrator-rental-in-kathmandu-and-lalitpur';
const title = 'Oxygen Concentrator Rental in Kathmandu & Lalitpur | METS';
const description = 'Rent a 5-litre oxygen concentrator in Kathmandu or Lalitpur for NPR 5,000 per month. Contact METS in Chakupat to confirm dates, delivery costs and availability.';
const photo = '/images/optimized/hero-airsep-room-5cbf27cd19-960.webp';
const cities = ['Kathmandu', 'Lalitpur'];
const rate = 5000;
const amount = (months: number) => 'NPR ' + (rate * months).toLocaleString('en-US');
const enquiry = (city: string) => wa('Hello METS, I would like to rent a 5-litre oxygen concentrator in ' + city + ' for ' + amount(1) + ' per month. Can you confirm availability, deposit and transport costs? My locality and start date are ');
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', siteName: 'METS Nepal', images: [photo] },
  twitter: { card: 'summary_large_image', title, description, images: [photo] },
};
const schema = {
  '@context': 'https://schema.org', '@type': 'Service', url,
  name: '5-litre oxygen concentrator rental in Kathmandu and Lalitpur',
  areaServed: cities.map(name => ({ '@type': 'City', name })),
  provider: { '@type': 'Organization', '@id': siteOrigin + '/#business', name: company.name, url: siteOrigin, telephone: company.call },
  offers: { '@type': 'Offer', url, price: rate, priceCurrency: 'NPR',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: rate, priceCurrency: 'NPR', unitText: 'month', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } } },
};

export default function Rental() {
  return <div className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
    <section className={styles.hero}>
      <div>
        <small>METS Nepal · 5-litre rental</small>
        <h1>Oxygen concentrator rental in Kathmandu and Lalitpur</h1>
        <p className={styles.rate}><strong>{amount(1)}</strong> per month</p>
        <p>Rent a 5-litre oxygen concentrator from METS. Tell us your neighbourhood and start date so we can check availability and confirm the total cost.</p>
        <a className={styles.call} href={'tel:' + company.call}>Call {company.phone}</a>
        <a href="#locations">Enquire by WhatsApp ↓</a>
      </div>
      <img src={photo} alt="AirSep oxygen concentrator in a home setting" fetchPriority="high"/>
    </section>
    <section className={styles.body} id="locations">
      <h2>Where do you need the concentrator?</h2>
      <p>Choose a city to open a WhatsApp enquiry. Add your nearest landmark, preferred start date and how many months you expect to rent. METS will need to confirm your booking.</p>
      <div className={styles.cities}>{cities.map(city => <a key={city} href={enquiry(city)}>{city} rental enquiry ↗</a>)}</div>
      <p>Our office is in {company.address}. You can also <a href="/request-quote?product=5-litre%20oxygen%20concentrator%20%28rental%29">request a written rental quote</a>.</p>
      <h2>Monthly rental costs for a 5-litre unit</h2>
      <table><thead><tr><th scope="col">Rental period</th><th scope="col">Rental fee</th></tr></thead>
        <tbody>{[1,2,3].map(n=><tr key={n}><th scope="row">{n} {n===1?'month':'months'}</th><td>{amount(n)}</td></tr>)}</tbody>
      </table>
      <p>These examples cover the rental fee alone. Before booking, confirm any deposit, accessories, delivery and return charges with METS.</p>
      <h2>Before you rent</h2>
      <details open><summary>Can I arrange delivery or collect the unit?</summary><p>Ask about delivery to your exact address or collection from Chakupat before travelling. Confirm the handover time, transport cost and return arrangements.</p></details>
      <details><summary>Which model will I receive?</summary><p>The monthly price applies to a 5-litre concentrator. The image is illustrative. Ask METS to confirm the available model, included accessories and the support contact for your rental.</p></details>
      <details><summary>Can I extend my rental or buy a unit?</summary><p>Contact METS before your return date to check availability and extension terms. For longer periods, compare your rental total with a <a href="/oxygen-concentrator-price-in-nepal">purchase quote for an oxygen concentrator</a>.</p></details>
    </section>
  </div>;
}
