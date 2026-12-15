/**
 * Page sections for "melbourne-child-custody", built by hand from the design hand-off
 * (docs/Melbourne child custody page build.zip: "Child Custody Melbourne.dc.html", README.md,
 * REVIEW_NOTES.md) in the layout of the Melbourne prenups page, with the shared MidPrompt and
 * CtaBand and the hub's photo files. The copy is the approved copy, word for word: change
 * wording only with Ben's sign-off. URLs come from the routes file and office details from
 * the office config, never from this file.
 *
 * The yellow review notes from the hand-off are kept as <ReviewNote>: shown on staging for
 * Tash and Ben, never rendered when SITE_ENV=production.
 */
import type { ReactNode } from 'react';
import { url } from '@/config/routes';
import { offices } from '@/config/offices';
import { PhoneLink } from '@/components/PhoneLink';
import { ReviewNote } from '@/components/ReviewNote';
import { MidPrompt } from '@/components/MidPrompt';
import { CtaBand } from '@/components/CtaBand';
import { images } from '@/site/images';
import { faq } from './faq';
import { AllGuidesLink } from '@/components/RelatedGuides';

const mel = offices.melbourne;

// ── Shared styles (as on the Melbourne prenups page) ─────────────────────────────────────
const eyebrow = { fontSize: '13px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#3A6D8C' } as const;
const h2Style = { fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(30px, 4vw, 44px)', lineHeight: 1.18, color: '#1A2E40', margin: '0 0 24px', maxWidth: '26ch', textWrap: 'pretty' } as const;
const h3Style = { fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: '24px', lineHeight: 1.25, color: '#1A2E40', margin: '0 0 10px' } as const;
const pStyle = { fontSize: '18px', lineHeight: 1.7, color: '#2C3E50', maxWidth: '62ch', margin: '0 0 18px', textWrap: 'pretty' } as const;
const cardStyle = { display: 'flex', flexDirection: 'column', gap: '12px', background: '#FEFDFB', border: '1px solid #E8E4DC', borderRadius: '3px', padding: '34px', color: '#1A2E40', textDecoration: 'none' } as const;
const arrow = { marginTop: 'auto', paddingTop: '8px', fontSize: '16px', fontWeight: 600, color: '#3A6D8C' } as const;
const bold = { fontWeight: 600 } as const;
const HOME_A = '#1A2E40';
const HOME_B = '#A9C9DB';

const P = ({ children }: { children: ReactNode }) => <p data-reveal="true" style={pStyle}>{children}</p>;
const H3 = ({ children }: { children: ReactNode }) => <h3 data-reveal="true" style={{ ...h3Style, margin: '36px 0 14px' }}>{children}</h3>;

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul data-reveal="true" style={{ fontSize: '18px', lineHeight: 1.7, color: '#2C3E50', maxWidth: '62ch', margin: '0 0 18px', paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {items.map((t, i) => <li key={i} style={{ textWrap: 'pretty' }}>{t}</li>)}
    </ul>
  );
}

/** A support service's own homepage, opened in a new tab as the site's other external links are. */
const ext = (href: string, label: string) => <a href={href} target="_blank" rel="noopener" style={bold}>{label}</a>;

function InShort({ children }: { children: string }) {
  return (
    <div data-reveal="true" style={{ marginTop: '32px', padding: '24px 26px', background: '#F8F6F2', border: '1px solid #E8E4DC', borderRadius: '3px', maxWidth: '64ch' }}>
      <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#1A2E40', marginBottom: '10px' }}>In short</div>
      <p style={{ fontSize: '17px', lineHeight: 1.65, color: '#2C3E50', margin: 0, textWrap: 'pretty' }}>{children}</p>
    </div>
  );
}

function GuideSection({ id, label, title, first, children }: { id: string; label: string; title: string; first?: boolean; children: ReactNode }) {
  return (
    <section id={id} data-screen-label={label} data-toc-section="true" style={first ? { padding: '72px 0' } : { padding: '72px 0', borderTop: '1px solid #E8E4DC' }}>
      <h2 data-reveal="true" style={h2Style}>{title}</h2>
      {children}
    </section>
  );
}

// ── Structured content (the prototype's logic class) ─────────────────────────────────────
const ROUTES: Array<{ title: string; body: string; href: string }> = [
  { title: "We've reached an agreement and want to formalise it", body: 'Understand how parenting plans and consent orders can provide greater certainty for your family.', href: '#agreeing' },
  { title: "We're having difficulty agreeing on parenting arrangements", body: 'Explore your options for negotiation, family dispute resolution and legal representation.', href: '#fdr' },
  { title: "I'm concerned about my safety or my children's safety", body: 'Understand your legal options and the protections available to you and your children. In an emergency, call 000.', href: '#safety' },
  { title: 'One of us is considering relocating', body: 'Understand your rights and obligations when considering a move within Victoria, interstate or overseas.', href: '#moving' },
  { title: 'Our circumstances have changed since parenting orders were made', body: 'Understand when existing parenting orders may be reviewed or varied.', href: '#changing' },
  { title: "We've recently separated and I'm unsure where to start", body: "Receive practical guidance on establishing parenting arrangements that support your children's wellbeing and stability.", href: '#words' },
];

const TOC: Array<[string, string]> = [
  ['The words', 'words'], ['How decisions are made', 'decisions'], ['Agreeing without court', 'agreeing'], ['Family dispute resolution', 'fdr'],
  ['Family violence', 'safety'], ['Court in Melbourne', 'court'], ['Moving with children', 'moving'], ["Children's voices", 'voices'],
  ['Changing orders', 'changing'], ['Grandparents and others', 'others'], ['Child support', 'support'], ['How we help', 'how'], ['Questions', 'faq'],
];

const SCHEDULES: Array<{ name: string; nights: string; aria: string; body: string }> = [
  { name: 'Week about', nights: 'AAAAAAABBBBBBB', aria: 'Seven nights in Home A, then seven nights in Home B',
    body: 'Seven nights in each home, changing over on the same day each week. Often chosen by parents who live within easy reach of the same school and can talk through the small things.' },
  { name: 'A main home, with time every weekend or every second weekend', nights: 'AAAAABBBABAAAA', aria: 'Mostly Home A, with an alternate weekend and a midweek overnight in Home B',
    body: 'For example, alternate weekends from Friday to Monday morning, with a midweek dinner or overnight. Common where one parent has done most of the everyday care, or where distance, shift work or a very young child makes frequent changeovers harder.' },
  { name: 'Shorter blocks', nights: 'AABBAAABBAABBB', aria: 'A 2-2-3 rotation between Home A and Home B',
    body: 'For example 2-2-3, where neither parent goes more than a few nights without the children. Sometimes used with younger children, and often changed as they grow.' },
];

const STEPS: Array<{ title: string; body: string }> = [
  { title: 'Filing.', body: 'An Initiating Application is filed with a section 60I certificate or a reason one is not needed, together with a notice about any allegations of child abuse, family violence or risk.' },
  { title: 'Risk screening.', body: 'Through a program called Lighthouse, which runs at both the Melbourne and Dandenong registries, each party is invited to complete a confidential online questionnaire about safety. The answers are used to decide how the case is managed. They cannot be used as evidence or seen by the other party.' },
  { title: 'The right pathway.', body: 'Cases with the highest level of risk can be placed on the Evatt List, a dedicated list for families at high risk of family violence and other safety concerns. Other cases move through the court’s usual steps.' },
  { title: 'Early information about the children.', body: 'The court may ask a Court Child Expert to meet the family and prepare a short report, so that it understands the children’s experience early.' },
  { title: 'Working towards resolution.', body: 'Many cases settle along the way, often with help from court-ordered dispute resolution. Those that do not are prepared for a final hearing.' },
];

const COSTS_LINK = 'Talk to us about costs';

export function Content() {
  return (
    <>

    {/* ── Hero ── */}
    <section data-screen-label="Hero" style={{ background: '#F8F6F2' }}>
      <div data-hero-grid="true" style={{ maxWidth: '1240px', margin: '0 auto', padding: '88px 24px 72px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: '64px', alignItems: 'start' }}>
        <div style={{ minWidth: 0 }}>
          <div data-reveal="true" style={{ ...eyebrow, marginBottom: '26px' }}>Melbourne · Children and parenting</div>
          <h1 data-reveal="true" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(40px, 5.4vw, 72px)', lineHeight: 1.06, letterSpacing: '-0.015em', color: '#1A2E40', margin: '0 0 26px', maxWidth: '17ch', textWrap: 'pretty' }}>
            Child custody and parenting lawyers in Melbourne
          </h1>
          <p data-reveal="true" style={{ fontSize: '19px', lineHeight: 1.65, color: '#3F5060', maxWidth: '52ch', margin: '0 0 20px', textWrap: 'pretty' }}>
            {"Experienced legal guidance to help you navigate parenting arrangements and protect your children's wellbeing."}
          </p>
          <div data-reveal="true" style={{ display: 'flex', flexDirection: 'column', gap: '14px', margin: '0 0 38px', maxWidth: '56ch' }}>
            {[
              'Following separation, decisions about your children can be among the most important and emotionally challenging decisions you face. You may be concerned about where your children will live, how much time they will spend with each parent, how important decisions will be made and how to maintain stability in their lives.',
              'Every family is different, and parenting arrangements should reflect the individual needs and circumstances of your children.',
              'At Nolan Family Law & Mediation, our Melbourne family lawyers provide clear, considered and compassionate advice to help you understand your rights and responsibilities as a parent and work towards practical, sustainable parenting arrangements.',
              'We recognise the importance of preserving meaningful relationships between children and their parents, where it is safe and appropriate to do so. Our focus is on achieving arrangements through negotiation and agreement wherever possible, while providing experienced and strategic representation when Court proceedings are necessary.',
              `Led by Partner Anastasia Simes and based at ${mel.streetShort} in the Melbourne CBD, our Melbourne team is committed to helping you navigate parenting matters with confidence, always with your children's best interests at the forefront.`,
            ].map((t) => <p key={t} style={{ fontSize: '16px', lineHeight: 1.65, color: '#4A5A66', margin: 0, textWrap: 'pretty' }}>{t}</p>)}
          </div>
          <div data-reveal="true" data-cta-position="hero" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
            <a href="#book" data-press="true" data-pick-topic="children" data-cta-position="hero" style={{ background: '#B4552F', color: '#FFFFFF', fontSize: '16px', fontWeight: 600, letterSpacing: '0.02em', padding: '18px 34px', borderRadius: '2px', textDecoration: 'none' }}>
              Talk to us
            </a>{' '}
            <PhoneLink office="melbourne" location="body" position="hero" data-click-location="body" data-cta-position="hero" data-press="true" style={{ border: '1px solid #BFC8D2', color: '#1A2E40', fontSize: '16px', fontWeight: 600, letterSpacing: '0.02em', padding: '18px 34px', borderRadius: '2px', background: 'rgba(248,246,242,0.6)', textDecoration: 'none' }}>
              {mel.phoneDisplay}
            </PhoneLink>
          </div>
        </div>
        <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div data-clip="true" style={{ position: 'relative', overflow: 'hidden', borderRadius: '3px', aspectRatio: '4 / 4.2', maxHeight: '560px', background: 'linear-gradient(180deg, #DCE9F0 0%, #E8E4DC 100%)' }}>
            <img data-hero-img="true" src={images.anastasia.src} width={images.anastasia.width} height={images.anastasia.height} alt="Anastasia Simes, Partner, who leads Nolan Family Law and Mediation's Melbourne office" style={{ position: 'absolute', left: '50%', bottom: 0, transformOrigin: '50% 100%', width: '88%', maxWidth: '470px', height: 'auto', translate: '-50% 0' }} fetchPriority="high" decoding="async" />
            <div style={{ position: 'absolute', left: '18px', bottom: '18px', background: 'rgba(254,253,251,0.94)', border: '1px solid #E8E4DC', borderRadius: '3px', padding: '12px 16px' }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '19px', color: '#1A2E40' }}>Anastasia Simes</div>
              <div style={{ fontSize: '14px', color: '#4A5A66' }}>Partner, Melbourne</div>
            </div>
          </div>
          <div data-reveal="true" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 100px), 1fr))', gap: '1px', background: '#E8E4DC', border: '1px solid #E8E4DC', borderRadius: '3px', overflow: 'hidden' }}>
            {['Agreement wherever possible, strong representation when needed', 'Child-focused, personalised advice', 'Melbourne CBD or video consultations'].map((t) => (
              <div key={t} style={{ background: '#FEFDFB', padding: '16px 18px' }}>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#1A2E40' }}>{t}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 24px 72px' }}>
        <nav aria-label="Breadcrumb" data-reveal="true" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#4A5A66', paddingBottom: '28px', marginBottom: '40px', borderBottom: '1px solid #E8E4DC' }}>
          <a href={url('home')} style={{ color: '#4A5A66' }}>Home</a>
          <span aria-hidden="true">/</span>{' '}
          <a href={url('melbourneHub')} style={{ color: '#4A5A66' }}>Melbourne</a>
          <span aria-hidden="true">/</span>{' '}
          <span aria-current="page" style={{ color: '#1A2E40' }}>Child custody and parenting</span>{' '}
          <span style={{ flex: '1 1 auto' }} />{' '}
          <span style={{ color: '#4A5A66' }}>
            {'Written with '}
            <a href={url('profile:anastasia-simes')} style={{ color: '#1A2E40', fontWeight: 600 }}>Anastasia Simes</a>
            {', Partner · Reviewed by '}
            <a href={url('profile:tash-nolan')} style={{ color: '#1A2E40', fontWeight: 600 }}>Tash Nolan</a>
            {', Principal · Updated December 2026'}
          </span>
        </nav>
        <aside aria-labelledby="quick-answer" data-reveal="true" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '20px 56px', padding: '40px', background: '#FEFDFB', border: '1px solid #E8E4DC', borderRadius: '3px' }}>
          <div>
            <div style={{ ...eyebrow, marginBottom: '14px' }}>Quick answer</div>
            <h2 id="quick-answer" style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: '28px', lineHeight: 1.25, color: '#1A2E40', margin: 0, textWrap: 'pretty' }}>
              How does child custody work in Melbourne?
            </h2>
          </div>
          <p style={{ fontSize: '17px', lineHeight: 1.7, color: '#2C3E50', margin: 0, maxWidth: '72ch', textWrap: 'pretty' }}>
            {'In Victoria, arrangements for children after separation fall under the federal Family Law Act 1975. The Act does not use the word "custody". It speaks of parental responsibility and of who a child lives with and spends time with. Every decision rests on the child\'s best interests, and since 6 May 2024 there has been no presumption of equal shared parental responsibility. Most parents settle arrangements themselves, in a parenting plan or in consent orders. Before applying to the court, families are generally expected to try family dispute resolution, unless there are concerns such as family violence, a risk of child abuse or genuine urgency.'}
          </p>
        </aside>
        <ReviewNote>CHECK · Tash: the copy is as approved (13 Dec). The question heading is new, as asked; we chose the wording to match the main search term.</ReviewNote>
      </div>
    </section>

    {/* ── Accreditations ── */}
    <section data-screen-label="Accreditations" style={{ background: '#FEFDFB', borderTop: '1px solid #E8E4DC', borderBottom: '1px solid #E8E4DC' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '56px 24px' }}>
        <div data-reveal="true" style={{ ...eyebrow, letterSpacing: '0.14em', textAlign: 'center', marginBottom: '32px' }}>Recognised and accredited</div>
        <div data-badge-grid="true" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr))', alignItems: 'center', gap: '32px 32px', maxWidth: '860px', margin: '0 auto' }}>
          <div data-reveal="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80px', minWidth: 0 }}>
            <img src="/images/doyle-s-guide-to-the-australian-legal-profession-58751f82.webp" width={716} height={156} alt="Doyle's Guide to the Australian Legal Profession" loading="lazy" style={{ display: 'block', height: '34px', width: 'auto', maxWidth: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }} decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80px', minWidth: 0 }}>
            <img src="/images/law-council-of-australia-85fce8e6.webp" width={200} height={200} alt="Law Council of Australia" loading="lazy" style={{ display: 'block', height: '72px', width: 'auto', maxWidth: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }} decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80px', minWidth: 0 }}>
            <img src="/images/family-law-section-law-council-of-australia-325d03d2.webp" width={300} height={111} alt="Family Law Section, Law Council of Australia" loading="lazy" style={{ display: 'block', height: '48px', width: 'auto', maxWidth: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }} decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80px', minWidth: 0 }}>
            <img src="/images/australian-association-of-collaborative-professi-1aeae6fe.webp" width={216} height={70} alt="Australian Association of Collaborative Professionals" loading="lazy" style={{ display: 'block', height: '44px', width: 'auto', maxWidth: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }} decoding="async" />
          </div>
        </div>
      </div>
    </section>

    {/* ── Where are you starting from? ── */}
    <section id="help" data-screen-label="Where are you starting from" data-section="true" style={{ background: '#F8F6F2' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '120px 24px' }}>
        <div data-reveal="true" style={{ marginBottom: '48px', maxWidth: '760px' }}>
          <div style={{ ...eyebrow, marginBottom: '18px' }}>How can we help you?</div>
          <h2 style={{ ...h2Style, margin: '0 0 20px', maxWidth: '24ch' }}>Whatever brought you here, start with what matters most.</h2>
          <p style={{ ...pStyle, margin: 0 }}>Every family is different. Explore the information most relevant to your circumstances and the options available to you.</p>
        </div>
        <div data-route-cards="6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '24px' }}>
          {ROUTES.map((r) => (
            <a key={r.href} href={r.href} data-card="true" data-reveal="true" style={cardStyle}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', lineHeight: 1.3, color: '#1A2E40' }}>{r.title}</span>{' '}
              <span style={{ fontSize: '16px', lineHeight: 1.6, color: '#4A5A66' }}>{r.body}</span>{' '}
              <span data-arrow="true" style={arrow}>Learn more <span aria-hidden="true">→</span></span>
            </a>
          ))}
        </div>
        <ReviewNote>CHECK · Ben: cards as Tash wrote them (13 Dec). The grandparents card is gone (that section is still in the guide); the new last card goes to the start of the guide (#words).</ReviewNote>
      </div>
    </section>

    {/* ── Guide ── */}
    <div data-screen-label="Guide" style={{ background: '#FEFDFB', borderTop: '1px solid #CFE0EA', borderBottom: '1px solid #CFE0EA' }}>
      <div data-article-grid="true" style={{ maxWidth: '1240px', margin: '0 auto', padding: '48px 24px 72px', display: 'grid', gap: '64px', alignItems: 'start' }}>
        <aside data-toc-aside="true" aria-label="On this page" style={{ position: 'sticky', top: '112px', flexDirection: 'column', gap: '18px', paddingTop: '72px' }}>
          <div style={eyebrow}>On this page</div>
          <nav style={{ display: 'flex', flexDirection: 'column' }}>
            {TOC.map(([label, id]) => (
              <a key={id} href={`#${id}`} data-toc-link={id} style={{ padding: '7px 0 7px 14px', fontSize: '14.5px', lineHeight: 1.4, color: '#4A5A66' }}>{label}</a>
            ))}
          </nav>
        </aside>
        <div style={{ minWidth: 0 }}>
          <details data-toc-inline="true" data-reveal="true" style={{ margin: '24px 0 0', border: '1px solid #E8E4DC', borderRadius: '3px', background: '#F8F6F2' }}>
            <summary style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', padding: '18px 22px', fontSize: '15px', fontWeight: 600, color: '#1A2E40' }}>
              On this page
              <span data-faq-plus="true" aria-hidden="true" style={{ fontSize: '20px', color: '#3A6D8C', transition: 'transform 200ms cubic-bezier(0.23,1,0.32,1)' }}>+</span>
            </summary>
            <nav style={{ display: 'flex', flexDirection: 'column', padding: '0 22px 18px' }}>
              {TOC.map(([label, id]) => (
                <a key={id} href={`#${id}`} style={{ padding: '9px 0', fontSize: '15px', color: '#4A5A66', borderTop: '1px solid #E8E4DC' }}>{label}</a>
              ))}
            </nav>
          </details>

          {/* ── The words ── */}
          <GuideSection id="words" label="The words" title={'What does "child custody" mean under Australian family law?'} first>
            <P>{'While the term "child custody" is still commonly used, Australian family law refers to parenting arrangements and parental responsibility.'}</P>
            <P>Parenting arrangements address how your children are cared for following separation, while parental responsibility concerns the duties, powers and responsibilities parents have in relation to their children.</P>
            <H3>Parental responsibility</H3>
            <P>{"Parental responsibility includes making important decisions about your children's lives, such as their:"}</P>
            <List items={['Education and schooling.', 'Health and medical treatment.', 'Religious and cultural upbringing.', 'Name.', 'Living arrangements where a proposed change would significantly affect their ability to spend time with a parent.']} />
            <P>Day-to-day decisions are generally made by the parent caring for the children at the time.</P>
            <H3>Parenting arrangements</H3>
            <P>Parenting arrangements can address a range of matters, including:</P>
            <List items={['Where your children live.', 'The time they spend with each parent.', 'How they communicate with each parent when they are apart.', 'School holidays, birthdays and other special occasions.', 'Changeover arrangements.', 'How important decisions concerning their upbringing are made.']} />
            <P>{"Every family is different, and there is no single parenting arrangement that suits all children. The focus is on establishing arrangements that reflect your children's best interests, safety, wellbeing and individual needs."}</P>
            <P>Our Melbourne family lawyers can help you understand your parental rights and responsibilities and develop practical parenting arrangements that support your children following separation.</P>
            <InShort>Australian family law refers to parenting arrangements and parental responsibility rather than child custody, focusing on where children live, who they spend time with and how important decisions about their upbringing are made.</InShort>
          </GuideSection>

          {/* ── How decisions are made ── */}
          <GuideSection id="decisions" label="How decisions are made" title="How are parenting arrangements determined under current family law?">
            <P>Significant changes to Australian family law came into effect on 6 May 2024, simplifying the way parenting arrangements are determined and placing greater emphasis on the individual needs and safety of children.</P>
            <P>The best interests of your children remain the paramount consideration when the Court makes parenting orders.</P>
            <P>When determining appropriate parenting arrangements, the Court considers:</P>
            <List items={['The safety of your children and those who care for them.', 'Any views expressed by your children.', 'Their developmental, psychological, emotional and cultural needs.', 'The capacity of each person with parental responsibility, or who may have parental responsibility, to meet those needs.', 'The benefit of maintaining relationships with both parents and other significant people in their lives, where it is safe to do so.', 'Any other circumstances relevant to your children.']} />
            <P>The Court must also consider any relevant history of family violence, abuse or neglect, and any family violence orders. Additional considerations apply to Aboriginal and Torres Strait Islander children, including their right to enjoy their culture and maintain connections with their family, community and Country.</P>
            <H3>Does each parent have an entitlement to equal time?</H3>
            <P>There is no automatic entitlement to equal time with your children. The May 2024 reforms removed the presumption of equal shared parental responsibility and the associated requirement for the Court to consider equal time or substantial and significant time in certain circumstances.</P>
            <P>Where parents are required under parenting orders to make major long-term decisions jointly, they must consult one another and make a genuine effort to reach agreement.</P>
            <P>{"Every family is different. Parenting arrangements should reflect your children's individual needs, circumstances and stage of development, rather than a predetermined division of time."}</P>

            <figure data-reveal="true" style={{ margin: '40px 0', padding: '40px 32px', background: '#F8F6F2', border: '1px solid #E8E4DC', borderRadius: '3px', maxWidth: '760px' }}>
              <h3 style={{ ...h3Style, margin: '0 0 12px' }}>What a fortnight can look like</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 24px', alignItems: 'center', marginBottom: '32px', fontSize: '15px', color: '#4A5A66' }}>
                <span>Each square is one night over two weeks.</span>
                <span style={{ display: 'inline-flex', gap: '8px', alignItems: 'center', fontSize: '14px' }}><span aria-hidden="true" style={{ width: '14px', height: '14px', borderRadius: '2px', background: HOME_A }} />Home A</span>
                <span style={{ display: 'inline-flex', gap: '8px', alignItems: 'center', fontSize: '14px' }}><span aria-hidden="true" style={{ width: '14px', height: '14px', borderRadius: '2px', background: HOME_B }} />Home B</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
                {SCHEDULES.map((s) => (
                  <div key={s.name}>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: '19px', lineHeight: 1.3, color: '#1A2E40', marginBottom: '12px' }}>{s.name}</div>
                    <div role="img" aria-label={s.aria} style={{ display: 'grid', gridTemplateColumns: 'repeat(14, minmax(0, 1fr))', gap: '4px', maxWidth: '560px' }}>
                      {s.nights.split('').map((n, i) => <span key={i} style={{ aspectRatio: '1 / 1', borderRadius: '2px', background: n === 'A' ? HOME_A : HOME_B }} />)}
                    </div>
                    <div aria-hidden="true" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', maxWidth: '560px', fontSize: '13px', color: '#4A5A66', marginTop: '6px' }}><span>Week 1</span><span>Week 2</span></div>
                    <p style={{ fontSize: '16px', lineHeight: 1.6, color: '#2C3E50', margin: '12px 0 0', maxWidth: '62ch', textWrap: 'pretty' }}>{s.body}</p>
                  </div>
                ))}
              </div>
            </figure>

            <P>{"The right pattern depends on your children's ages and temperaments, where they go to school, how far apart the two homes are, and both parents' working lives. Across Melbourne, travel time matters more than people expect: a schedule that works between Brunswick and Coburg may not survive a daily trip between Werribee and Box Hill."}</P>
            <ReviewNote>CHECK · Ben: the paragraph under the fortnight examples (Melbourne suburbs and travel time) is earlier copy. Tash's new copy for this section did not include it; kept as part of the fortnight examples she liked, for local relevance. Cut if you read her amend as a full replacement.</ReviewNote>
            <InShort>{"The child's best interests are paramount. Since 6 May 2024 the court weighs a shorter list led by safety, with no presumption of equal shared responsibility and no starting point of equal time."}</InShort>
          </GuideSection>

          {/* ── Agreeing without court ── */}
          <GuideSection id="agreeing" label="Agreeing without court" title="Can we agree on parenting arrangements without going to Court?">
            <P>Yes. Parenting arrangements can often be resolved through negotiation or family dispute resolution, without the need for contested Court proceedings.</P>
            <P>Once you have reached an agreement, there are two principal ways to record or formalise your parenting arrangements.</P>
            <H3>Parenting plans</H3>
            <P>A parenting plan is a written, signed and dated agreement between parents, entered into voluntarily. It can address where your children live, the time they spend with each parent, school holidays, decision-making and other aspects of their care.</P>
            <P>{"Parenting plans offer flexibility and can be updated by agreement as your children's needs and family circumstances change. However, they are not legally enforceable."}</P>
            <H3>Consent orders</H3>
            <P>Consent orders are parenting arrangements agreed between parents and approved by the Federal Circuit and Family Court of Australia.</P>
            <P>{"The Court must be satisfied that the proposed arrangements are in your children's best interests before making the orders. In most circumstances, you will not need to attend Court."}</P>
            <P>Once made, consent orders are legally binding and enforceable, providing greater certainty about the arrangements for your children.</P>
            <H3>Which option is right for your family?</H3>
            <P>The most appropriate approach will depend on your individual circumstances, your ability to communicate with your former partner and the level of flexibility or legal certainty you require.</P>
            <P>Our Melbourne family lawyers can help you negotiate parenting arrangements, advise you on the benefits and limitations of each option, and prepare the necessary documentation to formalise your agreement.</P>
            <P>{"Where mediation is appropriate, we can assist you in preparing for and navigating the process, providing legal advice and representation to help you work towards arrangements that support your children's best interests."}</P>
            <p data-reveal="true" style={pStyle}><a href={`${url('melbourneHub')}#mediation`} style={bold}>Learn more about family law mediation in Melbourne</a></p>
            <ReviewNote>CHANGED · The Melbourne mediation page is paused (Tash and Ben, 13 Dec), so this link goes to the mediation section of the Melbourne hub.</ReviewNote>
            <InShort>A parenting plan is a signed, flexible agreement that cannot be enforced. Consent orders are your agreement approved by the court, without a hearing, and are binding.</InShort>
          </GuideSection>

          {/* ── Family dispute resolution ── */}
          <GuideSection id="fdr" label="Family dispute resolution" title="Do we have to try family dispute resolution first?">
            <P>Where parents are experiencing difficulties reaching agreement about their children, family dispute resolution can provide a constructive opportunity to resolve those differences without contested Court proceedings.</P>
            <P>{"Family dispute resolution (FDR) is a form of mediation conducted by an accredited Family Dispute Resolution Practitioner. The practitioner assists parents in discussing their concerns, exploring options and working towards parenting arrangements that reflect their children's best interests."}</P>
            <P>Before applying to the Court for parenting orders, you are generally required to obtain a certificate from an accredited Family Dispute Resolution Practitioner, commonly known as a section 60I certificate.</P>
            <P>There are exceptions to this requirement, including circumstances involving:</P>
            <List items={['Family violence or concerns about the safety of a child.', 'Urgent parenting matters.', 'An inability to participate effectively in family dispute resolution.', 'Applications for agreed parenting arrangements to be formalised through consent orders.']} />
            <P>{"We recognise that mediation is not appropriate for every family. Your safety, your children's wellbeing and your individual circumstances are important considerations when determining the most appropriate approach."}</P>
            <P>Our Melbourne family lawyers can advise you on whether family dispute resolution is required, assist you in preparing for mediation and provide legal advice and representation throughout the process, where appropriate. We can also recommend private mediators we work with to assist.</P>
            <P>If an agreement cannot be reached, we can advise you on the next steps and provide experienced representation should Court proceedings become necessary.</P>
            <p data-reveal="true" style={pStyle}><a href={`${url('melbourneHub')}#mediation`} style={bold}>Learn more about family law mediation in Melbourne</a></p>
            <ReviewNote>CHANGED · The Melbourne mediation page is paused (Tash and Ben, 13 Dec), so this link goes to the mediation section of the Melbourne hub. D-13 still holds: no claim that the Melbourne office issues certificates.</ReviewNote>
            <InShort>Before applying for parenting orders you generally need a section 60I certificate from an accredited FDR practitioner. The exceptions include family violence, child abuse, urgency and an inability to take part.</InShort>
          </GuideSection>

          <MidPrompt office="melbourne" img={images.anastasia} objectPosition="50% 12%" heading="Not sure which of this applies to your family?" text="A first conversation with our Melbourne team is confidential, and you do not need to have anything decided." cta="Talk to us" topic="children" />

          {/* ── Family violence ── */}
          <GuideSection id="safety" label="Family violence" title="How does family violence affect parenting arrangements?">
            <P>Your safety and the safety of your children are of fundamental importance when making parenting arrangements following separation.</P>
            <div data-reveal="true" style={{ maxWidth: '720px', margin: '0 0 28px', padding: '26px 30px', background: '#FEFDFB', border: '1px solid #3A6D8C', borderRadius: '3px' }}>
              <p style={{ fontSize: '17px', lineHeight: 1.65, color: '#2C3E50', margin: 0, maxWidth: '60ch', textWrap: 'pretty' }}>
                {'If you are reading this because home does not feel safe, please know that the law puts safety first, and that you do not have to work any of this out on your own. If you or your children are in danger right now, call '}
                <a href="tel:000" style={bold}>000</a>.
              </p>
            </div>
            <H3>Family violence intervention orders in Victoria</H3>
            <P>{"In Victoria, family violence intervention orders (FVIOs) are made under Victorian legislation and are generally dealt with by the Magistrates' Court of Victoria."}</P>
            <P>Although intervention orders and parenting orders operate under different legislation, they can have important implications for one another. In certain circumstances, existing parenting arrangements may need to be reconsidered or varied to address safety concerns.</P>
            <P>When determining parenting arrangements, the Federal Circuit and Family Court of Australia must consider any relevant history of family violence, abuse or neglect, together with any existing or previous family violence orders.</P>
            <P>{"The focus remains on your children's best interests, including their safety and the safety of those who care for them."}</P>
            <H3>Is mediation appropriate where there has been family violence?</H3>
            <P>Family dispute resolution may not be appropriate where there has been family violence, where there are concerns about safety or where a significant imbalance of power exists between the parties.</P>
            <P>In certain circumstances, you may be able to apply for parenting orders without first participating in family dispute resolution.</P>
            <P>{"Our Melbourne family lawyers can advise you on the most appropriate course of action, taking into account your safety, your children's wellbeing and your individual circumstances."}</P>
            <H3>How we can support you</H3>
            <P>We understand that discussing family violence can be difficult. We provide confidential, sensitive and considered legal advice to help you understand your options, the protections available to you and how family violence may affect your parenting matter.</P>
            <P>Our Melbourne team can assist with urgent parenting matters, advise on the interaction between intervention orders and parenting orders, and provide experienced legal representation where Court proceedings are necessary.</P>
            <P>Consultations are available at our Bourke Street office, by telephone or by video conference, where it is safe and appropriate for you to do so.</P>
            <H3>Family violence support services in Victoria</H3>
            <P>Support is also available through:</P>
            <List items={[
              <>{ext('https://www.safesteps.org.au/', 'Safe Steps')} - <a href="tel:1800015188" style={bold}>1800 015 188</a>{": Victoria's 24-hour family violence crisis response service."}</>,
              <>{ext('https://www.orangedoor.vic.gov.au/', 'The Orange Door')}: Support for individuals, children and families experiencing family violence.</>,
              <>{ext('https://www.1800respect.org.au/', '1800RESPECT')} - <a href="tel:1800737732" style={bold}>1800 737 732</a>: National confidential counselling, information and referral services.</>,
            ]} />
            <ReviewNote>{'CHECK · Ben: copy as Tash wrote it (13 Dec), except that the first word of "support is also available through" was dropped, as the D-05 word check bans it. Each service name links to its own homepage in a new tab; the numbers are tap-to-call. Numbers last checked 2 Dec 2026.'}</ReviewNote>
            <InShort>{"Intervention orders come from the Magistrates' Court of Victoria; parenting orders from the federal family court. Each court can take account of the other's orders, and safety comes first in both."}</InShort>
          </GuideSection>

          {/* ── Court in Melbourne ── */}
          <GuideSection id="court" label="Court in Melbourne" title="What happens if we need the court in Melbourne?">
            <P>Parenting cases are run by the Federal Circuit and Family Court of Australia. In Melbourne the registry is in the Owen Dixon Commonwealth Law Courts Building at 305 William Street, and there is a second Victorian registry at Dandenong. The court also sits at regional centres across Victoria, including Ballarat, Bendigo, Geelong, Morwell, Mildura, Shepparton and Warrnambool.</P>
            <h3 data-reveal="true" style={{ ...h3Style, margin: '40px 0 24px' }}>What happens first</h3>
            <ol style={{ listStyle: 'none', margin: '0 0 32px', padding: 0, maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {STEPS.map((s, i) => (
                <li key={s.title} data-reveal="true" style={{ display: 'grid', gridTemplateColumns: '44px minmax(0, 1fr)', gap: '22px', alignItems: 'start' }}>
                  <span aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '44px', height: '44px', borderRadius: '50%', border: '1px solid #1A2E40', fontFamily: 'var(--font-serif)', fontSize: '19px', color: '#1A2E40' }}>{i + 1}</span>
                  <p style={{ fontSize: '17px', lineHeight: 1.65, color: '#2C3E50', margin: 0, paddingTop: '8px', maxWidth: '62ch', textWrap: 'pretty' }}><strong>{s.title}</strong> {s.body}</p>
                </li>
              ))}
            </ol>
            <P>Most families never reach a final hearing. Our guide to <a href={url('melbourneHub', 'court')} style={bold}>family law in Melbourne</a> explains how the court works more generally.</P>
            <ReviewNote>LEGAL REVIEW · Tash: the registry list (fcfcoa.gov.au court locations, VIC, checked 2 Dec 2026); the Notice of Child Abuse, Family Violence or Risk; Lighthouse and Family DOORS Triage at Melbourne and Dandenong (fcfcoa.gov.au Lighthouse overview) and the confidentiality wording (sections 10U and 10V); the Evatt List description; the Child Impact Report step.</ReviewNote>
            <InShort>Parenting cases in Victoria are filed with the federal family court in Melbourne or Dandenong. Every case is screened for safety early, and most settle before a final hearing.</InShort>
          </GuideSection>

          {/* ── Moving ── */}
          <GuideSection id="moving" label="Moving" title="Can I relocate with my children within Melbourne, interstate or overseas?">
            <P>Following separation, there may be circumstances where you wish to relocate with your children, whether for employment, financial reasons, family support or a change in personal circumstances. Alternatively, you may be concerned about your former partner proposing to relocate with your children.</P>
            <P>{"When considering a proposed relocation, the children's best interests remain the paramount consideration. Relevant factors may include:"}</P>
            <List items={['The reasons for the proposed relocation.', "The impact on your children's relationships with each parent and other significant people in their lives.", 'Their educational, emotional and developmental needs.', 'The practical arrangements for maintaining meaningful relationships with both parents, where it is safe to do so.', 'Travel arrangements, associated costs and school holiday arrangements.']} />
            <P>{"Relocation does not necessarily involve moving interstate or overseas. Moving to another part of Melbourne may also have significant implications for your children's schooling, daily routines and existing parenting arrangements."}</P>
            <H3>{"Do I need my former partner's consent to relocate?"}</H3>
            <P>If a proposed relocation would significantly affect your existing parenting arrangements, we recommend obtaining legal advice before moving.</P>
            <P>Where parenting orders are already in place, relocating in a manner inconsistent with those orders may result in a contravention. Even where there are no existing parenting orders, relocating without agreement may result in Court proceedings seeking the return of your children.</P>
            <P>Wherever possible, agreement should be reached and appropriately documented before relocation occurs. If agreement cannot be reached, an application to the Court may be necessary.</P>
            <H3>International relocation and overseas travel</H3>
            <P>Additional legal requirements may apply when travelling or relocating overseas with children, particularly where parenting orders are in place or parenting proceedings are underway.</P>
            <P>{"Taking children overseas without the required consent or Court authorisation may constitute a criminal offence in certain circumstances. Where there are concerns about children being removed from Australia, protective measures may be available, including placement on the Australian Federal Police's Family Law Watchlist."}</P>
            <P>Our Melbourne family lawyers can assist you whether you are proposing a relocation or responding to a proposed move by your former partner. With established practices in both Melbourne and Sydney, Nolan Family Law & Mediation is well placed to assist families navigating interstate parenting arrangements and the complexities associated with relocation.</P>
            <InShort>{"A move is decided on the child's best interests, like any other parenting question. Get agreement in writing or orders first, and take particular care with overseas travel."}</InShort>
          </GuideSection>

          {/* ── Children's voices ── */}
          <GuideSection id="voices" label="Children's voices" title={"How are children's views taken into account?"}>
            <P>Children should not feel responsible for choosing between their parents or determining their own parenting arrangements following separation.</P>
            <P>{"However, their views, if age appropriate, are an important consideration when determining what arrangements are in their best interests. There are several ways in which children's views can be heard without involving them directly in Court proceedings."}</P>
            <H3>Family reports</H3>
            <P>The Court may order the preparation of a family report by a qualified professional, generally a psychologist or social worker with experience in family law matters.</P>
            <P>{"The report writer may meet with parents and children to gain an understanding of the family's circumstances, relationships, children's experiences and views, and any concerns regarding their safety or wellbeing."}</P>
            <P>{"The report assists the Court in determining parenting arrangements that are in the children's best interests."}</P>
            <H3>{"Independent Children's Lawyer"}</H3>
            <P>{"In more complex parenting matters, the Court may appoint an Independent Children's Lawyer (ICL) to independently represent the children's best interests."}</P>
            <P>{"An Independent Children's Lawyer does not act for either parent and is not required to advocate for the outcome preferred by the children."}</P>
            <P>{"Under the family law reforms introduced in May 2024, an Independent Children's Lawyer is generally required to meet with children aged five years and over and provide them with an opportunity to express their views, subject to certain exceptions."}</P>
            <H3>{"How much weight is given to children's views?"}</H3>
            <P>{"The significance of a child's views will depend on their age, maturity, level of understanding and individual circumstances."}</P>
            <P>{"While children's views are an important consideration, they are not the sole factor in determining parenting arrangements. The overriding consideration remains their best interests."}</P>
            <P>It is important that children feel comfortable expressing their views without pressure, influence or a sense of responsibility for the outcome.</P>
            <P>{"Our Melbourne family lawyers can guide you through these processes, helping you understand how your children's views may be considered while remaining focused on their emotional wellbeing and individual needs."}</P>
            <InShort>{"Children are not made to choose. Their views reach the court through family reports and, in some cases, an Independent Children's Lawyer, who must meet children aged five or over."}</InShort>
          </GuideSection>

          {/* ── Changing orders ── */}
          <GuideSection id="changing" label="Changing orders" title="Can final parenting orders be changed later?">
            <P>{"Yes, but not easily, and that is by design. Since 6 May 2024, section 65DAAA says a court must not reconsider final parenting orders unless it has considered whether there has been a significant change of circumstances since the orders were made, and is satisfied that reconsidering them is in the child's best interests. Parents who both agree on a change can usually make a new parenting plan or new consent orders without that test."}</P>
            <ReviewNote>LEGAL REVIEW · Tash: section 65DAAA as paraphrased, read with Radecki &amp; Radecki [2024] FedCFamC1A 246; whether the agreed-change sentence needs a caveat (section 64D, and a plan that conflicts with orders made under section 64C(c) conditions).</ReviewNote>
            <InShort>{"Final orders can be reopened only after the court considers whether circumstances have significantly changed and decides it is in the child's best interests."}</InShort>
          </GuideSection>

          {/* ── Grandparents and others ── */}
          <GuideSection id="others" label="Grandparents and others" title="Can grandparents or other family members apply?">
            <P>{"Yes. Under section 65C, parenting orders can be sought by either parent, the child, a grandparent, or anyone else concerned with the child's care, welfare or development, such as an aunt, a step-parent or a family friend who has helped raise them. Being able to apply does not mean an order will follow: the same best interests test applies, and family dispute resolution is generally expected first."}</P>
            <ReviewNote>LEGAL REVIEW · Tash: section 65C; FDR requirement for non-parent applicants.</ReviewNote>
            <InShort>{"Grandparents and others concerned with a child's welfare can apply for parenting orders, on the same best interests test as parents."}</InShort>
          </GuideSection>

          {/* ── Child support ── */}
          <GuideSection id="support" label="Child support" title="What about child support?">
            <P>Child support is separate from parenting arrangements and is intended to assist with the financial costs of raising your children following separation.</P>
            <P>Child support can be assessed through Services Australia or, in appropriate circumstances, arrangements can be formalised through a private child support agreement.</P>
            <P>{"The amount of child support payable will depend on several factors, including each parent's income, the children's ages and the level of care provided by each parent."}</P>
            <P>Our Melbourne family lawyers can advise you on your child support rights and obligations, including Binding Child Support Agreements and arrangements for additional expenses such as school fees, medical expenses and extracurricular activities.</P>
            <InShort>Child support is handled separately, through Services Australia.</InShort>
          </GuideSection>

          {/* ── How we help ── */}
          <GuideSection id="how" label="How we help" title="How do we help Melbourne families?">
            <P>We start with a confidential conversation, at {mel.streetShort} or by video from anywhere in Victoria. We listen first, then explain how the law is likely to apply to your family and what your realistic options are, so you can decide what to do next.</P>
            <P>{"From there, our work depends on where you are. We can help you prepare for family dispute resolution and think through proposals that would work for your children. We draft parenting plans and consent orders that are clear enough to rely on when life changes. We negotiate with your former partner's lawyer when talking directly is too hard. When court is needed, whether you are applying, responding, or seeking urgent orders, we prepare carefully and stay beside you through it."}</P>
            <P>We work towards agreement wherever it is safe and realistic, and we are ready for court when it is not.</P>
            <P>Our approach to costs is simple: clear costs from day one, explained in your first conversation.</P>
            <p data-reveal="true" style={{ ...pStyle, margin: 0 }}>
              <a href="#book" data-pick-topic="fees" style={bold}>{COSTS_LINK} <span aria-hidden="true">→</span></a>
            </p>
            <ReviewNote>{'CHECK · Ben: "applying, responding, or seeking urgent orders" as services the Melbourne office offers.'}</ReviewNote>
            <InShort>A confidential first conversation, then help with FDR, agreements, negotiation and court, with costs explained up front.</InShort>
          </GuideSection>
        </div>
      </div>
    </div>

    {/* ── Your Melbourne lawyer ── */}
    <section data-screen-label="Your Melbourne lawyer" data-section="true" style={{ background: '#F8F6F2' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '120px 24px' }}>
        <div data-reveal="true" style={{ marginBottom: '48px', maxWidth: '760px' }}>
          <h2 style={{ ...h2Style, margin: 0, maxWidth: '24ch' }}>Your Melbourne lawyer</h2>
        </div>
        <div data-person="true" data-reveal="true" style={{ display: 'grid', gridTemplateColumns: '148px minmax(0,1fr)', gap: '32px', alignItems: 'start', maxWidth: '860px', padding: '34px', background: '#FEFDFB', border: '1px solid #E8E4DC', borderRadius: '3px' }}>
          <img src={images.anastasia.src} width={images.anastasia.width} height={images.anastasia.height} alt="Anastasia Simes, Partner at Nolan Family Law and Mediation in Melbourne" loading="lazy" style={{ display: 'block', width: '148px', height: '148px', borderRadius: '3px', objectFit: 'cover', objectPosition: '50% 15%', background: '#DCE9F0' }} decoding="async" />
          <div style={{ minWidth: 0 }}>
            <div style={{ ...eyebrow, fontSize: '12px', letterSpacing: '0.14em', marginBottom: '8px' }}>Partner, Melbourne</div>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: '28px', lineHeight: 1.25, color: '#1A2E40', margin: '0 0 18px' }}>Anastasia Simes</h3>
            <p style={{ fontSize: '17px', lineHeight: 1.7, color: '#2C3E50', margin: '0 0 14px', maxWidth: '58ch' }}>
              {'Anastasia leads our Melbourne practice at '}{mel.streetShort}{". She has practised family law for more than a decade and acts for parents in parenting matters, from early agreements to cases that need the court, alongside her work in complex financial matters. She is known for a practical, meticulous approach, and for keeping the children's interests at the centre of every conversation."}
            </p>
            <p style={{ fontSize: '17px', lineHeight: 1.7, color: '#2C3E50', margin: 0 }}>
              <a href={url('profile:anastasia-simes')} style={bold}>{"Read Anastasia's profile"}</a>
            </p>
          </div>
        </div>
        <ReviewNote>{'CHECK · Ben: "more than a decade" per D-54 (her live profile says 11 years). "Keeping the children\'s interests at the centre" is a style claim, not a credential; keep or cut.'}</ReviewNote>
      </div>
    </section>

    {/* ── Related reading ── */}
    <section data-screen-label="Related reading" data-section="true" style={{ background: '#F8F6F2', borderTop: '1px solid #E8E4DC' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '96px 24px' }}>
        <div data-reveal="true" style={{ ...eyebrow, marginBottom: '32px' }}>Related reading</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '24px' }}>
          {([
            ['Family law in Melbourne', url('melbourneHub')],
            ['Family law mediation in Melbourne', `${url('melbourneHub')}#mediation`],
            ['Property settlement in Melbourne', url('melbourneProperty')],
            ['Prenups and binding financial agreements in Melbourne', url('melbournePrenups')],
            ["Anastasia's profile", url('profile:anastasia-simes')],
          ] as const).map(([label, href]) => (
            <a key={href} href={href} data-card="true" data-reveal="true" style={{ ...cardStyle, gap: '10px', padding: '30px' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '21px', lineHeight: 1.3 }}>{label}</span>
              <span data-arrow="true" aria-hidden="true" style={{ ...arrow, fontSize: '18px', fontWeight: 400 }}>→</span>
            </a>
          ))}
        </div>
        <AllGuidesLink topic="parenting" />
      </div>
    </section>

    {/* ── FAQ ── */}
    <section id="faq" data-screen-label="FAQ" data-section="true" data-toc-section="true" style={{ background: '#FEFDFB', borderTop: '1px solid #E8E4DC' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '120px 24px' }}>
        <div data-reveal="true" style={{ marginBottom: '40px', maxWidth: '760px' }}>
          <div style={{ ...eyebrow, marginBottom: '18px' }}>Questions</div>
          <h2 style={{ ...h2Style, margin: 0 }}>Child custody in Melbourne, answered plainly.</h2>
        </div>
        <div style={{ maxWidth: '860px', borderTop: '1px solid #E8E4DC' }}>
          {faq.map((f) => {
            const hasLink = f.a.endsWith(COSTS_LINK);
            return (
              <details key={f.q} data-reveal="true" style={{ borderBottom: '1px solid #E8E4DC' }}>
                <summary style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', padding: '24px 0', fontSize: '18px', fontWeight: 600, color: '#1A2E40' }}>
                  {f.q}
                  <span data-faq-plus="true" aria-hidden="true" style={{ flex: 'none', fontSize: '22px', color: '#3A6D8C', transition: 'transform 200ms cubic-bezier(0.23,1,0.32,1)' }}>+</span>
                </summary>
                <p data-faq-answer="true" style={{ fontSize: '17px', lineHeight: 1.7, color: '#2C3E50', margin: '0 0 24px', maxWidth: '62ch' }}>
                  {hasLink ? <>{f.a.slice(0, -COSTS_LINK.length)}<a href="#book" data-pick-topic="fees" style={bold}>{COSTS_LINK}</a></> : f.a}
                </p>
              </details>
            );
          })}
        </div>
        <ReviewNote>LEGAL REVIEW · Tash: every answer, especially intervention orders and children (section 68R), the relocation answer, the 60I certificate types, children meeting judges, and the ICL duties. CHECK · Ben: the fees answer promises an estimate before work begins, as the Sydney page does. SEO · All 12 questions are in FAQPage schema, worded exactly as on the page.</ReviewNote>
      </div>
    </section>

    {/* ── Consultation CTA ── (the shared band: Melbourne office, topic pre-selected to parenting) */}
    <CtaBand office="melbourne" heading="Talk it through with our Melbourne team." lede={`A first conversation is confidential and does not commit you to anything. We will listen, explain where you stand, and help you think about what comes next for your children. Visit us at ${mel.streetShort}, Melbourne, or meet by video from anywhere in Victoria.`} topic="children" submitLabel="Book a consultation" />
    </>
  );
}
