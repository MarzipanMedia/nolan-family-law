/**
 * Google Analytics 4 on its own, as a stop-gap until a Tag Manager container is set (Q-12).
 *
 * Loads only on the live site (SITE_ENV=production), only when NEXT_PUBLIC_GA4_ID is set, and
 * never alongside GTM: the GTM container already carries the same GA4 tag, so running both
 * would double-count. Once NEXT_PUBLIC_GTM_ID is set this renders nothing. Ben, 16 Dec 2026.
 */
import Script from 'next/script';

const ga4 = process.env.NEXT_PUBLIC_GA4_ID;
const gtm = process.env.NEXT_PUBLIC_GTM_ID;
const live = process.env.SITE_ENV === 'production';

export function Ga4() {
  if (!ga4 || gtm || !live) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${ga4}');`}
      </Script>
    </>
  );
}
