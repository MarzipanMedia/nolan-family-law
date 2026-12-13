/**
 * Fees: /fees/ (linked from every footer; D-02, D-23 keeps the URL).
 *
 * Built in the generic inner-page template (D-22) until a designed version arrives. The copy
 * is Tash's (email "Website feedback - Fees page", 13 Dec 2026), with "specialist advice"
 * changed to "expert advice" (D-05).
 *
 * Rules: no prices, ranges, fixed fees or "free" offers (D-02); no "specialist" (D-05).
 */
import type { PageModule } from '@/site/types';
import { url, type RouteKey } from '@/config/routes';
import { graph, webPageNode, breadcrumbNode } from '@/lib/schema';
import { PageHero, Breadcrumb, Body, type CrumbItem } from '@/components/InnerPage';
import { CtaBand } from '@/components/CtaBand';
import { PhoneLink } from '@/components/PhoneLink';

const title = 'Fees and Costs | Nolan Family Law & Mediation';
// Problem, agitation, solution.
const description = 'Worried about legal costs? Not knowing adds stress to a hard time. We explain our fees in your first conversation and put an estimate in writing.';
const trail: CrumbItem[] = [{ key: 'home' }, { key: 'fees' }];

const h2 = { fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(28px, 3.4vw, 38px)', lineHeight: 1.2, color: '#1A2E40', margin: '56px 0 20px', maxWidth: '26ch', textWrap: 'pretty' } as const;
const p = { fontSize: '18px', lineHeight: 1.7, color: '#2C3E50', maxWidth: '62ch', margin: '0 0 18px', textWrap: 'pretty' } as const;
const bold = { fontWeight: 600 } as const;
const A = ({ to, hash, children }: { to: RouteKey; hash?: string; children: string }) => <a href={url(to, hash)} style={bold}>{children}</a>;

/** What factors influence legal costs. Tash's copy, 13 Dec 2026. */
const FACTORS: Array<[string, string]> = [
  ['The ability to reach agreement', 'Resolving matters through negotiation, mediation or collaborative family law can reduce the time and costs associated with contested Court proceedings. We advise you on the most appropriate approach for your circumstances.'],
  ['The complexity of your financial arrangements', 'Matters involving businesses, companies, family trusts, self-managed superannuation funds, significant investment portfolios or overseas assets may require more extensive legal work and expert advice.'],
  ['The complexity of parenting matters', "Parenting matters involving disputed care arrangements, relocation, family violence or other concerns about children's safety and wellbeing may require additional legal work, expert assessments or Court intervention."],
  ['Expert advice and valuations', 'Some matters require assistance from independent professionals, including property valuers, forensic accountants, business valuers, psychologists or other experts. We explain when these services are necessary and the associated costs.'],
  ['Court proceedings', 'Where Court proceedings are necessary, legal costs will depend on the issues in dispute, the complexity of the matter and the stages of proceedings required. Our focus remains on progressing your matter efficiently and exploring opportunities for resolution wherever appropriate.'],
  ['Mediation', 'Where mediation is appropriate, we explain the anticipated costs of preparing for and representing you throughout the process, together with any separate fees payable to the mediator.'],
  ['Binding Financial Agreements', 'The cost of preparing or reviewing a Binding Financial Agreement will depend on the complexity of your financial arrangements, the scope of the agreement and the extent of negotiations required. As each party requires independent legal advice, your partner will incur separate legal fees.'],
];

function Content() {
  return (
    <>
      <PageHero eyebrow="Fees" title="Clear costs from day one" lede="We understand that legal costs are an important consideration when navigating separation. Knowing what to expect financially can help you make informed decisions with greater confidence.">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '32px' }}>
          <a href="#book" data-press="true" data-cta-position="hero" data-pick-topic="fees" style={{ background: '#B4552F', color: '#FFFFFF', fontSize: '16px', fontWeight: 600, letterSpacing: '0.02em', padding: '18px 34px', borderRadius: '2px', textDecoration: 'none' }}>Talk to us about costs</a>
        </div>
      </PageHero>
      <Breadcrumb trail={trail} />
      <Body>
        <p style={p}>From your initial consultation, we explain how our fees are calculated and, once we understand the scope of your matter, provide a written estimate of anticipated legal costs.</p>
        <p style={p}>As your matter progresses, we keep you informed of any material changes to your costs estimate and discuss the financial implications of the options available to you.</p>
        <p style={p}>Our approach is to ensure that legal costs remain proportionate to the issues involved, while maintaining the quality of our advice and protecting your interests.</p>

        <h2 style={h2}>Understanding your legal costs</h2>
        <p style={p}>Every family law matter is different. The cost of legal representation will depend on your individual circumstances, the complexity of your matter and the scope of legal work required.</p>
        <p style={p}>At Nolan Family Law &amp; Mediation, we believe that understanding your anticipated legal costs is an important part of making informed decisions. We explain our fee structure from the outset, provide a Costs Agreement outlining anticipated legal costs and keep you informed of any material changes as your matter progresses.</p>

        <h2 style={h2}>What factors influence legal costs?</h2>
        <dl style={{ margin: '0 0 18px', maxWidth: '62ch', borderTop: '1px solid #E8E4DC' }}>
          {FACTORS.map(([term, detail]) => (
            <div key={term} style={{ padding: '18px 0', borderBottom: '1px solid #E8E4DC' }}>
              <dt style={{ fontSize: '18px', fontWeight: 600, color: '#1A2E40', marginBottom: '6px' }}>{term}</dt>
              <dd style={{ margin: 0, fontSize: '17px', lineHeight: 1.65, color: '#4A5A66', textWrap: 'pretty' }}>{detail}</dd>
            </div>
          ))}
        </dl>

        <h2 style={h2}>Let&apos;s discuss your circumstances</h2>
        <p style={p}>You do not need to have all the answers before speaking with us. An initial consultation provides an opportunity to discuss your circumstances, understand your legal options and gain clarity about the work involved and anticipated costs.</p>
        <p style={p}>Our Sydney and Melbourne teams are committed to providing personalised advice, clear communication and a considered approach to managing legal costs throughout your matter.</p>
        <p style={p}>Contact our Sydney office on <PhoneLink office="sydney" location="body" position="body" style={bold} /> or our Melbourne office on <PhoneLink office="melbourne" location="body" position="body" style={bold} />, or <a href="#book" data-pick-topic="fees" style={bold}>submit a confidential enquiry below</a>.</p>
        <p style={p}>For further information about our services, explore our <A to="sydneyHub">Sydney family law</A> and <A to="melbourneHub">Melbourne family law</A> pages.</p>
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
      webPageNode(key, { title, description, dateModified: '2026-12-13' }),
      breadcrumbNode(key, ['home', key]),
    ),
  Content,
};
