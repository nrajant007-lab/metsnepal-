'use client';

import { useEffect, useRef, useState } from 'react';
import AdsChoice from './ads-choice';
import Script from 'next/script';
import Link from 'next/link';
import { ANALYTICS_CONSENT_KEY, GA_MEASUREMENT_ID, initializeAnalytics, readAnalyticsChoice, updateAnalyticsConsent, type AnalyticsChoice } from '@/lib/analytics-consent';
import styles from './google-analytics.module.css';

export default function GoogleAnalytics() {
  const [choice, setChoice] = useState<AnalyticsChoice | null>(null);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState('');
  const preferences = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const saved = readAnalyticsChoice();
    initializeAnalytics(saved);
    setChoice(saved); setOpen(saved === null); setReady(true);
    const sync = (event: StorageEvent) => {
      if (event.key !== ANALYTICS_CONSENT_KEY && event.key !== null) return;
      const next = readAnalyticsChoice();
      updateAnalyticsConsent(next || 'denied', false);
      setChoice(next); setOpen(next === null);
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  function choose(next: AnalyticsChoice) {
    updateAnalyticsConsent(next); setChoice(next); setOpen(false);
    setMessage(next === 'granted' ? 'Analytics cookies allowed.' : 'Analytics cookies disabled.');
    requestAnimationFrame(() => preferences.current?.focus());
  }

  return <>
    {/* Enhanced Measurement handles history changes; do not add manual page_view events. */}
    {ready && choice === 'granted' && !document.querySelector('script[src*="googletagmanager.com/gtag/js"]') && <Script id="mets-ga4-library" strategy="afterInteractive"
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} />}
    <div className={styles.controls} data-analytics-consent={GA_MEASUREMENT_ID}>
      {open && <section className={styles.panel} aria-labelledby="analytics-consent-title">
        <p id="analytics-consent-title" className={styles.title}>Analytics cookies</p>
        <p>May we use Google Analytics cookies to understand visits and improve this website? You can reject or change your choice anytime.</p>
        <p className={styles.note}>This choice controls Google Analytics only. Other tracking, including Meta Pixel, is unchanged. <Link href="/privacy-policy" className="text-link">Privacy details</Link></p>
        <div className={styles.actions}>
          <button type="button" className="btn outline" onClick={() => choose('granted')}>Allow analytics</button>
          <button type="button" className="btn outline" onClick={() => choose('denied')}>Reject analytics</button>
        </div>
        {choice && <button type="button" className={styles.close} onClick={() => { setOpen(false); requestAnimationFrame(() => preferences.current?.focus()); }}>Keep current choice</button>}
      </section>}
      <button ref={preferences} type="button" className={styles.preferences} aria-expanded={open}
        onClick={() => setOpen(value => !value)}>Analytics preferences</button>{ready && <AdsChoice hidden={open}/>}
    </div>
    <span className="sr-only" role="status">{message}</span>
  </>;
}
