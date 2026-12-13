/**
 * Privacy Policy: /privacy-policy/ (same URL as the live site, KEEP in REDIRECT-MAP.csv;
 * linked from every footer).
 *
 * Built in the generic inner-page template (D-22), in the same style as the Disclaimer page.
 * The copy is Tash's (email "Website feedback - Disclaimer page", 13 Dec 2026) and replaces the
 * policy carried over from WordPress. Office addresses and phone numbers come from the office
 * config. The Privacy Officer email is the firm's general inbox (firmEmail), as Ben confirmed on 14 Dec 2026.
 */
import type { ReactNode } from 'react';
import type { PageModule } from '@/site/types';
import { url, type RouteKey } from '@/config/routes';
import { offices, firmEmail, type OfficeKey } from '@/config/offices';
import { graph, webPageNode, breadcrumbNode } from '@/lib/schema';
import { PageHero, Breadcrumb, Body, type CrumbItem } from '@/components/InnerPage';
import { CtaBand } from '@/components/CtaBand';
import { PhoneLink } from '@/components/PhoneLink';

const title = 'Privacy Policy | Nolan Family Law & Mediation';
const description = 'How Nolan Family Law & Mediation collects, holds, uses, discloses and protects your personal information in our Sydney and Melbourne practices.';
const trail: CrumbItem[] = [{ key: 'home' }, { key: 'privacy' }];

