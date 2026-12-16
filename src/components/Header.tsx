/**
 * Site header, identical on every page. Reference: export/melbourne-family-law.html.
 *
 * Header phone (D-30): the local office leads, from the office config.
 *   ≥1321px   a 36px strip at the top of the sticky header, so it stays on screen as you scroll.
 *             Both numbers carry equal weight, local office first, no street address
 *             (Chad, 16 Dec 2026, D-76).
 *   901–1320  a phone link beside "Contact us"
 *   ≤900      a Call button beside Menu (icon only under 381px)
 * The breakpoints live in globals.css. Keep "Contact us" short: the bar overflows at 1440px
 * if the button grows or the phone moves inline.
 *
 * The links follow the page's city (D-49): Melbourne pages link to Melbourne services. The
 * city switch ("Also in Sydney") links to the same service in the other city, in the strip at
 * ≥1321px and at the top of the mobile menu below that. Pages with no city link to both hubs.
 * Every link is a plain <a href> from the routes file: no location detection of any kind.
 */
import { url, routeForPath, type City } from '@/config/routes';
import { leadOffice, otherOffice } from '@/config/offices';
import { mainNavFor, citySwitchFor } from '@/config/nav';
import { PhoneLink } from './PhoneLink';
import { PhoneIcon } from './icons';

interface Props {
  city: City;
  currentPath: string;
}

/** One label for the header button and the mobile menu button on every page (Chad, 16 Dec 2026). */
const CTA_LABEL = 'Contact us';

const navLink = { color: '#2C3E50', fontSize: '14.5px', fontWeight: 500, whiteSpace: 'nowrap' } as const;
const menuLink = { display: 'flex', alignItems: 'center', minHeight: '56px', fontSize: '17px', fontWeight: 500, color: '#2C3E50', borderBottom: '1px solid #E8E4DC' } as const;

