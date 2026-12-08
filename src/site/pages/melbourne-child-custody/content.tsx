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
  { title: 'We have agreed, and want it to hold', body: 'Parenting plans and consent orders in Victoria.', href: '#agreeing' },
  { title: 'We cannot settle on the arrangements', body: 'Family dispute resolution, and what comes next.', href: '#fdr' },
  { title: "I am frightened for my safety or the children's", body: 'Information about family violence and parenting. If you are in danger now, call 000.', href: '#safety' },
  { title: 'One of us wants to move', body: 'Across Melbourne, interstate or overseas.', href: '#moving' },
  { title: 'There are orders already, and life has changed', body: 'When final orders can be looked at again.', href: '#changing' },
  { title: 'I am a grandparent or another carer', body: 'Who else can ask the court for parenting orders.', href: '#others' },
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
            Steady, practical help to settle where your children live and how they share their time.
          </p>
          <div data-reveal="true" style={{ display: 'flex', flexDirection: 'column', gap: '14px', margin: '0 0 38px', maxWidth: '56ch' }}>
            {[
              'When a relationship ends, the questions about the children tend to arrive first and stay longest. Where will they sleep on school nights? Who decides about the new school, the doctor, the holidays? What if the two of you simply see it differently?',
              'Left unsettled, those questions do not go away. Arrangements drift, small disagreements harden, and some families find a decision being made for them that neither parent would have chosen.',
              'There is a calmer way through. Our Melbourne office helps parents across Victoria understand how the law now works, reach arrangements that suit their children, and make those arrangements last.',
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
            {['Agreement first, court if needed', 'Parents, grandparents and carers', 'Bourke Street or by video'].map((t) => (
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
            <div id="quick-answer" style={{ ...eyebrow, marginBottom: '14px' }}>Quick answer</div>
          </div>
          <p style={{ fontSize: '17px', lineHeight: 1.7, color: '#2C3E50', margin: 0, maxWidth: '72ch', textWrap: 'pretty' }}>
            {'In Victoria, arrangements for children after separation fall under the federal Family Law Act 1975. The Act does not use the word "custody". It speaks of parental responsibility and of who a child lives with and spends time with. Every decision rests on the child\'s best interests, and since 6 May 2024 there has been no presumption of equal shared parental responsibility. Most parents settle arrangements themselves, in a parenting plan or in consent orders. Before applying to the court, families are generally expected to try family dispute resolution, unless there are concerns such as family violence, a risk of child abuse or genuine urgency.'}
          </p>
        </aside>
        <ReviewNote>LEGAL REVIEW · Tash: the whole box, especially the 6 May 2024 date and the section 60I exceptions in summary form.</ReviewNote>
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
          <h2 style={{ ...h2Style, margin: '0 0 20px', maxWidth: '24ch' }}>Where are you starting from?</h2>
          <p style={{ ...pStyle, margin: 0 }}>Pick the situation nearest to yours. Each card takes you to the part of the guide written for it.</p>
        </div>
        <div data-route-cards="6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '24px' }}>
          {ROUTES.map((r) => (
            <a key={r.href} href={r.href} data-card="true" data-reveal="true" style={cardStyle}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '22px', lineHeight: 1.3, color: '#1A2E40' }}>{r.title}</span>{' '}
              <span style={{ fontSize: '16px', lineHeight: 1.6, color: '#4A5A66' }}>{r.body}</span>{' '}
              <span data-arrow="true" style={arrow}>Read this part <span aria-hidden="true">→</span></span>
            </a>
          ))}
        </div>
        <ReviewNote>CHECK · Ben: card 3 wording. It names 000 only, as the Sydney card does; the support services sit in #safety.</ReviewNote>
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
          <GuideSection id="words" label="The words" title={'What does "child custody" mean now?'} first>
            <P>{'"Custody" is the word most people type into a search bar, and it is the word we use in our headings so you can find us. It has not been the language of Australian family law for many years, though, and knowing the words the court uses makes everything that follows easier to follow.'}</P>
            <P>The Family Law Act 1975 talks about parental responsibility, which is the authority to make the big, long-term decisions about a child: their schooling, their health, their religious and cultural upbringing, their name, and where they live if a move would make it much harder to see the other parent. Day-to-day decisions, such as what they eat for dinner or which friend they visit, sit with whichever parent they are with at the time.</P>
            <P>The rest is described in plainer terms. A parenting order can say who a child lives with, who they spend time with, and how they keep in touch with a parent or relative they are not with, by phone, video or otherwise. It can also deal with school holidays, special days and handovers.</P>
            <P>{"Because the Act is federal, these words and rules are the same in Victoria as everywhere else in Australia (Western Australia has its own system for children of parents who were never married). What is Victorian is everything around them: the Magistrates' Court and its intervention orders, the support services, and the Melbourne and Dandenong registries of the court."}</P>
            <ReviewNote>LEGAL REVIEW · Tash: the description of major long-term issues (section 4(1), including the relocation limb) and the day-to-day decision wording; the WA aside (keep or cut).</ReviewNote>
            <InShort>The law speaks of parental responsibility and of who a child lives with and spends time with, not custody. The rules are federal; the courts and services around them are Victorian.</InShort>
          </GuideSection>

          {/* ── How decisions are made ── */}
          <GuideSection id="decisions" label="How decisions are made" title="How are parenting decisions made since May 2024?">
            <P>Parenting law changed on 6 May 2024, when most of the Family Law Amendment Act 2023 came into force. If you read something about custody that was written before then, including some older pages on law firm websites, parts of it may no longer be right.</P>
            <P>{"The heart of it has not changed. In deciding what parenting orders to make, the court treats the child's best interests as the paramount consideration. What changed is how the court gets there. Section 60CC now asks it to weigh a shorter, clearer list:"}</P>
            <P>{"What arrangements would best promote the safety of the child, and of each person who cares for them. Any views the child has expressed. The child's developmental, psychological, emotional and cultural needs. The capacity of each person who has or would have parental responsibility to meet those needs. The benefit to the child of a relationship with each parent and with other people significant to them, where that is safe. And anything else relevant to the child's circumstances."}</P>
            <P>{"In weighing safety, the court must consider any history of family violence, abuse or neglect involving the child or a carer, and any family violence order. For an Aboriginal or Torres Strait Islander child, it must also consider the child's right to enjoy their culture and connection to family, community and Country."}</P>
            <P>{'Two older rules went in 2024. The presumption that parents should have equal shared parental responsibility was removed, and with it the rule that pushed the court to consider equal time, or "substantial and significant" time, whenever that presumption applied. Where parents share responsibility for a major decision, the Act now asks them to consult each other and make a genuine effort to agree.'}</P>
            <P>In practice, this means no arrangement is assumed at the start. Courts do not prefer mothers or fathers, and they do not begin from 50/50. Many families do share care equally, and it can work well, but it is one possible answer among several rather than a starting point.</P>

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
            <ReviewNote>{'LEGAL REVIEW · Tash: section 60CC(2), (2A) and (3) as paraphrased; the repeal of section 61DA and of section 65DAA; section 61CA consultation; the 6 May 2024 commencement and its application to proceedings already under way; "do not begin from 50/50".'}</ReviewNote>
            <InShort>{"The child's best interests are paramount. Since 6 May 2024 the court weighs a shorter list led by safety, with no presumption of equal shared responsibility and no starting point of equal time."}</InShort>
          </GuideSection>

          {/* ── Agreeing without court ── */}
          <GuideSection id="agreeing" label="Agreeing without court" title="Can we agree on arrangements without going to court?">
            <P>Yes, and most separated parents in Victoria do. There are two ways to write an agreement down, and the difference between them matters.</P>
            <P>A <strong>parenting plan</strong> is a written agreement between the two of you. Under section 63C of the Act it must be in writing, dated, signed by both parents, and made free from any threat, duress or coercion. {"It can cover almost anything about the children's care, and it is easy to change: you simply make a new plan. It is not legally enforceable, so if one parent stops following it, the other cannot ask the court to make them. If parenting orders are made later, the court will have regard to your most recent plan where that is in the child's best interests, and a later plan can also vary how existing orders work between you."}</P>
            <P><strong>Consent orders</strong> {"are your agreement approved by the Federal Circuit and Family Court of Australia. You file an application with the proposed orders, and a registrar or judge checks that they are in the children's best interests before making them. There is no hearing and no need to go to court in person. Once made, they are binding, and the court can act if they are not followed."}</P>
            <P>Which suits you depends on your circumstances. A plan can work well for parents who communicate easily and expect things to change, for example while children are very young. Orders tend to suit parents who want certainty, who expect a move or a new partner on the horizon, or who have found that informal arrangements do not hold. Some families start with a plan and turn it into orders later.</P>
            <P>If you want help reaching an agreement in the first place, our Melbourne office offers <a href={url('melbourneMediation')} style={bold}>family law mediation in Melbourne</a>, in person on Bourke Street or by video.</P>
            <ReviewNote>{'LEGAL REVIEW · Tash: section 63C(1) and (1A); section 65DAB (regard to the most recent plan); section 64D (orders subject to later plans, and the exceptions); consent orders approved by a registrar or judge "on the papers"; whether to add "Application for Consent Orders" by name.'}</ReviewNote>
            <InShort>A parenting plan is a signed, flexible agreement that cannot be enforced. Consent orders are your agreement approved by the court, without a hearing, and are binding.</InShort>
          </GuideSection>

          {/* ── Family dispute resolution ── */}
          <GuideSection id="fdr" label="Family dispute resolution" title="Do we have to try family dispute resolution first?">
            <P>{"Usually, yes. Before the court will hear an application for parenting orders, the person applying generally has to file a certificate from an accredited family dispute resolution practitioner under section 60I of the Act. Family dispute resolution, often called FDR, is mediation with a practitioner accredited by the Attorney-General's Department, who helps parents talk through the arrangements without taking sides."}</P>
            <P>The practitioner can issue a certificate in a few situations: when you have both made a genuine effort, whether or not you agreed; when one of you did not attend or did not make a genuine effort; or when the practitioner decides FDR is not appropriate, for example because of family violence or safety concerns. A certificate is generally relied on within 12 months of the FDR.</P>
            <P>{"Some applications can go ahead without one. The exceptions in section 60I(9) include applications for consent orders, applications in response to someone else's, cases where there are reasonable grounds to believe there has been or is a risk of family violence or child abuse, matters of genuine urgency, situations where someone cannot take part effectively (because of incapacity, distance from services or another reason), and some applications about a recent order that has been seriously disregarded. The court decides whether an exception applies, not the practitioner."}</P>
            <P>In Victoria, you can find accredited practitioners in several places. Family Relationship Centres offer FDR with free intake and individual sessions; the Family Relationship Advice Line on <a href="tel:1800050321" style={bold}>1800 050 321</a> {"can point you to the nearest one. Victoria Legal Aid runs its own family dispute resolution service, and private practitioners are listed on the Attorney-General's Department's Family Dispute Resolution Register, where you can also check that someone is accredited."}</P>
            <P>Not every mediator can issue a section 60I certificate. Our Melbourne office offers <a href={url('melbourneMediation')} style={bold}>mediation</a>, and we will explain at the start what any process can and cannot provide.</P>
            <ReviewNote>{"LEGAL REVIEW · Tash: the three kinds of certificate (section 60I(8)); the 12 month validity wording; the section 60I(9) exceptions as summarised, including 60I(9)(a) consent orders and responses, and the contravention limb; Victoria Legal Aid's FDR service name; FRC free and low-cost wording. D-13 and Q-11: no claim that the Melbourne office issues certificates, and no Melbourne mediator named."}</ReviewNote>
            <InShort>Before applying for parenting orders you generally need a section 60I certificate from an accredited FDR practitioner. The exceptions include family violence, child abuse, urgency and an inability to take part.</InShort>
          </GuideSection>

          <MidPrompt office="melbourne" img={images.anastasia} objectPosition="50% 12%" heading="Not sure which of this applies to your family?" text="A first conversation with our Melbourne team is confidential, and you do not need to have anything decided." cta="Talk to us" topic="children" />

          {/* ── Family violence ── */}
          <GuideSection id="safety" label="Family violence" title="What happens with parenting if there has been family violence?">
            <div data-reveal="true" style={{ maxWidth: '720px', margin: '0 0 28px', padding: '26px 30px', background: '#FEFDFB', border: '1px solid #3A6D8C', borderRadius: '3px' }}>
              <p style={{ fontSize: '17px', lineHeight: 1.65, color: '#2C3E50', margin: 0, maxWidth: '60ch', textWrap: 'pretty' }}>
                {'If you are reading this because home does not feel safe, please know that the law puts safety first, and that you do not have to work any of this out on your own. If you or your children are in danger right now, call '}
                <a href="tel:000" style={bold}>000</a>.
              </p>
            </div>
            <P>{"In Victoria, family violence intervention orders are made by the Magistrates' Court of Victoria under the Family Violence Protection Act 2008. They are separate from parenting orders, which are made under the federal Family Law Act, and the two systems are designed to work together."}</P>
            <P>{"When the Magistrates' Court makes or changes an intervention order and there is a parenting order in place, section 68R of the Family Law Act allows the magistrate to revive, vary, discharge or suspend the parenting order, so far as it deals with a child spending time with someone, so that the two orders do not pull in different directions. Victorian law asks the magistrate to look at whether this is needed and to explain the effect of what they decide. In the other direction, a family law court making a parenting order must consider any family violence order, and must explain any inconsistency between them."}</P>
            <P>An intervention order does not, on its own, decide where children live or how much time they spend with each parent, and a person named in one can still apply for parenting orders. The history behind it, and any risk to the children, will be part of what the court weighs. Family violence and risk to a child are also among the reasons family dispute resolution may be unsuitable or not required.</P>
            <P>{"Support is available across Victoria, whatever you decide to do. Safe Steps is Victoria's family violence response centre, open all hours, every day, on "}<a href="tel:1800015188" style={bold}>1800 015 188</a>. The Orange Door connects adults, children and families with family violence support, family services and other help in your area. 1800RESPECT, on <a href="tel:1800737732" style={bold}>1800 737 732</a>, offers confidential counselling and referral nationally.</P>
            <P>We can talk with you about how the law applies to your situation, at a pace that suits you, by phone, video or in person.</P>
            <ReviewNote>{'LEGAL REVIEW · Tash: section 68R (limited to "spend time" aspects; section 68R(3) on new material for final intervention orders; section 68T for interim orders); the Family Violence Protection Act 2008 duties on magistrates (sections 90 and 91, and the Royal Commission recommendations that amended them); sections 60CC(2A), 60CF (informing the court of a family violence order) and 68P; "a person named in one can still apply". This section is informational only and suggests no course of action. Service numbers checked 2 Dec 2026 against vic.gov.au and the services\' own sites.'}</ReviewNote>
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
          <GuideSection id="moving" label="Moving" title="Can I move with the children, across Melbourne, interstate or overseas?">
            <P>{"Moving with children to another suburb, state or country is called relocation. The Family Law Act has no separate set of relocation rules: a proposed move is decided like any other parenting question, on the child's best interests, looking at the reasons for the move, what it would mean for the child's relationship with the other parent, and whether time with them could realistically continue."}</P>
            <P>A move to the other side of Melbourne can matter as much as a move interstate if it means a new school or a two-hour round trip every changeover. Moving from Melbourne to Sydney, or the other way, is something we help families with often, as we have offices in both cities. The practical questions are the same: how school holidays would be shared, who travels, who pays for it, and how the children stay close to the parent who is further away.</P>
            <P>If there are parenting orders in place, moving in a way that stops them being followed is a breach of those orders. If there are no orders, a parent who moves without agreement can still be asked by the court to bring the children back. Agreement in writing, or orders, should come first.</P>
            <P>{"Overseas moves and travel carry extra rules. Once parenting orders are in place, or proceedings for them have started, taking a child out of Australia without the written consent of the others involved or a court order can be a criminal offence. A court can also order that a child's name be placed on the Australian Federal Police's Family Law Watchlist, which operates at international airports and seaports."}</P>
            <ReviewNote>{'LEGAL REVIEW · Tash: "no separate relocation rules" (best interests, section 60CC; the major long-term issues definition); "can be asked by the court to bring the children back"; sections 65Y and 65Z (offences, written consent, the effect of pending proceedings); Family Law Watchlist wording (AFP). CHECK · Ben: "something we help families with often" as a firm claim for Melbourne to Sydney moves. Delete if Chad cannot confirm.'}</ReviewNote>
            <InShort>{"A move is decided on the child's best interests, like any other parenting question. Get agreement in writing or orders first, and take particular care with overseas travel."}</InShort>
          </GuideSection>

          {/* ── Children's voices ── */}
          <GuideSection id="voices" label="Children's voices" title={"How are children's views heard?"}>
            <P>Children are not asked to choose between their parents, and in parenting cases they are not usually brought before a judge. The law still wants to know what they think and feel, and it has careful ways of finding out.</P>
            <P>{"A family report is prepared by a family consultant, often a Court Child Expert who is a social worker or psychologist. The consultant meets each parent and the children, usually seeing the children apart from the adults, and reports to the court on the children's experiences, their wishes and views, and any risks to them."}</P>
            <P>{"In some cases the court appoints an Independent Children's Lawyer. That lawyer does not act for either parent, and does not simply repeat what a child says. Their role is to work out and put forward what is best for the child. Since May 2024, an Independent Children's Lawyer must meet a child aged five or over and give them a chance to express their views, unless the child does not want to, or there are exceptional circumstances."}</P>
            <P>{"How much weight a child's views carry depends on their age and maturity. A thoughtful 15 year old's views will usually count for more than a six year old's, but the court decides on best interests, not on preference alone. Parents are asked not to coach children or tell them what to say."}</P>
            <ReviewNote>{'LEGAL REVIEW · Tash: family report and Court Child Expert description (fcfcoa.gov.au Family Reports FAQs); section 68LA(5A) and the exceptions; "not usually brought before a judge"; weight of views.'}</ReviewNote>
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
            <P>Child support is separate from parenting arrangements. It is assessed and, if you choose, collected by Services Australia under its own law, and the number of nights the children spend in each home can affect the assessment. We can talk with you about how the two fit together.</P>
            <ReviewNote>{'LEGAL REVIEW · Tash: "percentage of care" link stated without figures (D-02).'}</ReviewNote>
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
        <div data-reveal="true" style={{ display: 'grid', gridTemplateColumns: '72px minmax(0,1fr)', gap: '22px', alignItems: 'center', maxWidth: '860px', marginTop: '20px', padding: '24px 34px', background: '#FEFDFB', border: '1px solid #E8E4DC', borderRadius: '3px' }}>
          <img src={images.tashSmall.src} width={images.tashSmall.width} height={images.tashSmall.height} alt="Tash Nolan, Principal" loading="lazy" style={{ display: 'block', width: '72px', height: '72px', borderRadius: '3px', objectFit: 'cover', objectPosition: '50% 15%', background: '#DCE9F0' }} decoding="async" />
          <p style={{ fontSize: '16px', lineHeight: 1.65, color: '#2C3E50', margin: 0 }}>
            <a href={url('profile:tash-nolan')} style={bold}>Tash Nolan, Principal</a><br />
            {"Reviewed this page. Doyle's Guide has recognised the firm every year since 2023."}
          </p>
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
            ['Family law mediation in Melbourne', url('melbourneMediation')],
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
