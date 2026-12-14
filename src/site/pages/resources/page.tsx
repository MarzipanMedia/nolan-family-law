/**
 * Resources: /resources/. The article index (LAUNCH-PLAN section 4), generated from the
 * imported articles, newest first. Keeps the live title and meta description.
 *
 * Topic filters (D-74): one chip per practice area. Each chip links to a fragment on this
 * page (/resources/#parenting), and CSS hides the cards outside that topic, so the filter
 * works without JavaScript, practice pages can link straight to a filtered list, and there
 * is still one URL for search engines: every article stays a plain link in the HTML. With no
 * fragment, or in a browser without :has(), every article shows.
 */
import type { PageModule } from '@/site/types';
import { url, articleKey } from '@/config/routes';
import { graph, webPageNode, breadcrumbNode } from '@/lib/schema';
import { PageHero, Breadcrumb } from '@/components/InnerPage';
import { CtaBand } from '@/components/CtaBand';
import { getCarryOver, articleList } from '@/site/imported';
import { topics, topic, topicsFor, articlesFor } from '@/site/topics';

const live = getCarryOver('resources');
const title = live?.seoTitle || 'Family Law Resources | Nolan Family Law & Mediation';
const description = live?.description ?? '';

/** The anchor that shows every article. */
const ALL = 'all-guides';

const ON = '{ background: #1A2E40; border-color: #1A2E40; color: #FEFDFB; }';
/** One rule per topic: when its anchor is the URL fragment, hide the other cards and light its chip. */
const filterCss = [
  `[data-resources]:not(:has([data-topic-anchor]:target)) [data-topic-chip="${ALL}"], [data-resources]:has(#${ALL}:target) [data-topic-chip="${ALL}"] ${ON}`,
  `[data-resources]:not(:has([data-topic-anchor]:target)) [data-topic-status="${ALL}"], [data-resources]:has(#${ALL}:target) [data-topic-status="${ALL}"] { display: block; }`,
  ...topics.flatMap((t) => [
    `[data-resources]:has(#${t.anchor}:target) [data-topic-chip="${t.anchor}"] ${ON}`,
    `[data-resources]:has(#${t.anchor}:target) [data-topic-status="${t.anchor}"] { display: block; }`,
    `[data-resources]:has(#${t.anchor}:target) [data-topics]:not([data-topics~="${t.id}"]) { display: none !important; }`,
  ]),
  '@media (hover: hover) and (pointer: fine) { [data-topic-chip]:hover { border-color: #3A6D8C; text-decoration: none; } }',
].join('\n');

const chip = { display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 18px', border: '1px solid #CFE0EA', borderRadius: '999px', background: '#FEFDFB', color: '#1A2E40', fontSize: '15px', lineHeight: 1.3, textDecoration: 'none', whiteSpace: 'nowrap', transition: 'background 160ms ease, border-color 160ms ease, color 160ms ease' } as const;
const count = { fontSize: '13px', opacity: 0.72 } as const;
const status = { display: 'none', margin: '0', fontSize: '15px', lineHeight: 1.6, color: '#4A5A66' } as const;

function Content() {
  const articles = articleList();
  return (
    <>
      <PageHero eyebrow="Resources" title={live?.h1 || 'Family law guides and articles'} lede="Plain-English guides to separation, parenting, property and mediation, written by our family lawyers." />
      <Breadcrumb trail={[{ key: 'home' }, { key: 'resources' }]} />
      <section data-section="true" data-resources="true" style={{ background: '#FEFDFB' }}>
        <style dangerouslySetInnerHTML={{ __html: filterCss }} />
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '64px 24px 104px' }}>
          {/* The fragment targets: empty, and placed here so a filtered link lands on the filters. */}
          <div aria-hidden="true" style={{ position: 'relative' }}>
            {[ALL, ...topics.map((t) => t.anchor)].map((id) => <span key={id} id={id} data-topic-anchor="true" style={{ position: 'absolute', top: 0 }} />)}
          </div>
          <nav aria-label="Filter guides by topic" style={{ marginBottom: '20px' }}>
            <ul role="list" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', listStyle: 'none', margin: 0, padding: 0 }}>
              <li><a href={url('resources', ALL)} data-topic-chip={ALL} style={chip}>All guides <span style={count}>{articles.length}</span></a></li>
              {topics.map((t) => (
                <li key={t.id}><a href={url('resources', t.anchor)} data-topic-chip={t.anchor} style={chip}>{t.label} <span style={count}>{articlesFor(t.id).length}</span></a></li>
              ))}
            </ul>
          </nav>
          <div aria-live="polite" style={{ marginBottom: '32px', minHeight: '24px' }}>
            <p data-topic-status={ALL} style={status}>{`Showing all ${articles.length} guides, newest first.`}</p>
            {topics.map((t) => <p key={t.id} data-topic-status={t.anchor} style={status}>{`Showing ${articlesFor(t.id).length} guides on ${t.phrase}, newest first.`}</p>)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', gap: '24px' }}>
            {articles.map((a) => {
              const ids = topicsFor(a.slug);
              return (
                <a key={a.slug} href={url(articleKey(a.slug))} data-card="true" data-reveal="true" data-topics={ids.join(' ')} style={{ display: 'flex', flexDirection: 'column', gap: '12px', background: '#F8F6F2', border: '1px solid #E8E4DC', borderRadius: '3px', padding: '34px', color: '#1A2E40' }}>
                  {ids[0] && <span style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#3A6D8C' }}>{topic(ids[0]).label}</span>}
                  <span style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: '22px', lineHeight: 1.3, textWrap: 'pretty' }}>{a.title}</span>
                  {a.description && <span style={{ fontSize: '15px', lineHeight: 1.6, color: '#4A5A66' }}>{a.description}</span>}
                  <span data-arrow="true" aria-hidden="true" style={{ marginTop: 'auto', paddingTop: '8px' }}>→</span>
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

export const resources: PageModule = {
  title,
  description,
  schema: (key) => graph(webPageNode(key, { title, description, type: 'CollectionPage' }), breadcrumbNode(key, ['home', key])),
  Content,
};