const h2 = { fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(28px, 3.4vw, 38px)', lineHeight: 1.2, color: '#1A2E40', margin: '56px 0 20px', maxWidth: '26ch', textWrap: 'pretty' } as const;
const p = { fontSize: '18px', lineHeight: 1.7, color: '#2C3E50', maxWidth: '62ch', margin: '0 0 18px', textWrap: 'pretty' } as const;
const ul = { fontSize: '18px', lineHeight: 1.7, color: '#2C3E50', maxWidth: '62ch', margin: '0 0 18px', paddingLeft: '1.3em' } as const;
const li = { margin: '0 0 6px', textWrap: 'pretty' } as const;
const block = { ...p, margin: '0 0 22px' } as const;
const bold = { fontWeight: 600 } as const;
const A = ({ to, children }: { to: RouteKey; children: string }) => <a href={url(to)} style={bold}>{children}</a>;
const List = ({ items }: { items: string[] }) => <ul style={ul}>{items.map((t) => <li key={t} style={li}>{t}</li>)}</ul>;
const H2 = ({ children, first }: { children: ReactNode; first?: boolean }) => <h2 style={first ? { ...h2, marginTop: 0 } : h2}>{children}</h2>;

function Office({ office }: { office: OfficeKey }) {
  const o = offices[office];
  return (
    <p style={block}>
      <span style={bold}>{o.city} office</span><br />
      {o.addressDisplay}<br />
      Telephone: <PhoneLink office={office} location="body" position="body" style={bold} />
    </p>
  );
}

function Content() {
  return (
    <>
      <PageHero eyebrow="Nolan Family Law & Mediation" title="Privacy Policy" />
      <Breadcrumb trail={trail} />
      <Body>
        <H2 first>1. Our commitment to your privacy</H2>
        <p style={p}>At Nolan Family Law &amp; Mediation, we recognise that the information you share with us is often highly personal and sensitive. We understand the importance of protecting your privacy and treating your information with discretion, respect and care.</p>
        <p style={p}>This Privacy Policy explains how we collect, hold, use, disclose and protect personal information in connection with our legal and mediation services, our website and our broader business activities.</p>
        <p style={p}>This policy applies to both our Sydney and Melbourne practices.</p>
        <p style={p}>We are committed to handling personal information in accordance with applicable privacy legislation, including the Privacy Act 1988 (Cth) and the Australian Privacy Principles, where applicable, together with our professional and legal obligations concerning confidentiality and legal professional privilege.</p>

        <H2>2. What personal information do we collect?</H2>
        <p style={p}>The personal information we collect will depend on the nature of your dealings with us and the services we provide.</p>
        <p style={p}>We may collect and hold information including:</p>
        <List items={[
          'Your name, date of birth and contact details.',
          'Residential, postal and email addresses.',
          'Identification documents and information required to verify your identity.',
          'Relationship, marital and family circumstances.',
          'Information concerning your children and other family members.',
          'Employment, income and financial information.',
          'Details of assets, liabilities, superannuation, businesses, companies and trusts.',
          'Banking, taxation and other financial records.',
          'Information concerning legal proceedings, disputes and existing legal arrangements.',
          'Correspondence, instructions and documents provided in connection with your matter.',
          'Billing and payment information.',
          'Information relating to your use of our website and electronic communications.',
        ]} />
        <p style={p}>Given the nature of family law, we may also collect sensitive information, including information concerning physical and mental health, family violence, criminal history, racial or ethnic origin, religious beliefs and sexual orientation.</p>
        <p style={p}>We collect sensitive information where it is reasonably necessary for our services or functions and with consent, unless collection without consent is otherwise permitted or required by law.</p>
        <p style={p}>In providing legal or mediation services, we may also receive personal information about individuals who are not our clients, including former partners, children, family members, witnesses and other parties involved in a matter.</p>

        <H2>3. How do we collect personal information?</H2>
        <p style={p}>Where reasonable and practicable, we collect personal information directly from you.</p>
        <p style={p}>Information may be collected through:</p>
        <List items={[
          'Telephone, email and website enquiries.',
          'Initial consultations and subsequent conferences.',
          'Client engagement and identification processes.',
          'Documents, correspondence and instructions you provide.',
          'Financial disclosure and other information exchanged during legal proceedings.',
          'Mediation and dispute resolution processes.',
          'Electronic communications and online meetings.',
          'Your interactions with our website.',
        ]} />
        <p style={p}>We may also obtain information from third parties where appropriate, including:</p>
        <List items={[
          'Other legal practitioners and parties to legal proceedings.',
          'Courts, tribunals and government agencies.',
          'Accountants, financial advisers and other professional advisers.',
          'Banks, financial institutions and superannuation funds.',
          'Valuers, medical practitioners and other experts.',
          'Publicly available records and registers.',
          'Individuals authorised to provide information on your behalf.',
        ]} />
        <p style={p}>Where practicable and lawful, you may make a general enquiry without identifying yourself. However, we will ordinarily require identifying information to undertake conflict checks, verify your identity and provide legal or mediation services.</p>
        <p style={p}>If you choose not to provide information that is reasonably necessary, we may be unable to assist you or provide the services you require.</p>

        <H2>4. How do we use personal information?</H2>
        <p style={p}>We collect, hold and use personal information for purposes connected with our legal and mediation services and the operation of our practice.</p>
        <p style={p}>These purposes may include:</p>
        <List items={[
          'Responding to enquiries and arranging consultations.',
          'Conducting conflict of interest checks.',
          'Verifying identities and complying with applicable legal and regulatory requirements.',
          'Assessing whether we are able to accept an engagement.',
          'Providing legal advice, representation and mediation services.',
          'Preparing legal documents, correspondence and Court applications.',
          'Conducting negotiations and assisting with dispute resolution.',
          'Communicating with clients, other legal practitioners and relevant third parties.',
          'Managing client files, billing, payments and trust accounting.',
          'Complying with Court orders and professional obligations.',
          'Managing complaints, legal claims and professional indemnity matters.',
          'Maintaining the security and effective operation of our systems.',
          'Improving our services and website.',
          'Providing relevant legal updates, firm news and information about our services, where permitted.',
        ]} />
        <p style={p}>We will not use or disclose personal information for unrelated purposes unless you have consented or the use or disclosure is otherwise permitted or required by law.</p>

        <H2>5. Who may we disclose personal information to?</H2>
        <p style={p}>We treat personal information with care and disclose it only where appropriate in connection with our services, with consent or as otherwise permitted or required by law.</p>
        <p style={p}>Depending on your matter, personal information may be disclosed to:</p>
        <List items={[
          'Our lawyers, employees and authorised personnel across our Sydney and Melbourne practices.',
          'Barristers and other legal practitioners.',
          'Courts, tribunals and government agencies.',
          'Other parties to legal proceedings and their legal representatives.',
          'Mediators and family dispute resolution practitioners.',
          'Accountants, financial advisers, valuers and other professional advisers.',
          'Medical practitioners, psychologists, family report writers and other experts.',
          'Banks, financial institutions and superannuation trustees.',
          'Conveyancers and other professionals assisting with the implementation of settlements.',
          'Professional indemnity insurers and relevant regulatory or professional bodies.',
          'Technology providers, practice management providers, cloud storage providers and other service providers assisting with the operation of our practice.',
        ]} />
        <p style={p}>We take reasonable steps to ensure that service providers handling personal information on our behalf are subject to appropriate confidentiality, privacy and security requirements.</p>
        <p style={p}>We do not sell personal information.</p>

        <H2>6. Confidentiality and legal professional privilege</H2>
        <p style={p}>As a law firm, we are subject to professional obligations concerning the confidentiality of client information.</p>
        <p style={p}>Information provided to us in connection with legal services is handled in accordance with those obligations and applicable law.</p>
        <p style={p}>Certain communications and documents may also be protected by legal professional privilege. Nothing in this Privacy Policy is intended to waive legal professional privilege or authorise disclosure contrary to our professional obligations.</p>
        <p style={p}>Where we provide independent mediation services, information is also handled in accordance with the applicable mediation agreement, confidentiality obligations and relevant legislation.</p>
        <p style={p}>Confidentiality may be subject to exceptions where disclosure is authorised by the relevant person, permitted under applicable professional obligations or required by law.</p>

        <H2>7. Prospective clients and initial enquiries</H2>
        <p style={p}>Making an enquiry or contacting Nolan Family Law &amp; Mediation does not, of itself, establish a solicitor-client relationship.</p>
        <p style={p}>Before accepting an engagement, we undertake appropriate conflict of interest checks and confirm whether we are able to act for you.</p>
        <p style={p}>To assist us in protecting your privacy and complying with our professional obligations, we recommend that you do not provide detailed confidential or sensitive information or documents until we have completed our conflict checks and confirmed that we are able to receive that information.</p>
        <p style={p}>Information obtained during preliminary enquiries may be retained for legitimate purposes, including maintaining appropriate conflict of interest records and complying with our professional obligations.</p>

        <H2>8. Information concerning children and other individuals</H2>
        <p style={p}>Family law matters frequently involve personal and sensitive information about children and other individuals who are not directly engaging our services.</p>
        <p style={p}>We recognise the particular importance of protecting children&apos;s privacy and handle their information with appropriate care, having regard to the nature of the matter, applicable law and our professional obligations.</p>
        <p style={p}>Where you provide personal information about another individual, we ask that you do so only where you are authorised or otherwise lawfully entitled to provide that information.</p>

        <H2>9. How do we protect and retain personal information?</H2>
        <p style={p}>We take reasonable steps to protect personal information from misuse, interference, loss and unauthorised access, modification or disclosure.</p>
        <p style={p}>Personal information may be held in electronic and physical records, including within our practice management systems, document management systems, email systems and secure storage facilities.</p>
        <p style={p}>We maintain administrative, physical and technological safeguards appropriate to the nature and sensitivity of the information we hold.</p>
        <p style={p}>We retain personal information for as long as reasonably necessary to provide our services, comply with legal and professional obligations, maintain appropriate business records and manage potential legal claims.</p>
        <p style={p}>Where personal information is no longer required, we take reasonable steps to securely destroy or de-identify it, unless retention is required or otherwise permitted by law.</p>
        <p style={p}>If a data breach occurs, we will assess and respond to it in accordance with applicable legal and regulatory requirements, including any applicable notification obligations.</p>

        <H2>10. Technology and artificial intelligence</H2>
        <p style={p}>We may use approved technology and software to support the delivery of legal services, practice administration, document management and communication.</p>
        <p style={p}>Where artificial intelligence or other automated tools are used, their use is subject to our internal policies, professional obligations and applicable privacy and confidentiality requirements.</p>
        <p style={p}>Our lawyers remain responsible for the legal advice and services we provide. Technology is used to support, rather than replace, professional legal judgement.</p>
        <p style={p}>We take reasonable steps to ensure that personal and confidential information is protected when using technology and that information is not disclosed to unauthorised systems or service providers.</p>

        <H2>11. Overseas storage and disclosure</H2>
        <p style={p}>Some technology and service providers may store, process or access information outside Australia.</p>
        <p style={p}>Personal information may also need to be disclosed to overseas recipients in connection with matters involving international assets, overseas legal proceedings, foreign legal advisers or other international considerations.</p>
        <p style={p}>Where personal information is disclosed overseas, we take reasonable steps to protect that information in accordance with applicable privacy legislation and our professional obligations.</p>

        <H2>12. Website, cookies and analytics</H2>
        <p style={p}>When you visit our website, certain information may be collected automatically, including:</p>
        <List items={[
          'Your internet protocol (IP) address.',
          'Browser and device information.',
          'Pages visited and time spent on our website.',
          'The date and time of your visit.',
          'Referring websites and general information about how you access our website.',
        ]} />
        <p style={p}>Our website may use cookies and similar technologies to support its functionality, understand website usage and improve the experience of visitors.</p>
        <p style={p}>Where website analytics or advertising technologies are used, information may be processed by third-party service providers in accordance with their applicable privacy policies.</p>
        <p style={p}>You can manage or disable cookies through your browser settings, although doing so may affect certain website functions.</p>
        <p style={p}>Our website may contain links to external websites. We are not responsible for the privacy practices of those websites and recommend reviewing their privacy policies before providing personal information.</p>

        <H2>13. Marketing communications</H2>
        <p style={p}>We may occasionally provide information about our services, legal developments, articles, events or firm news where you have consented or where otherwise permitted by law.</p>
        <p style={p}>You may opt out of receiving marketing communications at any time by using the unsubscribe facility provided or by contacting us directly.</p>
        <p style={p}>Opting out of marketing communications will not affect communications necessary for the provision of legal services or the administration of your matter.</p>

        <H2>14. Accessing and correcting your personal information</H2>
        <p style={p}>You may request access to personal information we hold about you or request that inaccurate, incomplete or outdated information be corrected.</p>
        <p style={p}>Requests can be made by contacting our Privacy Officer using the details below.</p>
        <p style={p}>We may need to verify your identity before providing access to personal information.</p>
        <p style={p}>Access may be restricted in certain circumstances, including where providing access would:</p>
        <List items={[
          'Unreasonably affect the privacy of another individual.',
          'Disclose information protected by legal professional privilege or confidentiality obligations.',
          'Prejudice legal proceedings or other lawful processes.',
          'Otherwise be inconsistent with applicable law.',
        ]} />
        <p style={p}>We will respond to requests within a reasonable period and in accordance with applicable legal requirements.</p>
        <p style={p}>Where access or correction is refused, we will provide reasons and information about available complaint mechanisms where required by law.</p>

        <H2>15. Privacy enquiries and complaints</H2>
        <p style={p}>If you have a question or concern about how we have handled your personal information, or believe that your privacy has been compromised, we encourage you to contact our Privacy Officer.</p>
        <p style={p}>We take privacy concerns seriously and will assess your complaint, investigate the circumstances where appropriate and seek to provide a response within a reasonable period.</p>
        <p style={p}>If you are not satisfied with our response, you may be able to lodge a complaint with the Office of the Australian Information Commissioner, where applicable.</p>
        <p style={block}>
          <span style={bold}>Office of the Australian Information Commissioner</span><br />
          Telephone: 1300 363 992<br />
          Website: <a href="https://www.oaic.gov.au/" target="_blank" rel="noopener" style={bold}>www.oaic.gov.au</a>
        </p>
        <p style={p}>Complaints concerning the professional conduct of a legal practitioner may also be referred to the relevant legal services regulator in New South Wales or Victoria.</p>

        <H2>16. Contact us</H2>
        <p style={p}>If you have any questions about this Privacy Policy, wish to access or correct your personal information, or would like to raise a privacy concern, please contact:</p>
        <p style={block}>
          <span style={bold}>Privacy Officer</span><br />
          Nolan Family Law &amp; Mediation<br />
          Email: <a href={`mailto:${firmEmail}`} style={bold}>{firmEmail}</a>
        </p>
        <Office office="sydney" />
        <Office office="melbourne" />
        <p style={p}>You may also contact us through our <A to="contact">website enquiry form</A>.</p>

        <H2>17. Changes to this Privacy Policy</H2>
        <p style={p}>We may update this Privacy Policy from time to time to reflect changes to our practices, technology, services or legal obligations.</p>
        <p style={p}>The current version of this Privacy Policy will be available on our website. A copy can also be provided free of charge upon request.</p>
        <p style={p}>Last updated: December 2026</p>
      </Body>
      <CtaBand office="sydney" bothOffices />
    </>
  );
}

export const privacy: PageModule = {
  title,
  description,
  schema: (key) =>
    graph(
      webPageNode(key, { title, description, dateModified: '2026-12-13' }),
      breadcrumbNode(key, ['home', key]),
    ),
  Content,
};
