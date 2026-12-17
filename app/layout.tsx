import MetaPixel from '@/components/meta-pixel';
import GoogleAnalytics from '@/components/google-analytics';
import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from '@/components/site-shell';
import { Toaster } from '@/components/ui/sonner';
import { CompanyProvider } from '@/components/company-provider';
import { companyFromContent } from '@/lib/company';
import { getContent, getCategories } from '@/lib/db';
import { categories as defaults } from '@/lib/catalog';
export const metadata: Metadata = {
    metadataBase: new URL('https://www.metsnepal.com'),
    title: { default: 'Multi Equipment | Medical Equipment Supply & Service Nepal', template: '%s | Multi Equipment Nepal' },
    description: 'Multi Equipment Trade and Services Pvt. Ltd. Medical equipment supply, sales, technical service and repair support in Chakupat, Lalitpur, Nepal.',
    openGraph: { title: 'Multi Equipment Trade and Services', description: 'Medical Equipment Supply, Sales & Service in Nepal', locale: 'en_NP', type: 'website' },
    icons: {
        icon: "/favicon.svg",
        shortcut: "/favicon.svg",
    },
};
export default async function RootLayout({ children, }: Readonly<{
    children: React.ReactNode;
}>) {
    let content: Record<string, string> = {};
    let categories: any[] = defaults;
    try {
        content = await getContent();
        categories = await getCategories();
    }
    catch {
        console.error('Company settings temporarily unavailable');
    }
    return (<html lang="en">
      <head>
        <link rel="preload" href="/fonts/manrope-latin-v23.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
        <script id="mets-ads-loader" dangerouslySetInnerHTML={{__html: `
          window.metsLoadAds = function () {
            var gtag = window.gtag;
            if (!gtag) return;
            var options = {
              allow_ad_personalization_signals: false, allow_user_provided_data: false,
              send_page_view: false, page_location: location.origin + '/', page_referrer: ''
            };
            gtag('config', 'AW-18631004716', options);
            if (!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
              var script = document.createElement('script');
              script.async = true;
              script.src = 'https://www.googletagmanager.com/gtag/js?id=AW-18631004716';
              document.head.appendChild(script);
            }
          };
        `}}/>
      </head>
      <body className="antialiased"><MetaPixel /><GoogleAnalytics /><CompanyProvider value={companyFromContent(content)}><a href="#main" className="sr-only focus:not-sr-only">Skip to content</a><Header company={companyFromContent(content)} />{content.promotion && <div className="notice" style={{ borderRadius: 0, textAlign: 'center' }}>{content.promotion}</div>}<main id="main">{children}</main><Footer categoryData={categories} company={companyFromContent(content)}/><Toaster /></CompanyProvider></body>
    </html>);
}
