type EventName = 'AddToCart' | 'QuoteFormSubmit' | 'WhatsAppClick';
const waiting: EventName[] = [];
export function flushMetaEvents() {
    try {
        const pixel = (window as typeof window & { fbq?: (...args: unknown[]) => void }).fbq;
        if (!pixel) return;
        while (waiting.length) {
            const name = waiting[0];
            pixel(name === 'AddToCart' ? 'track' : 'trackCustom', name);
            waiting.shift();
        }
    } catch { /* Tracking must never interrupt a customer action. */ }
}
export function trackMetaEvent(name: EventName) {
    waiting.push(name);
    flushMetaEvents();
}
