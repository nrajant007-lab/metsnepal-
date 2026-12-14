import Script from 'next/script';

export const GA_MEASUREMENT_ID = 'G-XBKJ65RX80';

// Use one Google tag in the shared layout. This stream has Enhanced Measurement
// history page views enabled; do not also send manual router page_view events.
export const googleAnalyticsBootstrap = `
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});
gtag('set', 'ads_data_redaction', true);
gtag('set', 'allow_user_provided_data', false);
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', {
  allow_google_signals: false,
  allow_ad_personalization_signals: false,
  allow_user_provided_data: false
});
`;

export default function GoogleAnalytics() {
  return <>
    <Script id="mets-ga4-config" strategy="afterInteractive">{googleAnalyticsBootstrap}</Script>
    <Script id="mets-ga4-library" strategy="afterInteractive"
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />
  </>;
}
