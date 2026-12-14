export const GA_MEASUREMENT_ID = 'G-XBKJ65RX80';
export const ANALYTICS_CONSENT_KEY = 'mets.analytics-consent.v1';
export type AnalyticsChoice = 'granted' | 'denied';
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  metsAnalyticsInitialized?: boolean;
  metsAnalyticsConfigured?: boolean;
};

export function readAnalyticsChoice(): AnalyticsChoice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(ANALYTICS_CONSENT_KEY) || 'null');
    if (saved?.version === 1 && ['granted', 'denied'].includes(saved.choice) &&
        typeof saved.at === 'number' && Date.now() >= saved.at && Date.now() - saved.at < 180 * 86400000) return saved.choice;
  } catch { /* Storage may be unavailable; require a fresh choice. */ }
  return null;
}

export function initializeAnalytics(choice: AnalyticsChoice | null) {
  const analytics = window as AnalyticsWindow;
  if (analytics.metsAnalyticsInitialized) return;
  analytics.metsAnalyticsInitialized = true;
  analytics.dataLayer ||= [];
  analytics.gtag ||= function () { analytics.dataLayer!.push(arguments); };
  (analytics as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`] = choice !== 'granted';
  analytics.gtag('consent', 'default', {
    analytics_storage: choice === 'granted' ? 'granted' : 'denied',
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  });
  analytics.gtag('set', 'ads_data_redaction', true);
  analytics.gtag('set', 'allow_user_provided_data', false);
  analytics.gtag('js', new Date());
  if (choice === 'granted') configureAnalytics();
}

function configureAnalytics() {
  const analytics = window as AnalyticsWindow;
  if (analytics.metsAnalyticsConfigured) return;
  analytics.metsAnalyticsConfigured = true;
  analytics.gtag!('config', GA_MEASUREMENT_ID, {
    allow_google_signals: false, allow_ad_personalization_signals: false,
    allow_user_provided_data: false,
    ...(new URLSearchParams(window.location.search).has('gtm_debug') ||
      new URLSearchParams(window.location.search).get('analytics_debug') === '1' ? { debug_mode: true } : {}),
  });
}

function clearAnalyticsCookies() {
  const parts = location.hostname.split('.');
  const domains = ['', ...parts.map((_, i) => parts.slice(i).join('.'))];
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0];
    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${domain ? `; Domain=${domain}` : ''}`;
  }
}

export function updateAnalyticsConsent(choice: AnalyticsChoice, persist = true) {
  initializeAnalytics(null);
  const analytics = window as AnalyticsWindow;
  (analytics as unknown as Record<string, unknown>)[`ga-disable-${GA_MEASUREMENT_ID}`] = choice !== 'granted';
  analytics.gtag!('consent', 'update', {
    analytics_storage: choice, ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  });
  if (choice === 'granted') configureAnalytics();
  if (choice === 'denied') clearAnalyticsCookies();
  try { if (persist) localStorage.setItem(ANALYTICS_CONSENT_KEY, JSON.stringify({ version: 1, choice, at: Date.now() })); }
  catch { /* The current choice still applies for this page session. */ }
}
