/**
 * Related guides on a practice page (D-74), from the article topics in src/site/topics.ts.
 *
 * <RelatedGuides> is a whole "Related reading" section, for pages that had none: up to three
 * hand-picked articles (or the newest in the topic), then a link to the Resources page
 * filtered to that topic. <AllGuidesLink> is that link alone, placed under a page's own
 * curated "Related reading" cards, so the approved cards and their copy stay as they are.
 */
import { url, articleKey, isLive } from '@/config/routes';
import { articleList, type ArticleSummary } from '@/site/imported';
import { topic, articlesFor, type TopicId } from '@/site/topics';

/** With a topic, links to the Resources page filtered to it; without one, to every guide. */
export function AllGuidesLink({ topic: id }: { topic?: TopicId }) {
  const t = id ? topic(id) : null;
  const n = t ? articlesFor(t.id).length : articleList().length;
  return (
    <p data-reveal="true" style={{ margin: '32px 0 0', fontSize: '16px', lineHeight: 1.6 }}>
      <a href={t ? url('resources', t.anchor) : url('resources')} data-all-guides={t?.anchor ?? 'all'} style={{ color: '#3A6D8C', fontWeight: 600 }}>
        {t ? `See all ${n} guides on ${t.phrase}` : `See all ${n} family law guides`}<span aria-hidden="true">{' →'}</span>
      </a>
    </p>
  );
}

export function RelatedGuides({ topic: id, heading, picks, background = '#FEFDFB' }: { topic: TopicId; heading: string; picks?: string[]; background?: string }) {
  const inTopic = articlesFor(id);
  const all = articleList();
  const chosen = (picks?.length ? picks.map((s) => all.find((a) => a.slug === s)).filter((a): a is ArticleSummary => !!a) : inTopic)
    .filter((a) => isLive(articleKey(a.slug)))
    .slice(0, 3);
  if (!chosen.length) return null;
  return (
    <section data-screen-label="Related reading" data-section="true" style={{ background, borderTop: '1px solid #E8E4DC' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '96px 24px' }}>
        <div data-reveal="true" style={{ marginBottom: '32px', maxWidth: '760px' }}>
          <div style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#3A6D8C', marginBottom: '18px' }}>Related reading</div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(28px, 3.4vw, 38px)', lineHeight: 1.2, color: '#1A2E40', margin: 0, maxWidth: '24ch', textWrap: 'pretty' }}>{heading}</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '24px' }}>
          {chosen.map((a) => (
            <a key={a.slug} href={url(articleKey(a.slug))} data-card="true" data-reveal="true" style={{ display: 'flex', flexDirection: 'column', gap: '10px', background: '#FEFDFB', border: '1px solid #E8E4DC', borderRadius: '3px', padding: '30px', color: '#1A2E40', textDecoration: 'none' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '21px', lineHeight: 1.3, textWrap: 'pretty' }}>{a.title}</span>
              <span data-arrow="true" aria-hidden="true" style={{ marginTop: 'auto', paddingTop: '8px', fontSize: '18px', color: '#3A6D8C' }}>→</span>
            </a>
          ))}
        </div>
        {inTopic.length > chosen.length && <AllGuidesLink topic={id} />}
      </div>
    </section>
  );
}
