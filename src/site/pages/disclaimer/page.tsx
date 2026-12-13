/**
 * Disclaimer: /disclaimer/ (new page, linked from every footer; D-36).
 *
 * Built in the generic inner-page template (D-22). The copy is Tash's (email "Website
 * feedback - Disclaimer page", 13 Dec 2026), which replaces the earlier draft.
 */
import type { PageModule } from '@/site/types';
import { url, type RouteKey } from '@/config/routes';
import { graph, webPageNode, breadcrumbNode } from '@/lib/schema';
import { PageHero, Breadcrumb, Body, type CrumbItem } from '@/components/InnerPage';
import { CtaBand } from '@/components/CtaBand';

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
      <PageHero eyebrow="Website disclaimer" title="Disclaimer" />
      <Breadcrumb trail={trail} />
      <Body>
        <h2 style={{ ...h2, marginTop: 0 }}>General information, not legal advice</h2>
        <p style={p}>The information provided on this website, including our guides, articles and frequently asked questions, is general in nature and is intended for informational purposes only. It does not constitute legal advice and is not a substitute for obtaining legal advice tailored to your individual circumstances.</p>
        <p style={p}>Family law matters are determined by reference to their particular facts and circumstances. We recommend obtaining independent legal advice before taking, or refraining from taking, any action in reliance on information contained on this website.</p>
        <p style={p}>While Nolan Family Law &amp; Mediation takes reasonable care in preparing the information published on this website, we do not warrant its accuracy, completeness or currency.</p>
        <p style={p}>To the extent permitted by law, Nolan Family Law &amp; Mediation excludes liability for loss or damage arising from the use of, or reliance upon, information contained on this website.</p>
        <p style={p}>Nothing in this disclaimer excludes, restricts or modifies any rights, remedies, liabilities or obligations that cannot lawfully be excluded, restricted or modified.</p>
        <p style={p}>Liability limited by a scheme approved under professional standards legislation.</p>

        <h2 style={h2}>Solicitor-client relationship</h2>
        <p style={p}>Accessing this website, submitting an enquiry or making initial contact with Nolan Family Law &amp; Mediation does not, of itself, establish a solicitor-client relationship.</p>
        <p style={p}>Before accepting an engagement, we undertake appropriate conflict of interest checks and confirm the terms upon which we are able to act for you.</p>
        <p style={p}>We handle enquiries in accordance with our applicable legal and professional obligations and our Privacy Policy. We recommend that you do not provide detailed confidential or sensitive information or documents until we have completed our conflict checks and confirmed that we are able to receive that information.</p>
        <p style={p}>Unless we have agreed to act on your behalf, you should not assume that we are taking any steps to protect your legal interests, comply with Court orders or meet applicable deadlines.</p>
        <p style={p}>If your matter is urgent or subject to a statutory time limit or Court deadline, you should seek legal advice promptly and not rely on submitting an online enquiry to protect your position.</p>

        <h2 style={h2}>Currency of information</h2>
        <p style={p}>Legislation, case law, Court rules and procedures may change from time to time.</p>
        <p style={p}>While we endeavour to maintain accurate and up-to-date information on this website, its content may not reflect the most recent legal developments or changes to applicable laws and procedures.</p>
        <p style={p}>Information relating to particular jurisdictions, including New South Wales and Victoria, may not apply in other jurisdictions.</p>

        <h2 style={h2}>Links to external websites</h2>
        <p style={p}>This website may contain links to third-party websites, including Courts, government agencies, professional organisations and support services.</p>
        <p style={p}>These links are provided for convenience and informational purposes only. Nolan Family Law &amp; Mediation does not control and, to the extent permitted by law, is not responsible for the content, accuracy, availability or privacy practices of external websites.</p>
        <p style={p}>The inclusion of a link does not necessarily constitute an endorsement of the third-party website, organisation or its services.</p>

        <h2 style={h2}>Contact and privacy</h2>
        <p style={p}>If you have any questions regarding this disclaimer, please <A to="contact">contact us</A>.</p>
        <p style={p}>Information about how we collect, use, store and disclose personal information is set out in our <A to="privacy">Privacy Policy</A>.</p>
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
      webPageNode(key, { title, description, dateModified: '2026-12-13' }),
      breadcrumbNode(key, ['home', key]),
    ),
  Content,
};
