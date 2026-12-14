/**
 * Our people: /our-team/. Photo-led (Ben, 14 Dec 2026): Tash first as a feature, then everyone
 * else in Tash's order (her email, 14 Dec 2026). It keeps the live title
 * and meta description: this URL earns about 300 Google clicks a year (D-17).
 *
 * Who appears and their titles are Tash's (review board note, 13 Dec 2026).
 * Sandra's and Christopher's titles include "Accredited Specialist", their Law Society accreditation,
 * which Tash confirmed on 14 Dec (D-73). D-05 still bars "specialist" anywhere else. The 15 people no longer listed
 * are retired in routes.ts and their old URLs 301 here (D-72).
 *
 * To change the order or the groups, edit LEAD and GROUPS below: nothing else needs to change.
 * New photography is shot on 17 Dec 2026. Until then, anyone whose imported photo is the
 * WordPress "image coming soon" graphic gets a tidy initials tile instead (see photoOf).
 */
import type { PageModule } from '@/site/types';
import { url, abs, profileKey } from '@/config/routes';
import { graph, webPageNode, breadcrumbNode } from '@/lib/schema';
import { PageHero, Breadcrumb } from '@/components/InnerPage';
import { CtaBand } from '@/components/CtaBand';
import { getCarryOver, profileList } from '@/site/imported';

const live = getCarryOver('team');
const title = live?.seoTitle || 'Our People | Nolan Family Law & Mediation';
const description = live?.description ?? '';

interface Member { slug: string; role: string }
interface Group { heading: string; people: Member[] }

/** Tash leads the page as a feature. */
const LEAD: Member = { slug: 'tash-nolan', role: 'Principal & Director' };

/**
 * Everyone else, in Tash's order (her email of 14 Dec 2026: Chad second, then the partners,
 * lawyers and paralegals). One grid, so the order reads straight through.
 */
const GROUPS: Group[] = [
  {
    heading: 'Our team',
    people: [
      { slug: 'chad-zarif', role: 'Practice Manager' },
      { slug: 'anastasia-simes', role: 'Partner' },
      { slug: 'jessica-swain', role: 'Partner' },
      { slug: 'sandra-banjamin', role: 'Partner, Accredited Specialist' },
      { slug: 'christopher-kissoglou', role: 'Senior Associate, Accredited Specialist' },
      { slug: 'amy-sultana', role: 'Senior Paralegal' },
      { slug: 'toby-henson', role: 'Senior Paralegal' },
      { slug: 'thomas-hughes', role: 'Paralegal' },
    ],
  },
];

const ALL: Member[] = [LEAD, ...GROUPS.flatMap((g) => g.people)];

type Person = Member & { title: string; image?: string };

function resolve(members: Member[]): Person[] {
  const all = profileList();
  return members.flatMap((m) => {
    const p = all.find((x) => x.slug === m.slug);
    return p ? [{ ...m, title: p.title, image: p.image }] : [];
  });
}

/** The WordPress "image coming soon" graphic is not a photo: show initials instead. */
const photoOf = (p: Person) => (p.image && !/coming-soon/i.test(p.image) ? p.image : undefined);
const initials = (name: string) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
const slugOf = (s: string) => s.toLowerCase().replace(/\W+/g, '-');

function Photo({ person, eager = false }: { person: Person; eager?: boolean }) {
  const src = photoOf(person);
  return (
    <div data-photo="true" style={{ aspectRatio: '4 / 5', background: 'linear-gradient(180deg, #DCE9F0 0%, #E8E4DC 100%)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {src ? (
        <img src={src} alt={`${person.title}, ${person.role}`} width={450} height={450} loading={eager ? 'eager' : 'lazy'} decoding="async" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%' }} />
      ) : (
        <span aria-hidden="true" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(40px, 6vw, 64px)', color: '#3A6D8C', letterSpacing: '0.04em' }}>{initials(person.title)}</span>
      )}
    </div>
  );
}

function Card({ person }: { person: Person }) {
  return (
    <a href={url(profileKey(person.slug))} data-card="true" data-reveal="true" style={{ display: 'flex', flexDirection: 'column', background: '#F8F6F2', border: '1px solid #E8E4DC', borderRadius: '3px', overflow: 'hidden', color: '#1A2E40' }}>
      <Photo person={person} />
      <div style={{ padding: '20px 22px 22px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
        <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: '22px', lineHeight: 1.25, textWrap: 'balance' }}>{person.title}</span>
        <span style={{ fontSize: '14px', lineHeight: 1.45, color: '#4A5A66', textWrap: 'balance' }}>{person.role}</span>
        <span style={{ marginTop: 'auto', paddingTop: '14px', fontSize: '14px', fontWeight: 600, color: '#1A2E40' }}>View profile <span data-arrow="true" aria-hidden="true">→</span></span>
      </div>
    </a>
  );
}

function Lead({ person }: { person: Person }) {
  return (
    <a href={url(profileKey(person.slug))} data-card="true" data-reveal="true" data-team-lead="true" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', background: '#F8F6F2', border: '1px solid #E8E4DC', borderRadius: '3px', overflow: 'hidden', color: '#1A2E40' }}>
      <Photo person={person} eager />
      <div style={{ padding: 'clamp(28px, 5vw, 72px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '12px' }}>
        <span style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#3A6D8C' }}>{person.role}</span>
        <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(32px, 4.2vw, 56px)', lineHeight: 1.05, letterSpacing: '-0.015em' }}>{person.title}</span>
        <span style={{ fontSize: '17px', lineHeight: 1.65, color: '#3F5060', maxWidth: '42ch' }}>Family lawyer and Nationally Accredited Mediator, individually recognised in Doyle&apos;s Guide since 2023.</span>
        <span style={{ marginTop: '10px', fontSize: '15px', fontWeight: 600 }}>Read Tash&apos;s profile <span data-arrow="true" aria-hidden="true">→</span></span>
      </div>
    </a>
  );
}

function Content() {
  const [lead] = resolve([LEAD]);
  return (
    <>
      <PageHero eyebrow="Our people" title="Our people" lede="Experienced family lawyers and mediators in Sydney and Melbourne, and the team who support them." />
      <Breadcrumb trail={[{ key: 'home' }, { key: 'team' }]} />
      <section data-section="true" style={{ background: '#FEFDFB' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '80px 24px 104px', display: 'flex', flexDirection: 'column', gap: '72px' }}>
          {lead && <Lead person={lead} />}
          {GROUPS.map((g) => {
            const people = resolve(g.people);
            if (!people.length) return null;
            const id = `team-${slugOf(g.heading)}`;
            return (
              <section key={g.heading} aria-labelledby={id}>
                <h2 id={id} style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(26px, 3vw, 34px)', lineHeight: 1.2, color: '#1A2E40', margin: '0 0 28px' }}>{g.heading}</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 250px), 1fr))', gap: '24px' }}>
                  {people.map((p) => <Card key={p.slug} person={p} />)}
                </div>
              </section>
            );
          })}
        </div>
      </section>
      <CtaBand office="sydney" />
    </>
  );
}

export const team: PageModule = {
  title,
  description,
  schema: (key) => graph(
    webPageNode(key, { title, description, type: 'CollectionPage' }),
    breadcrumbNode(key, ['home', key]),
    {
      '@type': 'ItemList',
      '@id': abs(key, 'people'),
      name: 'Our people',
      itemListElement: resolve(ALL).map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: `${p.title}, ${p.role}`, url: abs(profileKey(p.slug)) })),
    },
  ),
  Content,
};