export function Header({ city, currentPath }: Props) {
  const lead = leadOffice(city);
  const other = otherOffice(lead);
  const nav = mainNavFor(city);
  const key = routeForPath(currentPath)?.key;
  const sw = key ? citySwitchFor(key, city) : null;
  const switchLabel = sw ? `Also in ${sw.city === 'sydney' ? 'Sydney' : 'Melbourne'}` : '';
  const current = (to: Parameters<typeof url>[0]) => (url(to) === currentPath ? 'page' : undefined);
  return (
    <>
      <header data-screen-label="Navigation" data-nav="true" style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(248,246,242,0.92)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', borderBottom: '1px solid #E8E4DC' }}>
        <div data-phone-strip="true" style={{ background: '#F8F6F2', borderBottom: '1px solid #E8E4DC' }}>
          <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '28px', fontSize: '14px', color: '#4A5A66' }}>
            {[lead, other].map((o) => (
              <PhoneLink key={o.key} office={o.key} location="header" position="strip" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#1A2E40', fontWeight: 500 }}>
                {o.city} {o.phoneDisplay}
              </PhoneLink>
            ))}
            {sw ? (
              <a href={url(sw.to)} data-city-switch="true" style={{ color: '#3A6D8C', fontWeight: 600 }}>{switchLabel} <span aria-hidden="true">→</span></a>
            ) : (
              <span data-city-switch="true" style={{ display: 'inline-flex', gap: '16px' }}>
                <a href={url('sydneyHub')} style={{ color: '#3A6D8C', fontWeight: 600 }}>Sydney</a>
                <a href={url('melbourneHub')} style={{ color: '#3A6D8C', fontWeight: 600 }}>Melbourne</a>
              </span>
            )}
          </div>
        </div>
        <div data-navbar="true" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px', height: '82px', transition: 'height 240ms cubic-bezier(0.23,1,0.32,1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '28px' }}>
          <a href={url('home')} aria-label="Nolan Family Law and Mediation, home" style={{ display: 'flex', alignItems: 'center', flex: 'none', textDecoration: 'none' }}>
            <img data-logo="true" src="/images/nolan-logo.webp" alt="Nolan Family Law & Mediation" width={449} height={166} style={{ display: 'block', height: '54px', width: 'auto', transition: 'height 240ms cubic-bezier(0.23,1,0.32,1)' }} />
          </a>
          <nav data-nav-links="true" aria-label="Main" style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            {nav.map((item) => (
              <a key={item.label} href={url(item.to)} data-navlink="true" aria-current={current(item.to)} style={navLink}>{item.label}</a>
            ))}
          </nav>
          <PhoneLink office={lead.key} location="header" position="nav" data-nav-phone="true" style={{ alignItems: 'center', gap: '8px', color: '#1A2E40', fontSize: '15px', fontWeight: 600, whiteSpace: 'nowrap', textDecoration: 'none', flex: 'none' }}>
            <PhoneIcon />{lead.phoneDisplay}
          </PhoneLink>
          <a href="#book" data-nav-cta="true" data-press="true" data-cta-position="header" style={{ background: '#B4552F', color: '#FFFFFF', fontSize: '15px', fontWeight: 600, letterSpacing: '0.02em', padding: '15px 26px', borderRadius: '2px', whiteSpace: 'nowrap', textDecoration: 'none' }}>{CTA_LABEL}</a>
          <div data-nav-mobile-actions="true" style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 'none' }}>
            <PhoneLink office={lead.key} location="header" position="call-button" data-nav-call="true" data-press="true" style={{ alignItems: 'center', justifyContent: 'center', gap: '8px', minHeight: '52px', padding: '0 16px', borderRadius: '2px', background: '#B4552F', color: '#FFFFFF', fontSize: '15px', fontWeight: 600, textDecoration: 'none', flex: 'none' }}>
              <PhoneIcon /><span data-call-label="true">Call</span>
            </PhoneLink>
            <button type="button" data-nav-toggle="true" data-press="true" data-action="toggleMenu" aria-label="Open menu" aria-expanded="false" aria-controls="site-menu" style={{ alignItems: 'center', justifyContent: 'center', gap: '10px', minHeight: '52px', minWidth: '52px', padding: '0 18px', border: '1px solid #BFC8D2', borderRadius: '2px', background: 'transparent', color: '#1A2E40', fontFamily: 'var(--font-sans)', fontSize: '15px', fontWeight: 600, cursor: 'pointer' }}>
              <span aria-hidden="true" style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '20px' }}>
                <span style={{ display: 'block', height: '2px', background: '#1A2E40' }} />
                <span style={{ display: 'block', height: '2px', background: '#1A2E40' }} />
                <span style={{ display: 'block', height: '2px', background: '#1A2E40' }} />
              </span>
              Menu
            </button>
          </div>
        </div>
        <div data-menu-wrap="" id="site-menu" hidden>
          <div data-mobile-menu="true" style={{ borderTop: '1px solid #E8E4DC', background: '#F8F6F2', maxHeight: 'calc(100vh - 82px)', overflowY: 'auto' }}>
            <nav aria-label="Main menu" style={{ display: 'flex', flexDirection: 'column', padding: '8px 24px 24px' }}>
              {sw ? (
                <a href={url(sw.to)} data-city-switch="true" style={{ ...menuLink, minHeight: '48px', fontSize: '15px', fontWeight: 600, color: '#3A6D8C' }}>{switchLabel} <span aria-hidden="true" style={{ marginLeft: '8px' }}>→</span></a>
              ) : (
                <div data-city-switch="true" style={{ display: 'flex', gap: '24px', minHeight: '48px', alignItems: 'center', borderBottom: '1px solid #E8E4DC', fontSize: '15px', fontWeight: 600 }}>
                  <a href={url('sydneyHub')} style={{ color: '#3A6D8C' }}>Sydney</a>
                  <a href={url('melbourneHub')} style={{ color: '#3A6D8C' }}>Melbourne</a>
                </div>
              )}
              {nav.map((item) => (
                <a key={item.label} href={url(item.to)} aria-current={current(item.to)} style={menuLink}>{item.label}</a>
              ))}
              <a href="#book" data-action="closeMenu" data-press="true" data-cta-position="menu" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '56px', marginTop: '18px', background: '#B4552F', color: '#FFFFFF', fontSize: '16px', fontWeight: 600, borderRadius: '2px', textDecoration: 'none' }}>{CTA_LABEL}</a>
              <PhoneLink office={lead.key} location="header" position="menu" style={{ display: 'flex', alignItems: 'center', minHeight: '52px', fontSize: '16px', fontWeight: 600, color: '#1A2E40' }}>
                Call {lead.city} {lead.phoneDisplay}
              </PhoneLink>
              <PhoneLink office={other.key} location="header" position="menu" style={{ display: 'flex', alignItems: 'center', minHeight: '48px', fontSize: '15px', color: '#4A5A66' }}>
                {other.city} {other.phoneDisplay}
              </PhoneLink>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
