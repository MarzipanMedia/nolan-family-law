/**
 * Fees: /fees/ (linked from every footer; D-02, D-23 keeps the URL).
 *
 * Built in the generic inner-page template (D-22) until a designed version arrives. The copy
 * is new (Ben to approve) but every statement about costs is taken from the approved pages:
 * the property pages' "Clear costs from day one" section, the hubs' cost answers, the
 * mediation page's fee card, the prenup pages and the consultation band's promises. It adds
 * no new promise, payment option or billing practice.
 *
 * Rules: no prices, ranges, fixed fees or "free" offers (D-02); no "specialist" (D-05).
 */
import type { PageModule } from '@/site/types';
import { url, type RouteKey } from '@/config/routes';
import { graph, webPageNode, breadcrumbNode } from '@/lib/schema';
import { PageHero, Breadcrumb, Body, type CrumbItem } from '@/components/InnerPage';
import { CtaBand } from '@/components/CtaBand';
import { ReviewNote } from '@/components/ReviewNote';
import { PhoneLink } from '@/components/PhoneLink';

const title = 'Fees and Costs | Nolan Family Law & Mediation';
// Problem, agitation, solution.
const description = 'Worried about legal costs? Not knowing adds stress to a hard time. We explain our fees in your first conversation and put an estimate in writing.';
const trail: CrumbItem[] = [{ key: 'home' }, { key: 'fees' }];

const h2 = { fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(28px, 3.4vw, 38px)', lineHeight: 1.2, color: '#1A2E40', margin: '56px 0 20px', maxWidth: '26ch', textWrap: 'pretty' } as const;
const p = { fontSize: '18px', lineHeight: 1.7, color: '#2C3E50', maxWidth: '62ch', margin: '0 0 18px', textWrap: 'pretty' } as const;
const bold = { fontWeight: 600 } as const;
const A = ({ to, hash, children }: { to: RouteKey; hash?: string; children: string }) => <a href={url(to, hash)} style={bold}>{children}</a>;

/** What tends to affect the cost. Each line is taken from an approved page. */
const FACTORS: Array<[string, string]> = [
  ['Whether you and your former partner can agree', 'By far the biggest factor. Reaching agreement through negotiation or mediation, and recording it in consent orders, costs a fraction of a contested hearing.'],
  ['How complicated the finances are', 'A home, a mortgage and two superannuation accounts are straightforward. Companies, trusts, a self managed fund or assets overseas take longer to work through.'],
  ['Whether valuations are needed', 'Property valuers, business valuers and actuaries charge their own fees. We tell you when one is genuinely necessary and when it is not.'],
  ['Whether anyone has to go to court', 'Court is the expensive path, and we treat it as the last one.'],
  ['For mediation, the session itself', 'The cost depends on the length of the session and the complexity of your matter, and we confirm it in writing before you book.'],
];

function Content() {
  return (
    <>
      <PageHero eyebrow="Fees" title="Clear costs from day one" lede="Understanding the likely cost of your matter is part of making good decisions about it. We talk about fees openly from your very first conversation, so cost is never something you feel you cannot ask about.">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '32px' }}>
          <a href="#book" data-press="true" data-cta-position="hero" data-pick-topic="fees" style={{ background: '#B4552F', color: '#FFFFFF', fontSize: '16px', fontWeight: 600, letterSpacing: '0.02em', padding: '18px 34px', borderRadius: '2px', textDecoration: 'none' }}>Talk to us about costs</a>
        </div>
      </PageHero>
      <Breadcrumb trail={trail} />
      <Body>
        <ReviewNote>BEN: new copy, draft for your approval. Every statement about costs comes from an approved page; nothing new is promised (D-02).</ReviewNote>

        <h2 style={{ ...h2, marginTop: 0 }}>How do we talk about costs?</h2>
        <p style={p}>Cost is often one of the first worries when a relationship ends, and it is a fair one. We explain how our fees work at the first meeting. Once we understand your matter, we put an estimate in writing before any work begins, and we keep you updated as it moves.</p>
        <p style={p}>If something is going to cost more than we expected, you hear it from us before the work is done, not afterwards.</p>
        <ReviewNote>CHECK · Chad: the written estimate before work begins. The consultation band, both hubs and the property, prenup, divorce and de facto pages already promise it. Please confirm it is how every matter is handled, in Sydney and Melbourne.</ReviewNote>

        <h2 style={h2}>Why is there no price list?</h2>
        <p style={p}>We do not publish a price list, because the honest answer depends on things we cannot know before we have spoken to you. Two matters that sound alike can need very different work, and a figure on a web page would tell you very little about yours.</p>

        <h2 style={h2}>What tends to affect the cost?</h2>
        <dl style={{ margin: '0 0 18px', maxWidth: '62ch', borderTop: '1px solid #E8E4DC' }}>
          {FACTORS.map(([term, detail]) => (
            <div key={term} style={{ padding: '18px 0', borderBottom: '1px solid #E8E4DC' }}>
              <dt style={{ fontSize: '18px', fontWeight: 600, color: '#1A2E40', marginBottom: '6px' }}>{term}</dt>
              <dd style={{ margin: 0, fontSize: '17px', lineHeight: 1.65, color: '#4A5A66', textWrap: 'pretty' }}>{detail}</dd>
            </div>
          ))}
        </dl>
        <p style={p}>If you are making a prenup or binding financial agreement, your partner needs their own lawyer, who charges separately, because they must be independent of us.</p>

        <h2 style={h2}>How do I start a conversation about costs?</h2>
        <p style={p}>You do not need to have everything worked out first. Call our Sydney office on <PhoneLink office="sydney" location="body" position="body" style={bold} /> or our Melbourne office on <PhoneLink office="melbourne" location="body" position="body" style={bold} />, or send a confidential enquiry below. Tell us a little about your situation and we will explain your options, what each would involve, and how our fees work.</p>
        <p style={p}>If you would like to read more first, our <A to="sydneyHub">Sydney family law</A> and <A to="melbourneHub">Melbourne family law</A> pages explain how separation works in each state.</p>
      </Body>
      <CtaBand office="sydney" bothOffices topic="fees" heading="Talk to us about costs." lede="A first conversation is confidential and commits you to nothing. Tell us a little about your situation, and we will explain how our fees would work for you." />
    </>
  );
}

export const fees: PageModule = {
  title,
  description,
  menuCta: 'Talk to us about costs',
  schema: (key) =>
    graph(
      webPageNode(key, { title, description, dateModified: '2026-12-08' }),
      breadcrumbNode(key, ['home', key]),
    ),
  Content,
};
