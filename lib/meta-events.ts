export function trackMetaEvent(name: 'AddToCart' | 'QuoteFormSubmit' | 'WhatsAppClick') {
    try {
        const pixel = (window as typeof window & { fbq?: (...args: unknown[]) => void }).fbq;
        pixel?.(name === 'AddToCart' ? 'track' : 'trackCustom', name);
    } catch { /* Tracking must never interrupt a customer action. */ }
}
