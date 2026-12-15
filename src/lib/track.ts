/**
 * One way to record a site event (call_click, enquiry_submit, and so on).
 *
 * Always pushes to the dataLayer, for Google Tag Manager. When the site runs GA4 on its own
 * (the stop-gap in Ga4.tsx, used while no GTM container is set), it also sends the event to
 * GA4 directly, because gtag.js does not read plain dataLayer objects. Only the office, topic,
 * page and click details are sent: never anything a person typed into a form.
 */
declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

export function track(event: string, data: Record<string, unknown> = {}) {
  const params = { page_path: window.location.pathname, ...data };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  if (typeof window.gtag === 'function') window.gtag('event', event, params);
}
