/**
 * Our people: /our-team/. The people Tash listed (13 Dec 2026), in her order, from the imported profiles.
 * A generic version until the designed team grid arrives (LAUNCH-PLAN week 4). It keeps the
 * live title and meta description: this URL earns about 300 Google clicks a year (D-17).
 */
import type { PageModule } from '@/site/types';
import { url, profileKey } from '@/config/routes';
import { graph, webPageNode, breadcrumbNode } from '@/lib/schema';
import { PageHero, Breadcrumb } from '@/components/InnerPage';
import { CtaBand } from '@/components/CtaBand';
import { getCarryOver, profileList } from '@/site/imported';

const live = getCarryOver('team');
const title = live?.seoTitle || 'Our People | Nolan Family Law & Mediation';
const description = live?.description ?? '';

/**
 * Who appears, in Tash's order, with the titles she gave (review board note, 13 Dec 2026).
 * "Accredited Specialist" is left off the titles (D-05, D-72). The 15 people no longer listed
 * are retired in routes.ts and their old URLs 301 here (D-72).
 * Everyone else is off this page; their profile pages are untouched until Ben decides.
 */
const TEAM: Array<{ slug: string; role: string }> = [
  { slug: 'tash-nolan', role: 'Principal & Director' },
  { slug: 'chad-zarif', role: 'Practice Manager' },
  { slug: 'anastasia-simes', role: 'Partner' },
  { slug: 'jessica-swain', role: 'Partner' },
  { slug: 'sandra-banjamin', role: 'Partner' },
  { slug: 'christopher-kissoglou', role: 'Senior Associate' },
  { slug: 'amy-sultana', role: 'Senior Paralegal' },
  { slug: 'toby-henson', role: 'Senior Paralegal' },
  { slug: 'thomas-hughes', role: 'Paralegal' },
];

function Content() {
  const all = profileList();
  const people = TEAM.flatMap(({ slug, role }) => {
    const p = all.find((x) => x.slug === slug);
    return p ? [{ ...p, role }] : [];
  });
  return (
    <>
      <PageHero eyebrow="Our people" title="Our people" lede="Experienced family lawyers and mediators in Sydney and Melbourne, and the team who support them." />
      <Breadcrumb trail={[{ key: 'home' }, { key: 'team' }]} />
      <section data-section="true" style={{ background: '#FEFDFB' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '88px 24px 104px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 250px), 1fr))', gap: '24px' }}>
            {people.map((p) => {
              const role = p.role;
              return (
                <a key={p.slug} href={url(profileKey(p.slug))} data-card="true" data-reveal="true" style={{ display: 'flex', flexDirection: 'column', background: '#F8F6F2', border: '1px solid #E8E4DC', borderRadius: '3px', overflow: 'hidden', color: '#1A2E40' }}>
                  <div style={{ aspectRatio: '4 / 4.4', background: 'linear-gradient(180deg, #DCE9F0 0%, #E8E4DC 100%)', overflow: 'hidden' }}>
                    {p.image && <img src={p.image} alt={`${p.title}${role ? `, ${role}` : ''}`} loading="lazy" decoding="async" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }} />}
                  </div>
                  <div style={{ padding: '22px 24px 26px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: '22px', lineHeight: 1.25 }}>{p.title}</span>
                    {role && <span style={{ fontSize: '14px', color: '#4A5A66' }}>{role}</span>}
                    <span data-arrow="true" aria-hidden="true" style={{ marginTop: '10px' }}>→</span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBand office="sydney" />
    </>
  );
}

export const team: PageModule = {
  title,
  description,
  schema: (key) => graph(webPageNode(key, { title, description, type: 'CollectionPage' }), breadcrumbNode(key, ['home', key])),
  Content,
};
