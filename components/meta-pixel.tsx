'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { trackMetaEvent, flushMetaEvents } from '@/lib/meta-events';

export default function MetaPixel() {
    const pathname = usePathname();
    const previousPath = useRef<string | null>(null);

    useEffect(() => {
        if (!pathname || previousPath.current === pathname) return;
        const pixelWindow = window as typeof window & { fbq?: (...args: unknown[]) => void };
        if (!pixelWindow.fbq) {
            // Meta's standard loader initializes a queue until its script loads.
            const loader = document.createElement('script');
            loader.text = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1698575381877675');fbq('init','2378078359710802');`;
            document.head.appendChild(loader);
        }
        pixelWindow.fbq?.('track', 'PageView');
        flushMetaEvents();
        previousPath.current = pathname;
    }, [pathname]);

    useEffect(() => {
        const click = (event: MouseEvent) => {
            const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
            if (!anchor) return;
            try {
                const url = new URL(anchor.getAttribute('href') || '', window.location.href);
                if (['wa.me', 'api.whatsapp.com', 'web.whatsapp.com'].includes(url.hostname) || url.protocol === 'whatsapp:') trackMetaEvent('WhatsAppClick');
            } catch { /* Ignore invalid links. */ }
        };
        document.addEventListener('click', click, true);
        return () => document.removeEventListener('click', click, true);
    }, []);

    return <noscript><img height="1" width="1" style={{ display: 'none' }} alt="" src="https://www.facebook.com/tr?id=1698575381877675&ev=PageView&noscript=1" /><img height="1" width="1" style={{ display: 'none' }} alt="" src="https://www.facebook.com/tr?id=2378078359710802&ev=PageView&noscript=1" /></noscript>;
}
