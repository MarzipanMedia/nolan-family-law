/**
 * Disclaimer: /disclaimer/ (new page, linked from every footer; D-36).
 *
 * Built in the generic inner-page template (D-22). New copy (Ben to approve), built on the
 * footer note in PageShell ("general information about family law… not legal advice") and the
 * Disclaimer paragraphs of the privacy policy carried over from WordPress. Tash reviews the
 * whole page before launch.
 */
import type { PageModule } from '@/site/types';
import { url, type RouteKey } from '@/config/routes';
import { graph, webPageNode, breadcrumbNode } from '@/lib/schema';
import { PageHero, Breadcrumb, Body, type CrumbItem } from '@/components/InnerPage';
import { CtaBand } from '@/components/CtaBand';
import { ReviewNote } from '@/components/ReviewNote';

const title = 'Disclaimer | Nolan Family Law & Mediation';
const description = 'General information about family law, not legal advice. Using this site or sending an enquiry does not make you our client. Read our full disclaimer.';
const trail: CrumbItem[] = [{ key: 'home' }, { key: 'disclaimer' }];

const h2 = { fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(28px, 3.4vw, 38px)', lineHeight: 1.2, color: '#1A2E40', margin: '56px 0 20px', maxWidth: '26ch', textWrap: 'pretty' } as const;
const p = { fontSize: '18px', lineHeight: 1.7, color: '#2C3E50', maxWidth: '62ch', margin: '0 0 18px', textWrap: 'pretty' } as const;
const bold = { fontWeight: 600 } as const;
const A = ({ to, children }: { to: RouteKey; children: string }) => <a href={url(to)} style={bold}>{children}</a>;

function Content() {
  return (
    <>
      <PageHero eyebrow="Disclaimer" title="Disclaimer" lede="This website is general information about family law. It is not legal advice, and it does not take account of your circumstances." />
      <Breadcrumb trail={trail} />
      <Body>
        <ReviewNote>LEGAL REVIEW · Tash: the whole page, please, including whether anything a disclaimer should say is missing. BEN: new copy, draft for your approval. It builds on the footer note and the Disclaimer paragraphs of the current privacy policy.</ReviewNote>

        <h2 style={{ ...h2, marginTop: 0 }}>General information, not legal advice</h2>
        <p style={p}>Family law turns on the facts of each family. The guides, articles and answers on this website explain how the law generally works, but they cannot tell you how it applies to you. Before you act, or decide not to act, on anything you read here, please get advice about your own situation.</p>
        <p style={p}>To the extent permitted by law, Nolan Family Law &amp; Mediation is not liable for any loss or damage that may arise from relying on the information on this website. Liability is limited by a scheme approved under Professional Standards Legislation.</p>

        <h2 style={h2}>Using this website does not make you our client</h2>
        <p style={p}>Reading this website, calling us or sending an enquiry does not create a solicitor-client relationship. We act for someone only once we have checked that we are able to, through a conflict check, and have confirmed that we will act for them.</p>
        <p style={p}>We treat every enquiry confidentially, but until we have confirmed that we can act for you, please share only what you are comfortable with. If you are facing a deadline, such as a court date or a time limit for applying to the court, please call us rather than waiting for a reply to an enquiry.</p>

        <h2 style={h2}>Information current when written</h2>
        <p style={p}>Family law changes. The Family Law Act was amended in important ways in May 2024 and again in June 2025, and court rules and procedures change from time to time. Each page reflects the law as we understood it when it was written or last reviewed, and some of it may have changed since.</p>

        <h2 style={h2}>Links to other websites</h2>
        <p style={p}>Some pages link to other websites, such as the courts, government services and support organisations. We include them because they may help, but we do not control them and are not responsible for their content, accuracy or availability. A link is not an endorsement.</p>

        <h2 style={h2}>Questions</h2>
        <p style={p}>If you have a question about this disclaimer, please <A to="contact">contact us</A>. How we handle the information you give us is explained in our <A to="privacy">privacy policy</A>.</p>
      </Body>
      <CtaBand office="sydney" bothOffices />
    </>
  );
}

export const disclaimer: PageModule = {
  title,
  description,
  schema: (key) =>
    graph(
      webPageNode(key, { title, description, dateModified: '2026-12-08' }),
      breadcrumbNode(key, ['home', key]),
    ),
  Content,
};
