import {companyFromContent} from '@/lib/company';
import { Home } from '@/components/home';
import { getProducts, getContent, previewCatalog, getCategories } from '@/lib/db';
import { company, siteOrigin } from '@/lib/catalog';
export const dynamic = 'force-dynamic';
export const metadata = {
    title: { absolute: "Oxygen Concentrator in Nepal | Multi Equipment Services" },
    description: "Oxygen Concentrator in Nepal: supply, rental, servicing and repair by Multi Equipment. Support for patients, families, doctors and nursing homes. Contact us.",
    alternates: { canonical: siteOrigin },
    openGraph: { title: "Oxygen Concentrator in Nepal | Multi Equipment Services", description: "Oxygen Concentrator in Nepal: supply, rental, servicing and repair by Multi Equipment. Support for patients, families, doctors and nursing homes. Contact us.", url: siteOrigin, type: 'website' as const },
};

export default async function Page() { const products = await getProducts(); const content = await getContent(); return <>{await previewCatalog() && <div className="notice" style={{ borderRadius: 0, textAlign: 'center' }}>Private catalogue preview · Example models are unpublished. Verify supply and product information before public launch.</div>}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Store', '@id':siteOrigin+'/#business', name: company.name, image:siteOrigin+'/images/mets-logo-web.webp', email:company.email, areaServed:{'@type':'Country',name:'Nepal'}, url: siteOrigin, telephone: company.call, address: { '@type': 'PostalAddress', streetAddress: 'Chakupat-10', addressLocality: 'Lalitpur', addressCountry: 'NP' } }).replace(/</g, '\\u003c') }}/><Home company={companyFromContent(content)} products={products.filter(p => p.featured)} content={content} categoryData={await getCategories()}/></>; }
