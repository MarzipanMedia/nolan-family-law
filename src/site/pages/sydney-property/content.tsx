/**
 * Page sections for "sydney-property", converted from export/property-settlement-sydney.html
 * by tools/convert-prototype.mjs and then maintained by hand. The copy is the approved copy:
 * change wording only with Ben's sign-off. URLs come from the routes file and office details
 * from the office config, never from this file.
 */
import type { ReactNode } from 'react';
import { url } from '@/config/routes';
import { offices } from '@/config/offices';
import { PhoneLink } from '@/components/PhoneLink';
import { ReviewNote } from '@/components/ReviewNote';
import { EnquiryForm } from '@/components/EnquiryForm';
import { faqItems } from './faq';
import { AllGuidesLink } from '@/components/RelatedGuides';

// Shared styles for the guide sections, so Tash's 13 Dec copy (lists, sub-headings) matches the
// page's existing paragraphs, sub-headings and "In short" boxes exactly (as on the Melbourne page).
const pStyle = { fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" } as const;
const P = ({ children, last, gap }: { children: ReactNode; last?: boolean; gap?: boolean }) => (
  <p data-reveal="true" style={last ? { ...pStyle, margin: "0" } : gap ? { ...pStyle, margin: "0 0 28px" } : pStyle}>{children}</p>
);
const H3 = ({ children }: { children: ReactNode }) => (
  <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>{children}</h3>
);
const B = ({ children }: { children: ReactNode }) => <span style={{ fontWeight: "600", color: "#1A2E40" }}>{children}</span>;
function List({ items }: { items: ReactNode[] }) {
  return (
    <ul data-reveal="true" style={{ ...pStyle, paddingLeft: "1.3em" }}>
      {items.map((item, i) => <li key={i} style={{ margin: "0 0 8px" }}>{item}</li>)}
    </ul>
  );
}
function InShort({ children }: { children: ReactNode }) {
  return (
    <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
      <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
        {"In short"}
      </div>
      <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
        {children}
      </p>
    </div>
  );
}
const h2Style = { fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" } as const;
const cardP = { fontSize: "16.5px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 12px", maxWidth: "60ch" } as const;
const cardList = { fontSize: "16.5px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 12px", paddingLeft: "1.2em", maxWidth: "60ch" } as const;
const CHANGED = "CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Property settlement lawyers in Sydney\"), applied 13 Dec.";

// Tash (13 Dec): "break up the detail ... and include a table like the below that can be expanded upon".
// Four cards from her screenshot; each opens to show her full copy for that stage.
const considerations: Array<{ n: string; title: string; text: string; stage: string; body: ReactNode }> = [
  {
    n: "01", title: "Assets and liabilities", text: "Identifying and valuing property, superannuation, business interests and liabilities.",
    stage: "Identifying and valuing assets and liabilities",
    body: (
      <>
        <p style={cardP}>{"The first consideration is establishing a comprehensive understanding of your financial position."}</p>
        <p style={cardP}>{"This involves identifying and valuing the parties' assets, liabilities and superannuation interests, including property held individually or jointly."}</p>
        <p style={{ ...cardP, margin: "0" }}>{"Where more complex financial arrangements are involved, expert valuations may be required for businesses, professional practices, company interests, family trusts and self-managed superannuation funds."}</p>
      </>
    ),
  },
  {
    n: "02", title: "Contributions", text: "Recognising financial and non-financial contributions before, during and after the relationship.",
    stage: "Assessing financial and non-financial contributions",
    body: (
      <>
        <p style={cardP}>{"The Court considers the contributions made by each person before, during and after the relationship."}</p>
        <p style={cardP}>{"These may include:"}</p>
        <ul style={cardList}>
          <li>{"Assets and financial resources brought into the relationship."}</li>
          <li>{"Income, savings and other financial contributions."}</li>
          <li>{"Inheritances and financial gifts."}</li>
          <li>{"Contributions towards acquiring, maintaining or improving property."}</li>
          <li>{"Contributions as a homemaker or parent."}</li>
          <li>{"Contributions towards the other person's career or business."}</li>
        </ul>
        <p style={cardP}>{"Financial and non-financial contributions are both recognised under Australian family law."}</p>
        <p style={{ ...cardP, margin: "0" }}>{"The June 2025 reforms also expressly recognise the effect of family violence on a person's ability to contribute."}</p>
      </>
    ),
  },
  {
    n: "03", title: "Current and future circumstances", text: "Considering financial resources, earning capacity, health, parenting responsibilities and other relevant circumstances.",
    stage: "Considering current and future circumstances",
    body: (
      <>
        <p style={cardP}>{"The Court considers each person's current and future circumstances, including:"}</p>
        <ul style={cardList}>
          <li>{"Age and health."}</li>
          <li>{"Income, earning capacity and financial resources."}</li>
          <li>{"Responsibilities for the care of children, including their housing needs."}</li>
          <li>{"Existing financial commitments and liabilities."}</li>
          <li>{"The economic impact of family violence."}</li>
          <li>{"Any intentional or reckless material wastage of property or financial resources."}</li>
        </ul>
        <p style={{ ...cardP, margin: "0" }}>{"These considerations help determine whether an adjustment is appropriate to reflect the parties' respective circumstances."}</p>
      </>
    ),
  },
  {
    n: "04", title: "A just and equitable outcome", text: "Considering whether the overall financial outcome is fair and appropriate in your individual circumstances.",
    stage: "Achieving a just and equitable outcome",
    body: (
      <>
        <p style={cardP}>{"The Court must be satisfied that making a property settlement order is just and equitable in all the circumstances."}</p>
        <p style={cardP}>{"This requires consideration of the overall financial outcome, rather than simply applying a mathematical formula or predetermined percentage division."}</p>
        <p style={{ ...cardP, margin: "0" }}>{"The same requirement applies when the Court considers an application for property settlement consent orders."}</p>
      </>
    ),
  },
];

const bfaRows: Array<[string, string, string]> = [
  ["Court involvement", "Court approval is required. Attendance is generally unnecessary.", "Court approval is not required."],
  ["Independent legal advice", "Strongly recommended but not compulsory.", "Independent legal advice is required for each party, subject to limited statutory exceptions."],
  ["Privacy", "Filed with the Court but not ordinarily accessible to the general public.", "Generally remains private and is not ordinarily filed with the Court."],
  ["Timeframe", "Depends on the time required to reach agreement and obtain Court approval.", "Depends on the complexity of the agreement, negotiations and independent legal advice."],
  ["Assessment of fairness", "The Court must be satisfied that the property settlement is just and equitable.", "There is no requirement for the Court to assess whether the agreement is just and equitable."],
  ["When it takes effect", "When the Court makes the orders, subject to their terms.", "When the applicable legal requirements and any relevant conditions are satisfied."],
  ["Can it be challenged?", "May be set aside or varied in limited circumstances prescribed by law.", "May be challenged or set aside on specified legal grounds."],
  ["When it may be appropriate", "Where parties seek Court-approved, legally enforceable financial arrangements.", "Where parties seek greater flexibility in structuring their financial arrangements or prefer a private agreement."],
];

export function Content() {
  return (
    <>

    {/* ── Hero ── */}
    <section data-screen-label="Hero" style={{ background: "#F8F6F2" }}>
      <div data-hero-grid="true" style={{ maxWidth: "1240px", margin: "0 auto", padding: "88px 24px 72px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "64px", alignItems: "start" }}>
        <div style={{ minWidth: "0" }}>
          <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "26px" }}>
            {"Sydney · Property settlement"}
          </div>
          <h1 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(40px, 5.4vw, 72px)", lineHeight: "1.06", letterSpacing: "-0.015em", color: "#1A2E40", margin: "0 0 26px", maxWidth: "17ch", textWrap: "pretty" }}>
            {"Property settlement lawyers in Sydney"}
          </h1>
          <p data-reveal="true" style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", maxWidth: "52ch", margin: "0 0 20px", textWrap: "pretty" }}>
            {"Separation can bring considerable uncertainty about your financial future. You may be concerned about retaining the family home, protecting your business interests, preserving an inheritance or understanding how your assets, liabilities and superannuation will be divided."}
          </p>
          <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "14px", margin: "0 0 38px", maxWidth: "56ch" }}>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we understand that every relationship and financial situation is different. We take the time to understand your circumstances, identify your priorities and develop a considered legal strategy tailored to your financial objectives."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Our Sydney family lawyers have extensive experience across all aspects of property settlement, from straightforward financial arrangements to complex, high-net-worth matters involving businesses, corporate structures, family trusts, professional practices, investment portfolios and intergenerational wealth."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Our focus is on achieving practical and lasting financial resolutions through negotiation, mediation and collaborative family law wherever appropriate, while providing strong and strategic representation when Court proceedings are necessary."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Led by Principal Tash Nolan, who has been consistently recognised in Doyle's Guide since 2023, including recognition for High-Value & Complex Property Matters in 2026, our Sydney practice combines sophisticated legal expertise with the personalised service and accessibility of a boutique family law firm."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Based at "}
              {offices.sydney.streetShort}
              {" in the Sydney CBD, we are committed to helping you navigate your property settlement with clarity, confidence and a focus on your long-term financial security."}
            </p>
          </div>
          <div data-reveal="true" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a href="#book" data-press="true" style={{ background: "#B4552F", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", textDecoration: "none" }}>
              {"Talk to us about your options"}
            </a>
            {" "}
            <PhoneLink office="sydney" location="body" position="hero" data-press="true" style={{ border: "1px solid #BFC8D2", color: "#1A2E40", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", background: "rgba(248,246,242,0.6)", textDecoration: "none" }}>
              {"Call "}
              {offices.sydney.phoneDisplay}
            </PhoneLink>
          </div>
        </div>
        <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div data-clip="true" style={{ overflow: "hidden", borderRadius: "3px", aspectRatio: "4 / 3.6", maxHeight: "560px", background: "#E8E4DC" }}>
            <img data-hero-img="true" src="/images/glass-walled-meeting-rooms-at-nolan-family-law-a-e5a72b3b.webp" width={1300} height={650} alt="Glass-walled meeting rooms at Nolan Family Law and Mediation's offices on Bligh Street in the Sydney CBD" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%" }} fetchPriority="high" decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 100px), 1fr))", gap: "1px", background: "#E8E4DC", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden" }}>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Complex financial expertise"}
              </div>
              <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#4A5A66" }}>
                {"Businesses, trusts and high-net-worth property settlements"}
              </div>
            </div>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Recognised by our peers"}
              </div>
              <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#4A5A66" }}>
                {"Individual and firm recognition in Doyle's Guide"}
              </div>
            </div>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Sydney CBD"}
              </div>
              <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#4A5A66" }}>
                {offices.sydney.streetShort}
                {" or video consultations"}
              </div>
            </div>
          </div>
          <ReviewNote>{CHANGED + " Banner under the photo replaced with Tash's three tiles (was: time limits, two ways to finalise, Bligh Street). The hero copy is hers and now states the Doyle's recognition in her words."}</ReviewNote>
        </div>
      </div>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px 72px" }}>
        <nav aria-label="Breadcrumb" data-reveal="true" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", fontSize: "14px", color: "#4A5A66", paddingBottom: "28px", marginBottom: "40px", borderBottom: "1px solid #E8E4DC" }}>
          <a href={url("home")} style={{ color: "#4A5A66" }}>
            {"Home"}
          </a>
          <span aria-hidden="true">
            {"/"}
          </span>
          {" "}
          <a href={url("sydneyHub")} style={{ color: "#4A5A66" }}>
            {"Sydney"}
          </a>
          <span aria-hidden="true">
            {"/"}
          </span>
          {" "}
          <span aria-current="page" style={{ color: "#1A2E40" }}>
            {"Property settlement"}
          </span>
          {" "}
          <span style={{ flex: "1 1 auto" }} />
          {" "}
          <span style={{ color: "#4A5A66" }}>
            {"Written and reviewed by "}
            <a href={url("profile:tash-nolan")} style={{ color: "#1A2E40", fontWeight: "600" }}>
              {"Tash Nolan"}
            </a>
            {", Principal · Updated December 2026"}
          </span>
        </nav>
        <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(26px, 3.2vw, 36px)", lineHeight: "1.2", color: "#1A2E40", margin: "0 0 40px", maxWidth: "30ch", textWrap: "pretty" }}>
          {"Strategic legal advice to protect your financial interests and plan for your future."}
        </h2>
        <aside aria-labelledby="quick-answer" data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px 56px", padding: "40px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
          <div>
            <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "14px" }}>
              {"Quick answer"}
            </div>
            <h3 id="quick-answer" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "0", textWrap: "pretty" }}>
              {"What is a property settlement in NSW?"}
            </h3>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "62ch" }}>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"A property settlement addresses the division of assets, liabilities, superannuation and financial interests following the breakdown of a marriage or de facto relationship."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"Property settlement is separate from divorce, and you do not need to wait until you are divorced to resolve your financial matters."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"Different time limits apply depending on whether you were married or in a de facto relationship. Married couples generally have 12 months from the date their divorce becomes final to commence Court proceedings for property settlement, while de facto couples generally have two years from separation."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"Financial arrangements can be formalised in two principal ways:"}
            </p>
            <ul style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", paddingLeft: "1.3em" }}>
              <li style={{ margin: "0 0 8px" }}>
                <B>{"Consent orders:"}</B>
                {" Agreed financial arrangements approved by the Federal Circuit and Family Court of Australia, generally without the need to attend Court."}
              </li>
              <li>
                <B>{"Binding Financial Agreements:"}</B>
                {" Private agreements that do not require Court approval but must satisfy specific legal requirements, including independent legal advice for each party."}
              </li>
            </ul>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"Our Sydney family lawyers, based at "}
              {offices.sydney.streetShort}
              {" in the Sydney CBD, provide strategic and personalised advice across all aspects of property settlement, from straightforward financial arrangements to complex, high-net-worth matters involving businesses, companies, family trusts and significant investment portfolios."}
            </p>
          </div>
        </aside>
        <ReviewNote>{CHANGED + " Quick answer body is Tash's; the question heading and its id are unchanged. Sub-heading above is Tash's new line (was \"Property settlement after separation in NSW, and how to divide things fairly.\", question for Ben)."}</ReviewNote>
      </div>
    </section>

    {/* ── Accreditations ── */}
    <section data-screen-label="Accreditations" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC", borderBottom: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "56px 24px" }}>
        <div data-reveal="true" style={{ textAlign: "center", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "32px" }}>
          {"Recognised and accredited"}
        </div>
        <div data-badge-grid="true" style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0,1fr))", alignItems: "center", gap: "32px 32px" }}>
          <div data-reveal="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80px", minWidth: "0" }}>
            <img src="/images/doyle-s-guide-to-the-australian-legal-profession-58751f82.webp" width={716} height={156} alt="Doyle's Guide to the Australian Legal Profession" loading="lazy" style={{ display: "block", height: "34px", width: "auto", maxWidth: "100%", objectFit: "contain", mixBlendMode: "multiply" }} decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80px", minWidth: "0" }}>
            <img src="/images/member-of-the-law-society-of-new-south-wales-bfd9c30a.webp" width={300} height={128} alt="Member of the Law Society of New South Wales" loading="lazy" style={{ display: "block", height: "56px", width: "auto", maxWidth: "100%", objectFit: "contain", mixBlendMode: "multiply" }} decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80px", minWidth: "0" }}>
            <img src="/images/law-council-of-australia-85fce8e6.webp" width={200} height={200} alt="Law Council of Australia" loading="lazy" style={{ display: "block", height: "72px", width: "auto", maxWidth: "100%", objectFit: "contain", mixBlendMode: "multiply" }} decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80px", minWidth: "0" }}>
            <img src="/images/family-law-section-law-council-of-australia-325d03d2.webp" width={300} height={111} alt="Family Law Section, Law Council of Australia" loading="lazy" style={{ display: "block", height: "48px", width: "auto", maxWidth: "100%", objectFit: "contain", mixBlendMode: "multiply" }} decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80px", minWidth: "0" }}>
            <img src="/images/australian-association-of-collaborative-professi-1aeae6fe.webp" width={216} height={70} alt="Australian Association of Collaborative Professionals" loading="lazy" style={{ display: "block", height: "44px", width: "auto", maxWidth: "100%", objectFit: "contain", mixBlendMode: "multiply" }} decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80px", minWidth: "0" }}>
            <img src="/images/collaborative-professionals-nsw-act-inc-f740a8a4.webp" width={408} height={156} alt="Collaborative Professionals (NSW & ACT) Inc" loading="lazy" style={{ display: "block", height: "56px", width: "auto", maxWidth: "100%", objectFit: "contain", mixBlendMode: "multiply" }} decoding="async" />
          </div>
        </div>
      </div>
    </section>

    {/* ── How can we help you ── */}
    <section id="help" data-screen-label="How can we help you" data-section="true" style={{ background: "#F8F6F2" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "48px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"How can we help you?"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 20px", maxWidth: "24ch", textWrap: "pretty" }}>
            {"Whatever brought you here, start with what matters most."}
          </h2>
          <p style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", maxWidth: "52ch", margin: "0", textWrap: "pretty" }}>
            {"Every financial situation is different. Our Sydney family lawyers can help you understand your entitlements, protect your financial interests and plan for your future."}
          </p>
        </div>
        <div data-route-cards="6" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "24px" }}>
          {([
            ["#divide", "I'm unsure about my financial entitlements", "Understand how assets, liabilities, contributions and future circumstances are considered in a property settlement."],
            ["#how", "We've reached an agreement and want to formalise it", "Achieve greater financial certainty through consent orders or a Binding Financial Agreement."],
            ["#process", "We're having difficulty reaching an agreement", "Explore your options for negotiation, mediation, collaborative family law and Court representation."],
            ["#advice", "My financial affairs are complex", "Strategic legal advice on businesses, companies, family trusts, self-managed superannuation funds and international assets."],
            ["#home", "I'm unsure what will happen to the family home", "Explore your options for retaining, selling or transferring ownership of the family home."],
            ["#included", "I want to protect my assets and financial interests", "Considered advice on inheritances, family gifts, established assets and intergenerational wealth."],
          ] as const).map(([href, title, text]) => (
            <a key={href} href={href} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
              <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
                {title}
              </span>
              {" "}
              <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
                {text}
              </span>
              {" "}
              <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
                {"→"}
              </span>
            </a>
          ))}
        </div>
        <ReviewNote>{CHANGED + " Six cards from Tash's screenshot (was four). Each goes to the matching section: entitlements to #divide, formalising to #how, difficulty agreeing to #process, complex affairs to #advice, the home to #home, protecting assets to #included."}</ReviewNote>
      </div>
    </section>

    {/* ── Guide ── */}
    <div data-screen-label="Guide" style={{ background: "#FEFDFB", borderTop: "1px solid #CFE0EA", borderBottom: "1px solid #CFE0EA" }}>
      <div data-article-grid="true" style={{ maxWidth: "1240px", margin: "0 auto", padding: "48px 24px 72px", display: "grid", gap: "64px", alignItems: "start" }}>
        <aside data-toc-aside="true" aria-label="On this page" style={{ position: "sticky", top: "112px", flexDirection: "column", gap: "18px", paddingTop: "72px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C" }}>
            {"On this page"}
          </div>
          <nav style={{ display: "flex", flexDirection: "column" }}>
            <a href="#what" data-toc-link="what" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"What it is"}
            </a>
            {" "}
            <a href="#included" data-toc-link="included" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"What is in the pool"}
            </a>
            {" "}
            <a href="#timelimits" data-toc-link="timelimits" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Time limits"}
            </a>
            {" "}
            <a href="#how" data-toc-link="how" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Making it final"}
            </a>
            {" "}
            <a href="#consent-vs-bfa" data-toc-link="consent-vs-bfa" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Consent orders or a BFA"}
            </a>
            {" "}
            <a href="#divide" data-toc-link="divide" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"How the court decides"}
            </a>
            {" "}
            <a href="#super" data-toc-link="super" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Superannuation"}
            </a>
            {" "}
            <a href="#home" data-toc-link="home" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"The family home"}
            </a>
            {" "}
            <a href="#defacto" data-toc-link="defacto" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"De facto couples"}
            </a>
            {" "}
            <a href="#pets" data-toc-link="pets" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Pets"}
            </a>
            {" "}
            <a href="#process" data-toc-link="process" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Working with us"}
            </a>
            {" "}
            <a href="#advice" data-toc-link="advice" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"When to get advice"}
            </a>
            {" "}
            <a href="#costs" data-toc-link="costs" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"What it costs"}
            </a>
            {" "}
            <a href="#faq" data-toc-link="faq" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Questions"}
            </a>
          </nav>
        </aside>
        <div style={{ minWidth: "0" }}>
          <details data-toc-inline="true" data-reveal="true" style={{ margin: "24px 0 0", border: "1px solid #E8E4DC", borderRadius: "3px", background: "#F8F6F2" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", padding: "18px 22px", fontSize: "15px", fontWeight: "600", color: "#1A2E40" }}>
              {"On this page"}
              <span data-faq-plus="true" aria-hidden="true" style={{ fontSize: "20px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <nav style={{ display: "flex", flexDirection: "column", padding: "0 22px 18px" }}>
              <a href="#what" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"What it is"}
              </a>
              {" "}
              <a href="#included" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"What is in the pool"}
              </a>
              {" "}
              <a href="#timelimits" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Time limits"}
              </a>
              {" "}
              <a href="#how" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Making it final"}
              </a>
              {" "}
              <a href="#consent-vs-bfa" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Consent orders or a BFA"}
              </a>
              {" "}
              <a href="#divide" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"How the court decides"}
              </a>
              {" "}
              <a href="#super" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Superannuation"}
              </a>
              {" "}
              <a href="#home" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"The family home"}
              </a>
              {" "}
              <a href="#defacto" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"De facto couples"}
              </a>
              {" "}
              <a href="#pets" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Pets"}
              </a>
              {" "}
              <a href="#process" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Working with us"}
              </a>
              {" "}
              <a href="#advice" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"When to get advice"}
              </a>
              {" "}
              <a href="#costs" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"What it costs"}
              </a>
              {" "}
              <a href="#faq" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Questions"}
              </a>
            </nav>
          </details>

          {/* ── What it is ── */}
          <section id="what" data-screen-label="What it is" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={h2Style}>
              {"What is a property settlement, and how is it different from divorce?"}
            </h2>
            <P>{"A property settlement addresses the division of assets, liabilities, superannuation and financial interests following the breakdown of a marriage or de facto relationship."}</P>
            <P>{"Depending on your circumstances, this may include the family home, investment properties, savings, business interests, companies, family trusts, inheritances and other financial resources."}</P>
            <P>{"Divorce and property settlement are separate legal processes. A divorce formally ends your marriage but does not determine how your assets and liabilities will be divided."}</P>
            <P>{"You do not need to wait until you are divorced to resolve your financial matters. In many circumstances, it may be preferable to negotiate and formalise your property settlement before applying for divorce."}</P>
            <P>{"We recommend obtaining early legal advice to understand your financial entitlements, protect your interests and ensure that any applicable statutory time limits are considered."}</P>
            <P>
              {"For further information, explore our pages on "}
              <a href={url("sydneyHub")} style={{ fontWeight: "600" }}>
                {"separation and divorce"}
              </a>
              {" and "}
              <a href={url("sydneyChildCustody")} style={{ fontWeight: "600" }}>
                {"parenting arrangements in Sydney"}
              </a>
              {"."}
            </P>
            <H3>{"Who can apply for a property settlement in NSW?"}</H3>
            <P>{"Property settlement is available to married couples and eligible de facto couples, including same-sex couples."}</P>
            <P>{"There is no minimum duration of marriage required to seek a property settlement. For de facto couples, at least one of the following eligibility requirements must generally be satisfied:"}</P>
            <List items={[
              "Your relationship lasted for at least two years in total.",
              "You have a child of the relationship.",
              "You made substantial contributions and would otherwise suffer serious injustice if an order were not made.",
              "Your relationship was registered under a prescribed State or Territory law.",
            ]} />
            <P>{"Additional geographical requirements apply to de facto couples."}</P>
            <P>{"Our Sydney family lawyers can help you understand your eligibility, financial entitlements and obligations, and recommend a strategy tailored to your individual circumstances."}</P>
            <P last>
              {"For further information, read our section on "}
              <a href="#defacto" style={{ fontWeight: "600" }}>
                {"property settlements for de facto couples"}
              </a>
              {"."}
            </P>
            <InShort>{"Property settlement is separate from divorce and addresses the division of assets, liabilities and superannuation following separation. Married couples and eligible de facto couples can seek a property settlement."}</InShort>
            <ReviewNote>{CHANGED + " H3 was \"Who can apply in NSW?\"; now Tash's fuller question."}</ReviewNote>
          </section>

          {/* ── What is in the pool ── */}
          <section id="included" data-screen-label="What is in the pool" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What goes into the asset pool?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 28px", textWrap: "pretty" }}>
              {"Almost everything, whosever name it is in. A common and costly assumption is that an account or a car in one person's name is simply theirs. The starting point is the opposite: the court looks at everything you each own and owe."}
            </p>
            <div data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "1px", background: "#E8E4DC", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden", marginBottom: "28px" }}>
              <div style={{ background: "#FEFDFB", padding: "24px 26px" }}>
                <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "12px" }}>
                  {"What usually counts as property"}
                </div>
                <div style={{ fontSize: "16.5px", lineHeight: "1.7", color: "#2C3E50" }}>
                  {"The family home and any investment property or land. Bank accounts, shares, managed funds, term deposits and cryptocurrency. Superannuation. Business interests, including companies, trusts, partnerships and sole trader assets. Vehicles, boats, caravans, furniture, jewellery and collectibles. Life insurance with a surrender value."}
                </div>
              </div>
              <div style={{ background: "#FEFDFB", padding: "24px 26px" }}>
                <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "12px" }}>
                  {"And the debts"}
                </div>
                <div style={{ fontSize: "16.5px", lineHeight: "1.7", color: "#2C3E50" }}>
                  {"Mortgages on any property. Personal loans and car finance. Credit card balances. Tax debts owed to the ATO. HECS and HELP debts. Debts count whoever incurred them, which is why a full picture of both sides matters from the beginning."}
                </div>
              </div>
            </div>
            <H3>{"What happens to assets acquired before the relationship?"}</H3>
            <P>{"Assets you owned before commencing your relationship are generally recognised as initial financial contributions. However, they are not automatically excluded from a property settlement."}</P>
            <P>{"The significance attributed to these contributions will depend on your individual circumstances, including the duration of the relationship, the nature and value of the assets, how they were used during the relationship and the subsequent contributions made by each party."}</P>
            <P>{"This can be particularly relevant where one person entered the relationship with established wealth, investment properties, business interests or significant superannuation entitlements."}</P>
            <H3>{"How are inheritances and gifts treated?"}</H3>
            <P>{"Inheritances and significant financial gifts received before, during or after a relationship may be relevant to a property settlement."}</P>
            <P>{"An inheritance or gift may be recognised as a contribution made on behalf of the person who received it. However, its treatment will depend on factors including the timing, value and intended recipient of the inheritance or gift, how it was used and the parties' broader financial circumstances."}</P>
            <P>{"An inheritance received after separation but before your property settlement is finalised may also be taken into account."}</P>
            <P>{"Our Sydney family lawyers can provide strategic advice on the treatment of inheritances, family gifts and intergenerational wealth within your property settlement."}</P>
            <P>
              <a href={url("article:inheritances-in-family-law")} style={{ fontWeight: "600" }}>
                {"Learn more about inheritances in family law"}
              </a>
            </P>
            <H3>{"What happens to assets acquired after separation?"}</H3>
            <P>{"Separation does not necessarily establish the date at which your assets and liabilities are assessed for property settlement purposes."}</P>
            <P>{"Assets acquired after separation, including employment bonuses, redundancy payments, inheritances, investment returns and newly acquired property, may still be relevant when determining an appropriate property settlement."}</P>
            <P>{"Similarly, financial and non-financial contributions made after separation may also be taken into account."}</P>
            <P>{"Obtaining early legal advice and formally resolving your financial arrangements can provide greater certainty and protection against future claims."}</P>
            <H3>{"What happens if assets have been wasted or dissipated?"}</H3>
            <P>{"Changes to Australian family law that came into effect on 10 June 2025 expressly recognise the intentional or reckless material wastage of property or financial resources as a relevant consideration in determining property settlements."}</P>
            <P>{"This may include significant gambling losses or other conduct that has materially depleted available assets or financial resources."}</P>
            <P>{"Whether such conduct affects the outcome of a property settlement will depend on the nature of the expenditure, its financial significance and the individual circumstances of the matter."}</P>
            <H3>{"Taxation and stamp duty considerations"}</H3>
            <P>{"Property settlements may also have important taxation and stamp duty implications, particularly where they involve investment properties, businesses, corporate structures or family trusts."}</P>
            <P>{"Our Sydney family lawyers can work alongside your accountants, financial advisers and other professional advisers to ensure these considerations are appropriately addressed when structuring your property settlement."}</P>
            <P>{"For further information, explore our articles on:"}</P>
            <List items={[
              <a key="tax" href={url("article:taxation-issues-arising-in-family-law-property-settlements")} style={{ fontWeight: "600" }}>{"Taxation issues arising in family law property settlements"}</a>,
              <a key="duty" href={url("article:stamp-duty-exemptions-in-family-law-property-settlements")} style={{ fontWeight: "600" }}>{"Stamp duty exemptions in family law property settlements"}</a>,
            ]} />
            <InShort>{"Assets acquired before, during or after a relationship, including inheritances and gifts, may be relevant to your property settlement. Their treatment will depend on your contributions, financial circumstances and the individual facts of your matter."}</InShort>
            <ReviewNote>{CHANGED + " Tash's copy starts at the first sub-heading, so the H2 \"What goes into the asset pool?\", its opening line and the two lists of property and debts above are unchanged (question for Ben)."}</ReviewNote>
          </section>

          {/* ── Time limits ── */}
          <section id="timelimits" data-screen-label="Time limits" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How long do you have to apply in NSW?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 28px", textWrap: "pretty" }}>
              {"There are two deadlines, and which one applies to you depends on whether you were married."}
            </p>
            <div data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "1px", background: "#E8E4DC", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden", marginBottom: "28px" }}>
              <div style={{ background: "#FEFDFB", padding: "26px 28px" }}>
                <div style={{ fontFamily: "var(--font-serif)", fontSize: "34px", lineHeight: "1.1", color: "#1A2E40", marginBottom: "8px" }}>
                  {"12 months"}
                </div>
                <div style={{ fontSize: "16.5px", lineHeight: "1.65", color: "#2C3E50" }}>
                  {"If you were married, from the day your divorce order takes effect, which is one month and one day after the court makes it."}
                </div>
              </div>
              <div style={{ background: "#FEFDFB", padding: "26px 28px" }}>
                <div style={{ fontFamily: "var(--font-serif)", fontSize: "34px", lineHeight: "1.1", color: "#1A2E40", marginBottom: "8px" }}>
                  {"2 years"}
                </div>
                <div style={{ fontSize: "16.5px", lineHeight: "1.65", color: "#2C3E50" }}>
                  {"If you were in a de facto relationship, from the date you separated, which is why being clear about that date matters."}
                </div>
              </div>
            </div>
            <P>{"If the applicable time limit has expired, you will generally need the Court's permission to commence proceedings out of time. Permission is not automatically granted, and the Court will consider the relevant circumstances, including whether refusing permission would result in hardship."}</P>
            <H3>{"Establishing your date of separation"}</H3>
            <P>{"It is possible to separate while continuing to live in the same home. This is known as separation under one roof and may occur for financial reasons, parenting considerations or other practical circumstances."}</P>
            <P>{"Establishing your date of separation is particularly important for de facto couples, as it determines when the two-year limitation period commences. For married couples, the date of separation is relevant to eligibility for divorce, while the limitation period for property settlement generally commences once the divorce becomes final."}</P>
            <H3>{"Why it is important to formalise your property settlement"}</H3>
            <P>{"Delays in resolving financial matters can introduce additional complexities, including changes in asset values, difficulties obtaining financial records, further asset acquisitions and changes in personal or financial circumstances."}</P>
            <P>{"While you may have reached an informal agreement with your former partner, it may not provide sufficient legal protection against future financial claims."}</P>
            <P>{"Our Sydney family lawyers can help you understand the applicable time limits, negotiate an appropriate property settlement and formalise your financial arrangements through consent orders or a Binding Financial Agreement."}</P>
            <P last>{"Obtaining early legal advice can help protect your financial interests and provide greater certainty as you plan for your future."}</P>
            <InShort>{"Married couples generally have 12 months from divorce becoming final, and de facto couples two years from separation, to commence financial proceedings. Late applications generally require Court permission."}</InShort>
            <ReviewNote>{CHANGED + " Tash's copy starts after the two time-limit panels, so the H2, its opening line and the panels are unchanged."}</ReviewNote>
          </section>

          {/* ── Making it final ── */}
          <section id="how" data-screen-label="Making it final" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={h2Style}>
              {"How is a property settlement made final?"}
            </h2>
            <P>{"Reaching an agreement about your financial arrangements is an important step following separation. However, an informal agreement may not provide the legal protection or financial certainty you require."}</P>
            <P>{"Where agreement is reached, a property settlement can be formalised through consent orders or a Binding Financial Agreement. Where agreement cannot be reached, the Court can determine how your property is divided."}</P>
            <H3>{"Consent orders"}</H3>
            <P>{"Consent orders are agreed financial arrangements that are approved by the Federal Circuit and Family Court of Australia."}</P>
            <P>{"Once an agreement has been reached, whether through direct negotiations, negotiations between lawyers, mediation or collaborative family law, we prepare the application and proposed orders setting out the agreed division of your assets, liabilities and superannuation."}</P>
            <P>{"The Court must be satisfied that the proposed property settlement is just and equitable before making the orders. In most circumstances, you will not need to attend Court."}</P>
            <P>{"Once made, consent orders are legally binding and enforceable, providing greater financial certainty and protection against future property settlement claims."}</P>
            <H3>{"Binding Financial Agreements"}</H3>
            <P>{"A Binding Financial Agreement allows you to formalise your financial arrangements without seeking Court approval."}</P>
            <P>{"Unlike consent orders, a Binding Financial Agreement does not require the Court to assess whether the proposed property settlement is just and equitable. However, the agreement must satisfy specific legal requirements, including each party obtaining independent legal advice before signing."}</P>
            <P>{"Comprehensive financial disclosure, careful drafting and sufficient time for advice and negotiation are important considerations in reducing the risk of a future challenge."}</P>
            <P>{"Binding Financial Agreements can provide flexibility when structuring financial settlements and may be particularly appropriate in certain circumstances involving complex financial arrangements, business interests or established wealth."}</P>
            <P>{"Financial agreements can also be entered into before or during a marriage or de facto relationship to establish how financial matters will be dealt with in the event of separation."}</P>
            <P>
              <a href={url("sydneyPrenups")} style={{ fontWeight: "600" }}>
                {"Learn more about prenuptial agreements and Binding Financial Agreements in Sydney"}
              </a>
            </P>
            <H3>{"Court-determined property settlements"}</H3>
            <P>{"Where agreement cannot be reached, an application may be made to the Federal Circuit and Family Court of Australia to determine an appropriate property settlement."}</P>
            <P>{"Court intervention may also be necessary where there are concerns about inadequate financial disclosure, the preservation of assets, significant financial disputes or circumstances requiring urgent legal protection."}</P>
            <P>{"Before commencing property settlement proceedings, parties are generally required to make genuine efforts to resolve their financial disputes, unless an exception applies."}</P>
            <P>{"Our Sydney family lawyers provide strategic advice and representation throughout negotiations, mediation, collaborative family law and Court proceedings."}</P>
            <P>{"Opportunities to reach agreement continue throughout the Court process. While our focus remains on achieving practical and lasting resolutions through agreement wherever possible, we provide strong and experienced representation when Court intervention is necessary to protect your financial interests."}</P>
            <P last>
              <a href={url("sydneyMediation")} style={{ fontWeight: "600" }}>
                {"Learn more about family law mediation in Sydney"}
              </a>
            </P>
            <InShort>{"Agreed property settlements can be formalised through consent orders or a Binding Financial Agreement. Where agreement cannot be reached, the Court can determine an appropriate property settlement. Formalising your financial arrangements provides greater certainty and protection against future claims."}</InShort>
            <ReviewNote>{CHANGED + " The old \"allow a couple of months\" line, and its legal review note, went with the old copy."}</ReviewNote>
          </section>

          {/* ── Consent orders or a BFA ── */}
          <section id="consent-vs-bfa" data-screen-label="Consent orders or a BFA" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={h2Style}>
              {"Consent orders or a Binding Financial Agreement?"}
            </h2>
            <P>{"Once you have reached agreement on your property settlement, choosing the most appropriate way to formalise your financial arrangements is an important next step."}</P>
            <P>{"Both consent orders and Binding Financial Agreements can provide financial certainty and legal protection, although they differ in their legal requirements, Court involvement, privacy and flexibility."}</P>
            <P gap>{"The following comparison outlines the key differences to help you understand which approach may be most appropriate for your individual circumstances."}</P>
            <div data-reveal="true" style={{ overflowX: "auto", marginBottom: "28px", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
              <table style={{ width: "100%", minWidth: "640px", borderCollapse: "collapse", fontSize: "16px", background: "#FEFDFB" }}>
                <caption style={{ captionSide: "top", textAlign: "left", padding: "18px 22px 0", fontSize: "14px", color: "#4A5A66" }}>
                  {"Consent orders and Binding Financial Agreements: understanding your options"}
                </caption>
                <thead>
                  <tr>
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }} />
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }}>
                      {"Consent orders"}
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }}>
                      {"Binding Financial Agreement"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {bfaRows.map(([label, consent, bfa], i) => {
                    const line = i < bfaRows.length - 1 ? { borderBottom: "1px solid #E8E4DC" } : {};
                    return (
                      <tr key={label}>
                        <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", verticalAlign: "top", ...line }}>
                          {label}
                        </th>
                        <td style={{ padding: "15px 22px", color: "#2C3E50", verticalAlign: "top", ...line }}>
                          {consent}
                        </td>
                        <td style={{ padding: "15px 22px", color: "#2C3E50", verticalAlign: "top", ...line }}>
                          {bfa}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <P>{"Both consent orders and Binding Financial Agreements can provide financial certainty and legal protection following separation. Each has distinct advantages and legal requirements, and the most appropriate option will depend on your individual circumstances, the nature and complexity of your financial arrangements and your long-term objectives."}</P>
            <P>{"Our Sydney family lawyers have extensive experience in preparing both consent orders and Binding Financial Agreements. We will explain the advantages and limitations of each approach and provide a considered recommendation tailored to your financial interests."}</P>
            <P last>
              {"If you are seeking to formalise arrangements concerning your children, our page on "}
              <a href={url("sydneyChildCustody")} style={{ fontWeight: "600" }}>
                {"parenting arrangements in Sydney"}
              </a>
              {" explains parenting consent orders in greater detail."}
            </P>
            <InShort>{"Consent orders require Court approval, while Binding Financial Agreements require independent legal advice and compliance with specific legal requirements. Both can provide financial certainty and protection against future claims."}</InShort>
            <ReviewNote>{CHANGED + " Table rows from Tash's screenshot (8 rows, was 7); the em dash in her table title is a colon here (the build rejects em dashes). SEO · #consent-vs-bfa kept exactly (possible /consent-orders/ target, Q-3). The table scrolls inside its own container on phones."}</ReviewNote>
          </section>

          {/* ── How the court decides ── */}
          <section id="divide" data-screen-label="How the court decides" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={h2Style}>
              {"How does the Court determine a property settlement?"}
            </h2>
            <P>{"There is no prescribed formula for dividing property following separation. Each property settlement is determined by reference to the individual circumstances of the relationship, the parties' financial arrangements, their respective contributions and their current and future circumstances."}</P>
            <P>{"Changes to Australian family law that came into effect on 10 June 2025 provide a clearer legislative framework for determining property settlements for both married and de facto couples."}</P>
            <P gap>{"While the Court is not required to follow a fixed sequence, the following four considerations provide a useful overview of how property settlements are assessed."}</P>
            <div data-reveal="true" style={{ marginBottom: "28px" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "10px" }}>
                {"Understanding your property settlement"}
              </div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "0 0 10px", textWrap: "pretty" }}>
                {"Four key considerations."}
              </h3>
              <p style={{ fontSize: "16.5px", lineHeight: "1.7", color: "#4A5A66", margin: "0 0 20px", maxWidth: "62ch" }}>
                {"Every financial situation is different. These considerations help determine an appropriate property settlement."}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "16px", alignItems: "start" }}>
                {considerations.map((c) => (
                  <details key={c.n} style={{ background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
                    <summary style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "24px 26px" }}>
                      <span style={{ fontFamily: "var(--font-serif)", fontSize: "26px", lineHeight: "1.1", color: "#3A6D8C" }}>
                        {c.n}
                      </span>
                      <h4 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40", margin: "0" }}>
                        {c.title}
                      </h4>
                      <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
                        {c.text}
                      </span>
                      <span data-faq-plus="true" aria-hidden="true" style={{ alignSelf: "flex-start", fontSize: "22px", lineHeight: "1", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                        {"+"}
                      </span>
                    </summary>
                    <div style={{ padding: "0 26px 24px" }}>
                      <p style={{ ...cardP, fontWeight: "600", color: "#1A2E40" }}>{c.stage}</p>
                      {c.body}
                    </div>
                  </details>
                ))}
              </div>
              <p style={{ fontSize: "16.5px", lineHeight: "1.7", color: "#2C3E50", margin: "20px 0 0", paddingTop: "20px", borderTop: "1px solid #E8E4DC", maxWidth: "62ch" }}>
                {"There is no prescribed formula or automatic entitlement to an equal division of property."}
              </p>
            </div>
            <H3>{"Is a 50/50 division the starting point?"}</H3>
            <P>{"No. There is no presumption of an equal division of property under Australian family law."}</P>
            <P>{"The duration of your relationship, the nature and extent of your contributions, assets acquired before the relationship, inheritances and your current and future circumstances may all influence the outcome. No single factor determines how your property will be divided."}</P>
            <P>{"Our Sydney family lawyers can assess your individual circumstances, advise you on the range of potential outcomes and develop a negotiation strategy tailored to your financial interests."}</P>
            <P>
              <a href={url("article:family-law-property-settlements-is-a-50-50-split-the-starting-point")} style={{ fontWeight: "600" }}>
                {"Learn more about whether a 50/50 division is the starting point in a property settlement"}
              </a>
            </P>
            <H3>{"How does family violence affect a property settlement?"}</H3>
            <P>{"Family violence can have significant and lasting financial consequences."}</P>
            <P>{"The June 2025 family law reforms expressly recognise the economic impact of family violence when determining property settlements, including its effect on:"}</P>
            <List items={[
              "A person's ability to make financial and non-financial contributions.",
              "Their current and future financial circumstances.",
            ]} />
            <P>{"Family violence extends beyond physical violence and may include coercive and controlling behaviour and financial abuse, such as restricting access to money, preventing a partner from working or incurring debts in another person's name without their consent."}</P>
            <P>{"The relevance of family violence to a property settlement will depend on its impact and the individual circumstances of the matter."}</P>
            <p data-reveal="true" style={{ ...pStyle, margin: "0 0 24px" }}>
              {"Our Sydney family lawyers provide confidential, sensitive and considered advice to help you understand how family violence may affect your financial entitlements and the legal protections available to you."}
            </p>
            <aside data-reveal="true" style={{ padding: "26px 28px", background: "#FEFDFB", border: "1px solid #3A6D8C", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "10px" }}>
                {"Your safety comes first"}
              </div>
              <p style={{ fontSize: "16.5px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 10px" }}>
                {"If you or your children are in immediate danger, call "}
                <a href="tel:000" style={{ fontWeight: "600" }}>
                  {"000"}
                </a>
                {"."}
              </p>
              <p style={{ fontSize: "16.5px", lineHeight: "1.7", color: "#2C3E50", margin: "0" }}>
                {"Confidential counselling, information and support are also available through 1800RESPECT on "}
                <a href="tel:1800737732" style={{ fontWeight: "600" }}>
                  {"1800 737 732"}
                </a>
                {"."}
              </p>
            </aside>
            <InShort>{"There is no automatic 50/50 division of property. Your assets, liabilities, contributions and current and future circumstances are considered in determining a just and equitable settlement, including the economic impact of family violence and intentional or reckless material wastage of assets."}</InShort>
            <ReviewNote>{CHANGED + " Tash asked for the four stages to be broken up into a table that can be expanded: four cards from her screenshot, each opening to her full copy for that stage (stage titles kept as the first line). Her \"s-word valuations\" in stage one reads \"expert valuations\" (D-05, the build rejects the word). SEO · H2 was \"How does the court decide what is fair?\"."}</ReviewNote>
          </section>

          {/* ── Superannuation ── */}
          <section id="super" data-screen-label="Superannuation" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={h2Style}>
              {"What happens to superannuation following separation?"}
            </h2>
            <P>{"Superannuation can represent a significant proportion of your accumulated wealth and is an important consideration when determining an appropriate property settlement."}</P>
            <P>{"Under Australian family law, superannuation is treated as property, notwithstanding that access to these funds is generally restricted until retirement or another condition of release is satisfied."}</P>
            <P>{"Superannuation accumulated before, during and after the relationship may be relevant to your property settlement. Its treatment will depend on your individual circumstances, contributions and broader financial arrangements."}</P>
            <P gap>{"There are several ways superannuation can be dealt with as part of a property settlement."}</P>
            <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "1px", background: "#E8E4DC", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden", marginBottom: "28px" }}>
              <div style={{ background: "#FEFDFB", padding: "24px 28px" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 8px" }}>
                  {"Superannuation splitting"}
                </h3>
                <p style={cardP}>{"A portion of one person's superannuation entitlement can be allocated to the other through consent orders, Court orders or a Binding Financial Agreement."}</p>
                <p style={{ ...cardP, margin: "0" }}>{"A superannuation split does not ordinarily allow immediate access to the funds, as the usual superannuation preservation requirements continue to apply."}</p>
              </div>
              <div style={{ background: "#FEFDFB", padding: "24px 28px" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 8px" }}>
                  {"Retaining existing superannuation entitlements"}
                </h3>
                <p style={cardP}>{"Each party may retain their existing superannuation entitlements, with the division of other assets adjusted as part of the overall property settlement."}</p>
                <p style={cardP}>{"This approach may be appropriate where one person requires greater access to available capital, for example to retain the family home or establish alternative living arrangements."}</p>
                <p style={{ ...cardP, margin: "0" }}>{"There is no prescribed formula or automatic discount when comparing superannuation with other assets. Consideration should be given to the nature of the assets, accessibility of funds and each person's current and future financial circumstances."}</p>
              </div>
              <div style={{ background: "#FEFDFB", padding: "24px 28px" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 8px" }}>
                  {"Superannuation flagging"}
                </h3>
                <p style={{ ...cardP, margin: "0" }}>{"In certain circumstances, a flagging arrangement may be used to prevent the payment of a superannuation benefit until the flag is lifted and the treatment of that interest is resolved."}</p>
              </div>
            </div>
            <H3>{"Complex superannuation arrangements"}</H3>
            <P>{"Certain superannuation interests require more specialised legal and financial consideration, including:"}</P>
            <List items={[
              "Defined benefit superannuation schemes.",
              "Self-managed superannuation funds (SMSFs).",
              "Superannuation funds holding commercial or residential investment property.",
              "Superannuation interests in the pension phase.",
              "Funds involving complex investment or taxation arrangements.",
            ]} />
            <P>{"These arrangements may require expert valuations, actuarial advice, taxation advice and careful consideration of the applicable superannuation legislation and fund requirements."}</P>
            <P>{"Our Sydney family lawyers have experience advising on complex superannuation arrangements and can work alongside your accountants, financial advisers, actuaries and other experts where required."}</P>
            <P>{"Our focus is on structuring your property settlement to reflect both your immediate financial needs and your long-term financial security."}</P>
            <P last>
              <a href={url("article:what-happens-to-your-super-when-you-separate")} style={{ fontWeight: "600" }}>
                {"Learn more about what happens to your superannuation following separation"}
              </a>
            </P>
            <InShort>{"Superannuation forms part of your property settlement and can be split or retained as part of your overall financial arrangements. Complex superannuation interests may require expert valuation and advice."}</InShort>
            <ReviewNote>{CHANGED + " The three option cards keep their design with Tash's headings and copy; \"Complex superannuation arrangements\" follows as a sub-heading. D-05 (the build rejects the word): \"s-word valuations\" reads \"expert valuations\" (body and In short), \"other s-words\" reads \"other experts\"."}</ReviewNote>
          </section>

          {/* ── The family home ── */}
          <section id="home" data-screen-label="The family home" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={h2Style}>
              {"What happens to the family home following separation?"}
            </h2>
            <P>{"The family home often holds considerable financial and emotional significance. You may be concerned about maintaining stability for your children, remaining in familiar surroundings or whether you can afford to retain the property following separation."}</P>
            <P>{"There is no requirement for the family home to be sold as part of a property settlement. Depending on your individual circumstances, several options may be available:"}</P>
            <List items={[
              <><B>{"Retaining the family home:"}</B>{" One person retains the property and refinances the existing mortgage, where required, to facilitate the agreed financial settlement."}</>,
              <><B>{"Transferring ownership:"}</B>{" The property is transferred to one person as part of a broader division of assets, liabilities and superannuation."}</>,
              <><B>{"Selling the property:"}</B>{" The property is sold and the net proceeds are distributed in accordance with the agreed property settlement or Court orders."}</>,
              <><B>{"Deferring the sale:"}</B>{" In appropriate circumstances, the sale or transfer of the property may be deferred for an agreed period."}</>,
            ]} />
            <H3>{"Can I afford to retain the family home?"}</H3>
            <P>{"Your ability to retain the family home will depend on your financial circumstances, borrowing capacity, ongoing affordability and the terms of your overall property settlement."}</P>
            <P>{"Where refinancing is required, we recommend establishing your borrowing capacity early in the negotiation process. It is also important to ensure that any transfer of ownership addresses the parties' existing mortgage obligations."}</P>
            <H3>{"How are children's housing needs considered?"}</H3>
            <P>{"Changes to Australian family law that came into effect on 10 June 2025 expressly recognise the need to provide appropriate housing for children under 18 when assessing the current and future circumstances of the parties."}</P>
            <P>{"While this does not automatically entitle either parent to retain the family home, it is an important consideration when determining an appropriate property settlement."}</P>
            <H3>{"Stamp duty and taxation considerations"}</H3>
            <P>{"In NSW, eligible property transfers arising from the breakdown of a marriage or de facto relationship may be exempt from stamp duty, provided the relevant legislative requirements are satisfied."}</P>
            <P>{"Property transfers may also have capital gains tax implications, particularly where investment properties are involved. These considerations should be addressed when structuring your property settlement."}</P>
            <P>{"Our Sydney family lawyers can work alongside your accountants, financial advisers and lenders where appropriate, helping you assess your options and achieve a property settlement that reflects both your immediate housing needs and long-term financial security."}</P>
            <P>{"For further information, explore our articles on:"}</P>
            <List items={[
              <a key="duty" href={url("article:stamp-duty-exemptions-in-family-law-property-settlements")} style={{ fontWeight: "600" }}>{"Stamp duty exemptions in family law property settlements"}</a>,
              <a key="tax" href={url("article:taxation-issues-arising-in-family-law-property-settlements")} style={{ fontWeight: "600" }}>{"Taxation issues arising in family law property settlements"}</a>,
            ]} />
            <InShort>{"The family home does not necessarily need to be sold. Your options depend on your financial circumstances, borrowing capacity and overall property settlement, including your children's housing needs."}</InShort>
            <ReviewNote>{CHANGED + " No duty figure is given, deliberately (D-02)."}</ReviewNote>
          </section>

          {/* ── De facto couples ── */}
          <section id="defacto" data-screen-label="De facto couples" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={h2Style}>
              {"Property settlement for de facto couples in NSW"}
            </h2>
            <P>{"Eligible de facto couples have similar financial rights and obligations to married couples under Australian family law. The same property settlement principles generally apply, although there are additional eligibility requirements and different statutory time limits."}</P>
            <P>{"In some circumstances, the existence or duration of a de facto relationship may be disputed. Establishing when the relationship commenced and ended can be particularly important when determining eligibility to seek a property settlement and whether the applicable two-year time limit has expired."}</P>
            <H3>{"How is a de facto relationship established?"}</H3>
            <P>{"When determining whether a de facto relationship existed, the Court considers the relationship as a whole, including:"}</P>
            <List items={[
              "The duration of the relationship.",
              "The nature and extent of your shared living arrangements.",
              "Your financial dependence or interdependence.",
              "The ownership, use and acquisition of property.",
              "Your degree of mutual commitment to a shared life.",
              "The care and support of children.",
              "Whether your relationship was registered.",
              "How your relationship was presented to family, friends and the wider community.",
            ]} />
            <P>{"No single factor determines whether a de facto relationship existed, and not all of these circumstances need to be present."}</P>
            <H3>{"What evidence may be relevant?"}</H3>
            <P>{"Where the existence or duration of a relationship is disputed, relevant supporting information may include financial records, property ownership documents, tenancy agreements, shared household expenses, correspondence and evidence from family members or friends."}</P>
            <P>{"Our Sydney family lawyers can assist you in understanding your legal position, establishing whether the relevant eligibility requirements are satisfied and protecting your financial interests."}</P>
            <P>{"Whether you are seeking a property settlement, responding to a financial claim or disputing the existence or duration of a de facto relationship, we provide strategic and personalised advice tailored to your circumstances."}</P>
            <P last>
              <a href={url("sydneyDeFacto")} style={{ fontWeight: "600" }}>
                {"Learn more about de facto relationships in NSW"}
              </a>
            </P>
            <InShort>{"Eligible de facto couples have similar property settlement rights to married couples. Establishing the existence and duration of the relationship is important, particularly given the two-year time limit that generally applies from separation."}</InShort>
            <ReviewNote>{CHANGED}</ReviewNote>
          </section>

          {/* ── Pets ── */}
          <section id="pets" data-screen-label="Pets" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={h2Style}>
              {"Who keeps the family pets following separation?"}
            </h2>
            <P>{"Family pets often hold considerable emotional significance, and determining who will care for them following separation can be a difficult decision."}</P>
            <P>{"Changes to Australian family law that came into effect on 10 June 2025 introduced specific provisions concerning family pets, referred to under the legislation as companion animals."}</P>
            <P>{"Where agreement cannot be reached, the Court can determine who will retain ownership of a companion animal or, in certain circumstances, order its transfer to another consenting person or its sale."}</P>
            <P>{"When determining ownership of a companion animal, the Court considers matters including:"}</P>
            <List items={[
              "The circumstances in which the animal was acquired.",
              "Who has cared for and financially supported the animal.",
              "The attachment each person and any children have to the animal.",
              "Each person's ability to care for the animal in the future.",
              "Any history of family violence.",
              "Any actual or threatened cruelty or abuse towards the animal.",
            ]} />
            <P last>{"While the Court cannot make orders providing for shared ownership or ongoing shared care of a companion animal, parties may reach their own arrangements by agreement."}</P>
            <InShort>{"Family pets are subject to specific considerations under Australian family law. Where agreement cannot be reached, the Court can determine ownership, taking into account the animal's care, emotional attachments and any history of family violence or animal abuse."}</InShort>
            <ReviewNote>{CHANGED + " H2 was \"Who keeps the pets?\"."}</ReviewNote>
          </section>

          {/* ── Working with us ── */}
          <section id="process" data-screen-label="Working with us" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={h2Style}>
              {"How we guide you through your property settlement"}
            </h2>
            <P gap>{"Every property settlement is different. Our Sydney family lawyers provide personalised advice and strategic guidance throughout the process, helping you understand your options, protect your financial interests and make informed decisions about your future."}</P>
            <ol data-reveal="true" style={{ listStyle: "none", margin: "0 0 28px", padding: "0", display: "flex", flexDirection: "column", gap: "1px", background: "#E8E4DC", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden", counterReset: "step" }}>
              {([
                ["01", "Understanding your circumstances and objectives", [
                  "We begin by taking the time to understand your relationship, financial circumstances, priorities and long-term objectives.",
                  "We explain your legal entitlements and obligations, advise you on the range of potential settlement outcomes and develop a strategy tailored to your individual circumstances.",
                ]],
                ["02", "Financial disclosure", [
                  "Both parties are required to provide full and frank financial disclosure, including relevant information and documentation concerning their assets, liabilities, income, superannuation, business interests and other financial resources.",
                  "We guide you through this process, review the information provided and identify any areas requiring further investigation or disclosure.",
                ]],
                ["03", "Identifying and valuing your assets", [
                  "Establishing an accurate understanding of your financial position is fundamental to achieving an appropriate property settlement.",
                  "Where necessary, we work alongside independent property valuers, business valuers, forensic accountants, actuaries and other experts to assess the value of assets and complex financial interests.",
                ]],
                ["04", "Negotiation and dispute resolution", [
                  "We develop a negotiation strategy tailored to your circumstances and financial objectives.",
                  "Our focus is on achieving practical and lasting resolutions through negotiation, mediation or collaborative family law wherever appropriate, while providing strong and strategic representation when Court proceedings are necessary.",
                  <><a href={url("sydneyMediation")} style={{ fontWeight: "600" }}>{"Learn more about family law mediation in Sydney"}</a>{"."}</>,
                ]],
                ["05", "Formalising your property settlement", [
                  "Once agreement is reached, we advise you on the most appropriate way to formalise your financial arrangements, whether through consent orders or a Binding Financial Agreement.",
                  "We prepare carefully drafted documentation that reflects the agreed terms, with a focus on providing financial certainty and protecting your interests.",
                ]],
                ["06", "Implementing your settlement", [
                  "Our role extends beyond reaching an agreement. We assist with the implementation of your property settlement, including property transfers, refinancing arrangements, superannuation splitting and settlement payments.",
                  "Where appropriate, we work alongside your accountants, financial advisers, lenders and other professional advisers to facilitate the implementation of your settlement.",
                  "We also recommend reviewing your broader financial and estate planning arrangements to ensure they reflect your changed circumstances.",
                ]],
              ] as Array<[string, string, ReactNode[]]>).map(([n, title, paras]) => (
                <li key={n} style={{ background: "#FEFDFB", padding: "24px 28px" }}>
                  <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "8px" }}>
                    {n}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 8px" }}>
                    {title}
                  </h3>
                  {paras.map((para, i) => (
                    <p key={i} style={{ ...cardP, margin: i === paras.length - 1 ? "0" : "0 0 12px" }}>
                      {para}
                    </p>
                  ))}
                </li>
              ))}
            </ol>
            <InShort>{"From your initial consultation through to the implementation of your property settlement, we provide strategic, personalised legal advice focused on protecting your financial interests and achieving greater certainty for your future."}</InShort>
            <ReviewNote>{CHANGED + " Steps numbered 01 to 06 as in Tash's copy. Step 03's \"other s-words\" reads \"other experts\" (D-05). SEO · H2 was \"What working with us actually involves\"."}</ReviewNote>
          </section>

          {/* ── When to get advice ── */}
          <section id="advice" data-screen-label="When to get advice" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={h2Style}>
              {"When should you seek legal advice?"}
            </h2>
            <P gap>{"Obtaining legal advice early can help you understand your financial entitlements, identify potential risks and make informed decisions about your future. The level of legal assistance you require will depend on your individual circumstances."}</P>
            <div data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "1px", background: "#E8E4DC", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden", marginBottom: "28px" }}>
              <div style={{ background: "#FEFDFB", padding: "24px 26px" }}>
                <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "12px" }}>
                  {"Complex financial matters"}
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 12px" }}>
                  {"When early advice is particularly important"}
                </h3>
                <p style={cardP}>{"Early strategic advice is particularly valuable where your circumstances involve:"}</p>
                <ul style={{ ...cardList, margin: "0" }}>
                  <li>{"Businesses, companies, partnerships or family trusts."}</li>
                  <li>{"Significant property portfolios or international assets."}</li>
                  <li>{"Self-managed superannuation funds."}</li>
                  <li>{"Inheritances, family gifts or substantial initial contributions."}</li>
                  <li>{"Concerns about financial disclosure or the disposal of assets."}</li>
                  <li>{"Financial abuse or coercive control."}</li>
                  <li>{"Disputed de facto relationships or approaching statutory deadlines."}</li>
                  <li>{"Existing Binding Financial Agreements."}</li>
                </ul>
              </div>
              <div style={{ background: "#FEFDFB", padding: "24px 26px" }}>
                <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "12px" }}>
                  {"Agreed financial arrangements"}
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 12px" }}>
                  {"When you have already reached agreement"}
                </h3>
                <p style={cardP}>{"Even where you and your former partner have reached agreement, obtaining independent legal advice can help you:"}</p>
                <ul style={cardList}>
                  <li>{"Understand your financial entitlements and obligations."}</li>
                  <li>{"Assess the implications of your proposed settlement."}</li>
                  <li>{"Identify potential taxation, stamp duty and superannuation considerations."}</li>
                  <li>{"Determine whether consent orders or a Binding Financial Agreement are appropriate."}</li>
                  <li>{"Ensure your financial arrangements are carefully documented and appropriately formalised."}</li>
                </ul>
                <p style={{ ...cardP, margin: "0" }}>{"Our approach is tailored to your circumstances, ensuring the legal assistance we provide is proportionate to your needs."}</p>
              </div>
            </div>
            <P>{"Property settlements often involve considerations extending beyond family law, including corporate and trust structures, superannuation legislation, asset valuations, capital gains tax and stamp duty."}</P>
            <P>{"Our Sydney family lawyers understand these complexities and take a comprehensive approach to negotiating and structuring your property settlement. Where appropriate, we work alongside your accountants, financial advisers and other experts to ensure the broader financial and commercial implications of your settlement are carefully considered."}</P>
            <P last>{"Our focus is on protecting your financial interests, providing greater certainty and achieving an outcome that reflects your long-term objectives."}</P>
            <InShort>{"Early legal advice can help protect your financial interests, particularly where complex financial structures, significant contributions or disputed assets are involved. Even agreed settlements benefit from careful legal review and appropriate formalisation."}</InShort>
            <ReviewNote>{CHANGED + " Two cards from Tash's screenshot. \"other s-words\" reads \"other experts\" (D-05). SEO · H2 was \"When should you get a lawyer involved?\"."}</ReviewNote>
          </section>
        </div>
      </div>
    </div>

    {/* ── What it costs ── */}
    <section id="costs" data-screen-label="What it costs" data-section="true" data-toc-section="true" style={{ background: "#F8F6F2" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "40px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"Clear costs from day one"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 20px", maxWidth: "24ch", textWrap: "pretty" }}>
            {"What does a property settlement cost?"}
          </h2>
          <p style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", maxWidth: "52ch", margin: "0 0 16px", textWrap: "pretty" }}>
            {"Every property settlement is different. Your legal costs will depend on your individual circumstances, the complexity of your financial arrangements and the scope of legal work required."}
          </p>
          <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#4A5A66", maxWidth: "58ch", margin: "0 0 16px" }}>
            {"From your initial consultation, we explain how our fees are calculated, provide a written estimate of anticipated legal costs and keep you informed of any material changes as your matter progresses."}
          </p>
          <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#4A5A66", maxWidth: "58ch", margin: "0" }}>
            {"Our focus is on ensuring that legal costs remain proportionate to the issues involved, while protecting your financial interests and maintaining the quality of our advice."}
          </p>
        </div>
        <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "1px", background: "#E8E4DC", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden", marginBottom: "36px", maxWidth: "900px" }}>
          {([
            ["The ability to reach agreement", "Resolving financial matters through negotiation, mediation or collaborative family law can reduce the time and costs associated with contested Court proceedings."],
            ["The complexity of your financial arrangements", "Matters involving businesses, companies, family trusts, self-managed superannuation funds, significant investment portfolios or overseas assets may require more extensive legal work and expert advice."],
            ["Expert advice and valuations", "Where independent valuations or expert financial advice are required, we explain their purpose, anticipated costs and relevance to your property settlement."],
            ["Court proceedings", "Where Court proceedings are necessary, legal costs will depend on the issues in dispute, the complexity of your matter and the stages of proceedings required. We continue to explore opportunities for resolution wherever appropriate."],
          ] as const).map(([title, text]) => (
            <div key={title} data-fee-row="true" style={{ background: "#FEFDFB", padding: "22px 26px", transition: "transform 220ms cubic-bezier(0.23,1,0.32,1), box-shadow 220ms cubic-bezier(0.23,1,0.32,1)" }}>
              <div style={{ fontSize: "17px", fontWeight: "600", color: "#1A2E40", marginBottom: "4px" }}>
                {title}
              </div>
              <div style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", maxWidth: "62ch" }}>
                {text}
              </div>
            </div>
          ))}
        </div>
        <a href="#book" data-pick-topic="fees" data-press="true" data-reveal="true" style={{ display: "inline-block", background: "#B4552F", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", textDecoration: "none" }}>
          {"Talk to us about costs"}
        </a>
        <ReviewNote>{CHANGED + " Copy and the four factors from Tash's screenshot. Two \"s-word advice\" phrases read \"expert advice\" (D-05). No figures (D-02)."}</ReviewNote>
      </div>
    </section>

    {/* ── Your lawyers ── */}
    <section data-screen-label="Your lawyers" data-section="true" style={{ background: "#FEFDFB", borderTop: "1px solid #CFE0EA" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "48px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"Who you would be working with"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0", maxWidth: "24ch", textWrap: "pretty" }}>
            {"Your property settlement lawyers in Sydney"}
          </h2>
        </div>
        <div data-person="true" data-reveal="true" style={{ display: "grid", gridTemplateColumns: "148px minmax(0,1fr)", gap: "32px", alignItems: "start", maxWidth: "860px", padding: "34px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
          <img src="/images/tash-nolan-principal-d4d3b561.webp" width={400} height={400} alt="Tash Nolan, Principal at Nolan Family Law and Mediation" loading="lazy" style={{ display: "block", width: "148px", height: "148px", borderRadius: "3px", objectFit: "cover", objectPosition: "50% 20%" }} decoding="async" />
          <div style={{ minWidth: "0" }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "0 0 6px" }}>
              {"Tash Nolan"}
            </h3>
            <div style={{ fontSize: "15px", fontWeight: "600", color: "#3A6D8C", marginBottom: "18px" }}>
              {"Principal"}
            </div>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 14px", maxWidth: "58ch" }}>
              {"Tash leads the firm's property work and is recognised in Doyle's Guide 2026 as a Recommended lawyer for High-Value & Complex Property Matters in NSW, alongside listings as a Recommended Family & Divorce Lawyer in Sydney and a Leading Parenting & Children's Matters Lawyer in NSW. That is the credential most relevant to this page: it reflects work on the settlements where the numbers and the structures are genuinely difficult."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 14px", maxWidth: "58ch" }}>
              {"She holds a Master of Applied Law in Family Law and is a Nationally Accredited Mediator, so she can take a matter through negotiation and mediation as readily as through the court. The firm has been recognised by Doyle's Guide every year since 2023."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0" }}>
              <a href={url("profile:tash-nolan")} style={{ fontWeight: "600" }}>
                {"Read Tash's full profile"}
              </a>
              {", or see "}
              <a href={url("team")} style={{ fontWeight: "600" }}>
                {"everyone at the firm"}
              </a>
              {"."}
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* ── Melbourne and related reading ── */}
    <section data-screen-label="Melbourne and related reading" data-section="true" style={{ background: "#F8F6F2", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "96px 24px" }}>
        <a href={url("melbourneProperty")} data-card="true" data-reveal="true" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "18px 32px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px 34px", color: "#1A2E40", textDecoration: "none", marginBottom: "56px" }}>
          <span style={{ minWidth: "0" }}>
            <span style={{ display: "block", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "8px" }}>
              {"In Victoria instead?"}
            </span>
            {" "}
            <span style={{ display: "block", fontFamily: "var(--font-serif)", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"Our Melbourne office also handles property settlements"}
            </span>
            {" "}
            <span style={{ display: "block", fontSize: "16px", lineHeight: "1.6", color: "#4A5A66", marginTop: "6px" }}>
              {"The framework is national, but the local practice and our Bourke Street team are set out separately"}
            </span>
          </span>
          {" "}
          <span data-arrow="true" aria-hidden="true" style={{ fontSize: "20px", color: "#3A6D8C" }}>
            {"→"}
          </span>
        </a>
        <div data-reveal="true" style={{ marginBottom: "32px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"Related reading"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(28px, 3.4vw, 38px)", lineHeight: "1.2", color: "#1A2E40", margin: "0", maxWidth: "24ch", textWrap: "pretty" }}>
            {"Going deeper on the parts that often matter most"}
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "24px" }}>
          <a href={url("article:family-law-property-settlements-is-a-50-50-split-the-starting-point")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Is a 50/50 split the starting point?"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Why there is no presumption of equal division"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("article:what-happens-to-your-super-when-you-separate")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"What happens to your super when you separate"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"How splitting works in practice"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("article:inheritances-in-family-law")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Inheritances in family law"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"When an inheritance can be drawn in"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("article:stamp-duty-exemptions-in-family-law-property-settlements")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Stamp duty exemptions"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Transferring property between separating partners"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("article:taxation-issues-arising-in-family-law-property-settlements")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Tax issues in property settlements"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Capital gains and the traps people miss"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("sydneyMediation")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Family law mediation in Sydney"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"The step that unlocks many stuck settlements"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
        </div>
        <AllGuidesLink topic="property" />
      </div>
    </section>

    {/* ── Rooms ── */}
    <section data-screen-label="Rooms" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0" }}>
        <div data-clip="true" style={{ overflow: "hidden", aspectRatio: "2 / 1", maxHeight: "520px", background: "#E8E4DC" }}>
          <img src="/images/meeting-rooms-at-25-bligh-street-sydney-where-we-c1e5d7b5.webp" width={1300} height={650} alt={`Meeting rooms at ${offices.sydney.streetShort}, Sydney, where we work through property settlements with clients`} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} decoding="async" />
        </div>
      </div>
    </section>

    {/* ── FAQ ── */}
    <section id="faq" data-screen-label="FAQ" data-section="true" data-toc-section="true" style={{ background: "#F8F6F2", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "40px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"Questions people ask us"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0", maxWidth: "24ch", textWrap: "pretty" }}>
            {"Property settlement questions, answered plainly"}
          </h2>
        </div>
        <div style={{ maxWidth: "860px", borderTop: "1px solid #E8E4DC" }}>
          {faqItems.map((f) => (
            <details key={f.q} data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
              <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
                {f.q}
                <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                  {"+"}
                </span>
              </summary>
              <div style={{ margin: "0 0 24px" }}>
                {f.paras.map((p, i) => {
                  const last = i === f.paras.length - 1 && !f.costsLink;
                  const style = { fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: last ? "0" : "0 0 14px", maxWidth: "62ch" } as const;
                  return Array.isArray(p) ? (
                    <ul key={i} style={{ ...style, paddingLeft: "1.3em" }}>
                      {p.map((item) => <li key={item} style={{ margin: "0 0 6px" }}>{item}</li>)}
                    </ul>
                  ) : (
                    <p key={i} style={style}>{p}</p>
                  );
                })}
                {f.costsLink ? (
                  <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", maxWidth: "62ch" }}>
                    <a href="#book" data-pick-topic="fees" style={{ fontWeight: "600" }}>
                      {"Talk to us about costs"}
                    </a>
                    {"."}
                  </p>
                ) : null}
              </div>
            </details>
          ))}
        </div>
        <ReviewNote>{CHANGED + " All 12 answers are Tash's (questions unchanged). The two D-69 notes are cleared: the timeframe is now her own (3 to 6 months negotiated, 18 months to 2 years contested) and the \"regularly returned\" claim is gone. \"s-word forensic accounting advice\" reads \"expert forensic accounting advice\" and \"s-word valuation\" reads \"expert valuation\" (D-05). SEO · All 12 questions are in FAQPage schema, read from the same data as the visible answers (faq.ts)."}</ReviewNote>
      </div>
    </section>

    {/* ── Consultation CTA ── */}
    <section id="book" data-screen-label="Consultation CTA" data-section="true" data-deep="true" style={{ background: "#1C2F40" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))", gap: "56px 80px", alignItems: "start" }}>
        <div data-reveal="true" style={{ minWidth: "0" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#A9C9DB", marginBottom: "18px" }}>
            {"Talk to us"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(32px, 4.6vw, 48px)", lineHeight: "1.14", color: "#FFFFFF", margin: "0 0 22px", maxWidth: "19ch", textWrap: "pretty" }}>
            {"Find out where you actually stand."}
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "1.7", color: "#E3E9EE", maxWidth: "50ch", margin: "0 0 36px", textWrap: "pretty" }}>
            {"Most people come to us with no clear idea what they are entitled to, and leave with one. Tell us a little about your situation and we will explain your options and what each would involve."}
          </p>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#C3D0DC", marginBottom: "14px" }}>
            {"When you get in touch, we will"}
          </div>
          <ul style={{ listStyle: "none", margin: "0 0 40px", padding: "0", display: "flex", flexDirection: "column", borderTop: "1px solid rgba(195,208,220,0.22)" }}>
            <li style={{ display: "flex", gap: "14px", padding: "14px 0", borderBottom: "1px solid rgba(195,208,220,0.22)", fontSize: "16px", lineHeight: "1.55", color: "#E3E9EE" }}>
              <span aria-hidden="true" style={{ color: "#A9C9DB" }}>
                {"✓"}
              </span>
              {"Run a conflict check before anything else"}
            </li>
            <li style={{ display: "flex", gap: "14px", padding: "14px 0", borderBottom: "1px solid rgba(195,208,220,0.22)", fontSize: "16px", lineHeight: "1.55", color: "#E3E9EE" }}>
              <span aria-hidden="true" style={{ color: "#A9C9DB" }}>
                {"✓"}
              </span>
              {"Explain the range a court would be likely to consider reasonable"}
            </li>
            <li style={{ display: "flex", gap: "14px", padding: "14px 0", borderBottom: "1px solid rgba(195,208,220,0.22)", fontSize: "16px", lineHeight: "1.55", color: "#E3E9EE" }}>
              <span aria-hidden="true" style={{ color: "#A9C9DB" }}>
                {"✓"}
              </span>
              {"Set out your routes to a final settlement, and what each involves"}
            </li>
            <li style={{ display: "flex", gap: "14px", padding: "14px 0", borderBottom: "1px solid rgba(195,208,220,0.22)", fontSize: "16px", lineHeight: "1.55", color: "#E3E9EE" }}>
              <span aria-hidden="true" style={{ color: "#A9C9DB" }}>
                {"✓"}
              </span>
              {"Tell you how our fees work, and put an estimate in writing"}
            </li>
          </ul>
          <PhoneLink office="sydney" location="body" position="contact" style={{ display: "inline-block", fontFamily: "var(--font-serif)", fontSize: "30px", color: "#FFFFFF", marginBottom: "10px" }}>
            {offices.sydney.phoneDisplay}
          </PhoneLink>
          <div style={{ fontSize: "15px", lineHeight: "1.65", color: "#C3D0DC" }}>
            {offices.sydney.addressDisplay}
            <br />
            {"In person, by phone or by video"}
          </div>
        </div>
        <div data-reveal="true" data-form-card="true" style={{ minWidth: "0", background: "#FEFDFB", borderRadius: "3px", padding: "40px" }}>
          <div data-form-success="" hidden>
            <div role="status" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "0" }}>
                {"Thank you. We have your message."}
              </h3>
              <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0" }}>
                {"A member of our Sydney team will contact you within one business day, using the method you chose. If something is urgent, please call us."}
              </p>
              <button type="button" data-action="resetForm" data-press="true" style={{ alignSelf: "flex-start", minHeight: "48px", padding: "0 22px", border: "1px solid #BFC8D2", borderRadius: "2px", background: "transparent", color: "#1A2E40", fontFamily: "var(--font-sans)", fontSize: "15px", fontWeight: "600", cursor: "pointer" }}>
                {"Send another enquiry"}
              </button>
            </div>
          </div>
          <div data-form-wrap="">
            <EnquiryForm office="sydney" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40" }}>
                {"Send us a confidential enquiry"}
              </div>
              <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"What should we call you? "}
                <input data-field="true" type="text" required autoComplete="name" style={{ fontFamily: "var(--font-sans)", fontSize: "16px", fontWeight: "400", color: "#1A2E40", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "2px", padding: "14px 16px", minHeight: "22px" }} name="name" />
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: "20px" }}>
                <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600", color: "#1A2E40", minWidth: "0" }}>
                  {"Phone "}
                  <input data-field="true" type="tel" autoComplete="tel" style={{ fontFamily: "var(--font-sans)", fontSize: "16px", fontWeight: "400", color: "#1A2E40", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "2px", padding: "14px 16px", minWidth: "0" }} name="phone" />
                </label>
                {" "}
                <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600", color: "#1A2E40", minWidth: "0" }}>
                  {"Email "}
                  <input data-field="true" type="email" autoComplete="email" style={{ fontFamily: "var(--font-sans)", fontSize: "16px", fontWeight: "400", color: "#1A2E40", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "2px", padding: "14px 16px", minWidth: "0" }} name="email" />
                </label>
              </div>
              <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"What would you like to talk about?"}
                <select data-field="true" name="topic" style={{ fontFamily: "var(--font-sans)", fontSize: "16px", fontWeight: "400", color: "#1A2E40", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "2px", padding: "14px 16px", minHeight: "52px" }}>
                  <option value="entitlement">
                    {"What I am entitled to"}
                  </option>
                  <option value="consent">
                    {"Consent orders or a financial agreement"}
                  </option>
                  <option value="complex">
                    {"A business, trust or self managed super fund"}
                  </option>
                  <option value="stuck">
                    {"We cannot reach agreement"}
                  </option>
                  <option value="fees">
                    {"Fees and how this works"}
                  </option>
                  <option value="other">
                    {"Something else"}
                  </option>
                </select>
              </label>
              <fieldset style={{ border: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
                <legend style={{ padding: "0", marginBottom: "10px", fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                  {"Where are you up to?"}
                </legend>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }}>
                  <label style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", fontSize: "15px", color: "#2C3E50", cursor: "pointer" }}>
                    <input type="radio" name="stage" value="recent" style={{ width: "18px", height: "18px", accentColor: "#1A2E40", margin: "0" }} />
                    {"Recently separated"}
                  </label>
                  {" "}
                  <label style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", fontSize: "15px", color: "#2C3E50", cursor: "pointer" }}>
                    <input type="radio" name="stage" value="agreed" style={{ width: "18px", height: "18px", accentColor: "#1A2E40", margin: "0" }} />
                    {"We agree in principle"}
                  </label>
                  {" "}
                  <label style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", fontSize: "15px", color: "#2C3E50", cursor: "pointer" }}>
                    <input type="radio" name="stage" value="unsure" defaultChecked style={{ width: "18px", height: "18px", accentColor: "#1A2E40", margin: "0" }} />
                    {"Not sure yet"}
                  </label>
                </div>
              </fieldset>
              <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                <span>
                  {"Anything you would like us to know? "}
                  <span style={{ fontWeight: "400", color: "#4A5A66" }}>
                    {"Optional. Share only what you are comfortable with."}
                  </span>
                </span>
                <textarea data-field="true" rows={4} style={{ fontFamily: "var(--font-sans)", fontSize: "16px", fontWeight: "400", lineHeight: "1.55", color: "#1A2E40", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "2px", padding: "14px 16px", resize: "vertical" }} name="message" />
              </label>
              <fieldset style={{ border: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
                <legend style={{ padding: "0", marginBottom: "10px", fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                  {"Is it safe for us to leave a message?"}
                </legend>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }}>
                  <label style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", fontSize: "15px", color: "#2C3E50", cursor: "pointer" }}>
                    <input type="radio" name="safe" value="yes" defaultChecked style={{ width: "18px", height: "18px", accentColor: "#1A2E40", margin: "0" }} />
                    {"Yes"}
                  </label>
                  {" "}
                  <label style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", fontSize: "15px", color: "#2C3E50", cursor: "pointer" }}>
                    <input type="radio" name="safe" value="no" style={{ width: "18px", height: "18px", accentColor: "#1A2E40", margin: "0" }} />
                    {"No, please only speak to me"}
                  </label>
                </div>
              </fieldset>
              <button type="submit" data-press="true" style={{ minHeight: "56px", padding: "18px 34px", border: "none", borderRadius: "2px", background: "#B4552F", color: "#FFFFFF", fontFamily: "var(--font-sans)", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", cursor: "pointer" }}>
                {"Send confidentially"}
              </button>
              <p style={{ fontSize: "14px", lineHeight: "1.55", color: "#4A5A66", margin: "0" }}>
                {"Your enquiry is confidential and goes only to our Sydney team. Sending it does not commit you or the other party to anything."}
              </p>
            </EnquiryForm>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
