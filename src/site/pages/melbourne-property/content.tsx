/**
 * Page sections for "melbourne-property", converted from export/property-settlement-melbourne.html
 * by tools/convert-prototype.mjs --notes and then maintained by hand (shared MidPrompt and
 * CtaBand, the hub's photo files, LiveLink for the two D-28 articles). The copy is the approved copy:
 * change wording only with Ben's sign-off. URLs come from the routes file and office details
 * from the office config, never from this file.
 */
import type { ReactNode } from 'react';
import { url, isLive } from '@/config/routes';
import { offices } from '@/config/offices';
import { PhoneLink } from '@/components/PhoneLink';
import { ReviewNote } from '@/components/ReviewNote';
import { LiveLink } from '@/components/LiveLink';
import { MidPrompt } from '@/components/MidPrompt';
import { CtaBand } from '@/components/CtaBand';
import { Picture } from '@/components/Picture';
import { images } from '@/site/images';
import { AllGuidesLink } from '@/components/RelatedGuides';

// Shared styles for the guide sections, so Tash's 13 Dec copy (lists, sub-headings) matches the
// page's existing paragraphs and "In short" boxes exactly.
const pStyle = { fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" } as const;
const P = ({ children, last }: { children: ReactNode; last?: boolean }) => (
  <p data-reveal="true" style={last ? { ...pStyle, margin: "0" } : pStyle}>{children}</p>
);
const H3 = ({ children }: { children: ReactNode }) => (
  <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40", margin: "36px 0 14px", textWrap: "pretty" }}>{children}</h3>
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
const CHANGED = "CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Property settlement lawyers in Melbourne page\"), applied 13 Dec.";

export function Content() {
  return (
    <>

    {/* ── Hero ── */}
    <section data-screen-label="Hero" style={{ background: "#F8F6F2" }}>
      <div data-hero-grid="true" style={{ maxWidth: "1240px", margin: "0 auto", padding: "88px 24px 72px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "64px", alignItems: "start" }}>
        <div style={{ minWidth: "0" }}>
          <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "26px" }}>
            {"Melbourne · Property and finances"}
          </div>
          <h1 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(40px, 5.4vw, 72px)", lineHeight: "1.06", letterSpacing: "-0.015em", color: "#1A2E40", margin: "0 0 26px", maxWidth: "17ch", textWrap: "pretty" }}>
            {"Property settlement lawyers in Melbourne"}
          </h1>
          <p data-reveal="true" style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", maxWidth: "52ch", margin: "0 0 20px", textWrap: "pretty" }}>
            {"Separation can bring considerable uncertainty about your financial future. You may be concerned about retaining the family home, protecting your business interests, preserving an inheritance or understanding how your assets, liabilities and superannuation will be divided."}
          </p>
          <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "14px", margin: "0 0 38px", maxWidth: "56ch" }}>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Every relationship is different, and an appropriate property settlement requires a considered understanding of your financial circumstances, contributions and future needs."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, our Melbourne family lawyers provide strategic and personalised advice across all aspects of property settlement, from straightforward financial arrangements to complex, high-net-worth matters involving business interests, companies, family trusts, investment portfolios and superannuation."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"We work with you to understand your financial position, identify your priorities and develop a legal strategy that protects your interests. Our focus is on achieving fair and practical outcomes through negotiation and mediation wherever possible, while providing strong and experienced representation when Court proceedings are necessary."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Led by Partner, Anastasia Simes and based at "}
              {offices.melbourne.streetShort}
              {" in the Melbourne CBD, our Melbourne team is committed to helping you resolve your financial matters with clarity, confidence and a focus on your long-term financial security."}
            </p>
          </div>
          <div data-reveal="true" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a href="#book" data-press="true" data-pick-topic="property" data-cta-position="hero" style={{ background: "#B4552F", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", textDecoration: "none" }}>
              {"Talk to us"}
            </a>
            {" "}
            <PhoneLink office="melbourne" location="body" position="hero" data-click-location="body" data-cta-position="hero" data-press="true" style={{ border: "1px solid #BFC8D2", color: "#1A2E40", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", background: "rgba(248,246,242,0.6)", textDecoration: "none" }}>
              {offices.melbourne.phoneDisplay}
            </PhoneLink>
          </div>
        </div>
        <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div data-clip="true" style={{ position: "relative", overflow: "hidden", borderRadius: "3px", aspectRatio: "4 / 4.2", maxHeight: "560px", background: "linear-gradient(180deg, #DCE9F0 0%, #E8E4DC 100%)" }}>
            <img data-hero-img="true" src="/images/anastasia-simes-partner-who-leads-nolan-family-l-51ac1b30.webp" width={450} height={450} alt="Anastasia Simes, Partner, who leads Nolan Family Law and Mediation's Melbourne office" style={{ position: "absolute", left: "50%", bottom: "0", transformOrigin: "50% 100%", width: "88%", maxWidth: "470px", height: "auto", translate: "-50% 0" }} fetchPriority="high" decoding="async" />
            <div style={{ position: "absolute", left: "18px", bottom: "18px", background: "rgba(254,253,251,0.94)", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "12px 16px" }}>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: "19px", color: "#1A2E40" }}>
                {"Anastasia Simes"}
              </div>
              <div style={{ fontSize: "14px", color: "#4A5A66" }}>
                {"Partner · Melbourne"}
              </div>
            </div>
          </div>
          <div data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 100px), 1fr))", gap: "1px", background: "#E8E4DC", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden" }}>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Married and de facto couples"}
              </div>
            </div>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Agreement first, court if needed"}
              </div>
            </div>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Bourke Street or by video"}
              </div>
            </div>
          </div>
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
          <a href={url("melbourneHub")} style={{ color: "#4A5A66" }}>
            {"Melbourne"}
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
            {"Written with "}
            <a href={url("profile:anastasia-simes")} style={{ color: "#1A2E40", fontWeight: "600" }}>
              {"Anastasia Simes"}
            </a>
            {", Partner · Reviewed by "}
            <a href={url("profile:tash-nolan")} style={{ color: "#1A2E40", fontWeight: "600" }}>
              {"Tash Nolan"}
            </a>
            {", Principal · Updated December 2026"}
          </span>
        </nav>
        <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(26px, 3.2vw, 36px)", lineHeight: "1.2", color: "#1A2E40", margin: "0 0 40px", maxWidth: "30ch", textWrap: "pretty" }}>
          {"Considered legal advice to protect your financial interests and help you plan for your future."}
        </h2>
        <aside aria-labelledby="quick-answer" data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px 56px", padding: "40px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
          <div>
            <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "14px" }}>
              {"Quick answer"}
            </div>
            <h3 id="quick-answer" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "0", textWrap: "pretty" }}>
              {"How does property settlement work in Victoria?"}
            </h3>
          </div>
          <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", maxWidth: "62ch", textWrap: "pretty" }}>
            {"Separating couples in Victoria divide their property under the federal Family Law Act 1975, whether they were married or in a de facto relationship that ended on or after 1 March 2009. Everything either of you owns or owes goes into the picture, including superannuation. There is no automatic 50/50 split: since 10 June 2025 the Act sets out what the court weighs, including contributions, each person's future circumstances, the economic effect of family violence and any wasted assets. Married couples generally have 12 months from when a divorce order takes effect to apply to the court, and de facto couples two years from separation. Most settle by agreement and make it binding with consent orders or a financial agreement."}
          </p>
        </aside>
        <ReviewNote>{CHANGED + " Tash (13 Dec): the answer copy is fine and a question heading is to go in. The question wording is ours (question for Ben), as on the Sydney property page. Sub-heading above is Tash's new line."}</ReviewNote>
      </div>
    </section>

    {/* ── Accreditations ── */}
    <section data-screen-label="Accreditations" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC", borderBottom: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "56px 24px" }}>
        <div data-reveal="true" style={{ textAlign: "center", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "32px" }}>
          {"Recognised and accredited"}
        </div>
        <div data-badge-grid="true" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0,1fr))", alignItems: "center", gap: "32px 32px", maxWidth: "860px", margin: "0 auto" }}>
          <div data-reveal="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80px", minWidth: "0" }}>
            <img src="/images/doyle-s-guide-to-the-australian-legal-profession-58751f82.webp" width={716} height={156} alt="Doyle's Guide to the Australian Legal Profession" loading="lazy" style={{ display: "block", height: "34px", width: "auto", maxWidth: "100%", objectFit: "contain", mixBlendMode: "multiply" }} decoding="async" />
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
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <ReviewNote>{"BEN · Q-16 (Q-12 in the design log): the Law Institute of Victoria badge goes in only once membership is confirmed (you believe both the firm and Anastasia are members, 22 Nov). Official artwork needed."}</ReviewNote>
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
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 18px", maxWidth: "24ch", textWrap: "pretty" }}>
            {"Whatever brought you here, start with what matters most."}
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "1.7", color: "#4A5A66", margin: "0", maxWidth: "56ch", textWrap: "pretty" }}>
            {"Understanding your financial position is an important step towards planning your future. Explore the information most relevant to your circumstances."}
          </p>
        </div>
        <div data-route-cards="6" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "24px" }}>
          {([
            ["#consent-vs-bfa", "We've reached an agreement and want to formalise it", "Understand how consent orders or a Binding Financial Agreement can provide financial certainty."],
            ["#divide", "I'm unsure about my financial entitlements", "Understand how assets, liabilities, contributions and future circumstances are considered in a property settlement."],
            ["#timelimits", "I'm concerned about the time limits", "Understand the time limits that apply to property settlement and maintenance following separation or divorce."],
            ["#home", "I'm unsure what will happen to the family home", "Explore your options for retaining, selling or transferring ownership of the family home."],
            ["#safety", "I've experienced family violence or financial abuse", "Understand how family violence and financial abuse may affect your property settlement. In an emergency, call 000."],
            ["#defacto", "We've separated from a de facto relationship", "Understand your financial rights, entitlements and obligations following the breakdown of a de facto relationship in Victoria."],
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
        <ReviewNote>{CHANGED + " Cards keep the arrow used on every other page; Tash's screenshot shows \"Learn more →\" (question for Ben). Card 5 names 000 only, as before; support services sit in #safety."}</ReviewNote>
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
              {"What it covers"}
            </a>
            {" "}
            <a href="#timelimits" data-toc-link="timelimits" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Time limits"}
            </a>
            {" "}
            <a href="#divide" data-toc-link="divide" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"How it is decided"}
            </a>
            {" "}
            <a href="#consent-vs-bfa" data-toc-link="consent-vs-bfa" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Making it final"}
            </a>
            {" "}
            <a href="#super" data-toc-link="super" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Superannuation"}
            </a>
            {" "}
            <a href="#home" data-toc-link="home" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"The home"}
            </a>
            {" "}
            <a href="#safety" data-toc-link="safety" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Family violence"}
            </a>
            {" "}
            <a href="#defacto" data-toc-link="defacto" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"De facto couples"}
            </a>
            {" "}
            <a href="#wills" data-toc-link="wills" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Wills"}
            </a>
            {" "}
            <a href="#before-court" data-toc-link="before-court" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Before court"}
            </a>
            {" "}
            <a href="#court" data-toc-link="court" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Court in Melbourne"}
            </a>
            {" "}
            <a href="#two-states" data-toc-link="two-states" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Two states"}
            </a>
            {" "}
            <a href="#how" data-toc-link="how" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"How we help"}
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
                {"What it covers"}
              </a>
              {" "}
              <a href="#timelimits" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Time limits"}
              </a>
              {" "}
              <a href="#divide" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"How it is decided"}
              </a>
              {" "}
              <a href="#consent-vs-bfa" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Making it final"}
              </a>
              {" "}
              <a href="#super" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Superannuation"}
              </a>
              {" "}
              <a href="#home" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"The home"}
              </a>
              {" "}
              <a href="#safety" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Family violence"}
              </a>
              {" "}
              <a href="#defacto" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"De facto couples"}
              </a>
              {" "}
              <a href="#wills" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Wills"}
              </a>
              {" "}
              <a href="#before-court" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Before court"}
              </a>
              {" "}
              <a href="#court" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Court in Melbourne"}
              </a>
              {" "}
              <a href="#two-states" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Two states"}
              </a>
              {" "}
              <a href="#how" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"How we help"}
              </a>
              {" "}
              <a href="#faq" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Questions"}
              </a>
            </nav>
          </details>

          {/* ── What it covers ── */}
          {/* ── What it covers ── */}
          <section id="what" data-screen-label="What it covers" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What does a property settlement cover in Victoria?"}
            </h2>
            <P>{"A property settlement addresses the division of assets, liabilities and financial interests following the breakdown of a marriage or de facto relationship."}</P>
            <P>{"While property settlements in Victoria are governed by federal family law, Victorian legislation may also be relevant when transferring property ownership, determining stamp duty exemptions and addressing family violence matters."}</P>
            <P>{"A property settlement may involve a broad range of assets and financial interests, including:"}</P>
            <List items={[
              "The family home and investment properties.",
              "Bank accounts, savings and investments.",
              "Shares and investment portfolios.",
              "Business interests, companies and family trusts.",
              "Superannuation, including self-managed superannuation funds.",
              "Vehicles and other personal assets.",
              "Inheritances, gifts and assets acquired before the relationship.",
              "Mortgages, loans and other liabilities.",
            ]} />
            <P>{"Assets held in one person's name are not necessarily excluded from a property settlement. Similarly, assets acquired before the relationship or received by way of inheritance or gift may be relevant when determining an appropriate division of property."}</P>
            <P>{"The treatment of these assets will depend on the nature of the asset, the circumstances of the relationship, each person's contributions and their current and future circumstances."}</P>
            <P>{"Importantly, property settlement and divorce are separate legal processes. You do not need to wait until you are divorced to resolve your financial matters, and obtaining a divorce does not automatically divide your assets or liabilities."}</P>
            <P>{"Our Melbourne family lawyers provide tailored advice across all aspects of property settlement, including complex financial matters involving businesses, corporate entities, trusts and significant investment portfolios."}</P>
            <P last>
              <a href={url("melbourneHub")} style={{ fontWeight: "600" }}>
                {"Learn more about family law and separation in Melbourne"}
              </a>
            </P>
            <InShort>{"Property settlement in Victoria follows the federal Family Law Act. The pool includes everything either of you owns or owes, super included, and it is a separate process from divorce."}</InShort>
            <ReviewNote>{CHANGED + " Tash gave no new \"In short\" here, so the existing one stays."}</ReviewNote>
          </section>

          {/* ── Time limits ── */}
          <section id="timelimits" data-screen-label="Time limits" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How long do I have to finalise my property settlement?"}
            </h2>
            <P>{"Different time limits apply to property settlement and maintenance proceedings depending on whether you were married or in a de facto relationship."}</P>
            <H3>{"Married couples"}</H3>
            <P>{"You generally have 12 months from the date your divorce becomes final to commence Court proceedings for property settlement or spousal maintenance."}</P>
            <H3>{"De facto couples"}</H3>
            <P>{"You generally have two years from the breakdown of your relationship to commence Court proceedings for property settlement or partner maintenance."}</P>
            <P>{"These time limits also apply to applications for consent orders. Binding Financial Agreements are not subject to the same statutory time limits, although we recommend resolving and formalising your financial arrangements as early as practicable."}</P>
            <P>{"If the applicable time limit has expired, you will generally need to obtain the Court's permission to commence proceedings out of time. Permission is not automatically granted and will depend on your individual circumstances."}</P>
            <P>{"Establishing your date of separation is particularly important for de facto couples. Where there is uncertainty about this date, including circumstances involving separation under one roof, obtaining legal advice early can help clarify your position."}</P>
            <P last>{"Our Melbourne family lawyers can advise you on the time limits applicable to your circumstances and the appropriate steps to protect your financial interests."}</P>
            <InShort>{"12 months from a divorce order taking effect, or two years from the end of a de facto relationship. After that you need the court's permission, which is never guaranteed."}</InShort>
            <ReviewNote>{CHANGED + " Tash gave no new \"In short\" here, so the existing one stays."}</ReviewNote>
          </section>

          {/* ── How it is decided ── */}
          <section id="divide" data-screen-label="How it is decided" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How is property divided under the current family law framework?"}
            </h2>
            <P>{"There is no prescribed formula for dividing property following separation, nor is there an automatic entitlement to an equal division of assets. Each property settlement is determined by reference to the individual circumstances of the parties."}</P>
            <P>{"Changes to Australian family law that came into effect on 10 June 2025 provide a clearer legislative framework for determining property settlements for both married and de facto couples."}</P>
            <P>{"When determining an appropriate property settlement, the Court considers:"}</P>
            <List items={[
              <><B>{"Assets and liabilities:"}</B>{" Identifying and valuing the parties' assets, liabilities and superannuation interests."}</>,
              <><B>{"Contributions:"}</B>{" Assessing the financial and non-financial contributions made by each person before, during and after the relationship, including contributions as a homemaker or parent."}</>,
              <><B>{"Current and future circumstances:"}</B>{" Considering each person's age, health, earning capacity, financial resources and responsibilities for caring for children, including their housing needs."}</>,
              <><B>{"A just and equitable outcome:"}</B>{" Determining whether the proposed division of property is fair and appropriate in all the circumstances."}</>,
            ]} />
            <p data-reveal="true" style={{ ...pStyle, margin: "0 0 28px" }}>
              {"The June 2025 reforms also expressly recognise several important considerations that may affect the outcome of a property settlement, including:"}
            </p>
            <div data-reveal="true" data-table-scroll="true" style={{ overflowX: "auto", marginBottom: "28px", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
              <table style={{ width: "100%", minWidth: "560px", borderCollapse: "collapse", fontSize: "16px", background: "#FEFDFB" }}>
                <caption style={{ captionSide: "top", textAlign: "left", padding: "18px 22px 0", fontSize: "14px", color: "#4A5A66" }}>
                  {"What the Family Law Act now names expressly, since 10 June 2025"}
                </caption>
                <thead>
                  <tr>
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }}>
                      {"What the Act now names"}
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }}>
                      {"What it means in plain terms"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"The economic effect of family violence"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Where violence or control made it harder for someone to contribute, or affects their future, the court can take that into account"}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Wastage"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Money or property one person ran down deliberately or recklessly, for example through gambling, can be weighed against them"}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Liabilities"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Debts are part of the assessment from the start, not an afterthought"}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Housing the children"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"The need to provide a home for children under 18 is a listed consideration"}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", verticalAlign: "top" }}>
                      {"Companion animals"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", verticalAlign: "top" }}>
                      {"Pets are dealt with separately from other property. If you cannot agree, the court can decide who keeps a pet, considering matters such as who has cared for it"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <P>{"The Court does not apply a rigid formula when determining a property settlement. Each outcome depends on the individual circumstances of the relationship, including its duration, the financial and non-financial contributions made by each person, and their current and future circumstances."}</P>
            <P>{"The length of the relationship, assets brought into the relationship, inheritances and significant financial contributions may all influence the outcome. However, no single factor determines how property will be divided."}</P>
            <P last>{"Obtaining tailored legal advice can help you understand how these considerations apply to your circumstances and what may constitute a just and equitable property settlement."}</P>
            <InShort>{"There is no automatic 50/50 division. Property settlements reflect each person's contributions and current and future circumstances, including the economic impact of family violence, material wastage of assets, liabilities and children's housing needs. Separate considerations apply to family pets."}</InShort>
            <ReviewNote>{CHANGED + " The table of what the Act now names expressly is unchanged (Tash's copy runs straight into it)."}</ReviewNote>
          </section>

          {/* ── Making it final ── */}
          <section id="consent-vs-bfa" data-screen-label="Making it final" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How do we make our property settlement legally binding?"}
            </h2>
            <P>{"Reaching an agreement about your financial arrangements is an important step following separation. However, an informal agreement may not provide the legal protection or financial certainty you need."}</P>
            <P>{"There are two principal ways to formalise your property settlement under Australian family law."}</P>
            <H3>{"Consent orders"}</H3>
            <P>{"Consent orders are agreed financial arrangements that are approved by the Federal Circuit and Family Court of Australia."}</P>
            <P>{"An application is made to the Court, together with the proposed orders setting out how your assets, liabilities and superannuation will be divided. The Court must be satisfied that the proposed property settlement is just and equitable before making the orders."}</P>
            <P>{"In most circumstances, you will not need to attend Court. Once made, consent orders are legally binding and enforceable."}</P>
            <H3>{"Binding Financial Agreements"}</H3>
            <P>{"A Binding Financial Agreement allows you to formalise your financial arrangements by way of a private agreement without seeking Court approval."}</P>
            <P>{"Each party must receive independent legal advice before signing the agreement, and the agreement must satisfy specific legal requirements to be binding."}</P>
            <H3>{"Which option is right for me?"}</H3>
            <P>{"The most appropriate way to formalise your property settlement will depend on your individual circumstances, the nature and complexity of your financial arrangements and the terms of your agreement."}</P>
            <p data-reveal="true" style={{ ...pStyle, margin: "0 0 28px" }}>
              {"Our Melbourne family lawyers can advise you on the advantages and limitations of each option and prepare the necessary documentation to provide greater financial certainty and protect your interests moving forward."}
            </p>
            <div data-reveal="true" data-table-scroll="true" style={{ overflowX: "auto", marginBottom: "28px", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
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
                  {([
                    ["What it is", "Legally binding Court orders reflecting your agreed financial arrangements.", "A private agreement made under the Family Law Act."],
                    ["Court approval", "Required. The Court must be satisfied that the property settlement is just and equitable.", "Not required. The agreement must satisfy specific legal requirements."],
                    ["Independent legal advice", "Strongly recommended but not mandatory.", "Each party must receive independent legal advice before signing, subject to limited statutory exceptions."],
                    ["Privacy", "Filed with the Court but not ordinarily available to the general public.", "Generally remains private and is not filed with the Court."],
                    ["When it takes effect", "When the Court makes the orders, subject to their terms.", "When the relevant legal requirements and any applicable conditions are satisfied."],
                    ["Can it be challenged?", "May be set aside in limited circumstances prescribed by law.", "May be challenged or set aside on specified legal grounds."],
                    ["When it may be appropriate", "Where parties seek Court-approved, legally enforceable financial arrangements.", "Where parties prefer a private agreement or require greater flexibility in structuring their financial arrangements."],
                  ] as const).map(([row, consent, bfa], i, rows) => {
                    const border = i < rows.length - 1 ? "1px solid #E8E4DC" : undefined;
                    return (
                      <tr key={row}>
                        <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: border, verticalAlign: "top" }}>
                          {row}
                        </th>
                        <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: border, verticalAlign: "top" }}>
                          {consent}
                        </td>
                        <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: border, verticalAlign: "top" }}>
                          {bfa}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <P>{"Both consent orders and Binding Financial Agreements can provide financial certainty and legal protection following separation. The most appropriate option will depend on your individual circumstances, the nature and complexity of your financial arrangements and your objectives."}</P>
            <P>{"Our Melbourne family lawyers will explain the advantages and limitations of each approach, provide a considered recommendation and help you make an informed decision about how best to formalise your property settlement."}</P>
            <P last>
              {"If you are considering protecting your financial interests before or during a relationship, rather than following separation, our page on "}
              <a href={url("melbournePrenups")} style={{ fontWeight: "600" }}>
                {"prenups and Binding Financial Agreements in Melbourne"}
              </a>
              {" provides further information."}
            </P>
            <InShort>{"Informal agreements may not provide lasting legal protection. Consent orders and Binding Financial Agreements offer two ways to formalise your property settlement, providing greater financial certainty and protection against future claims."}</InShort>
            <ReviewNote>{CHANGED + " Table rows from Tash's screenshot; the em dash in her table title is a colon here (the build rejects em dashes). SEO · #consent-vs-bfa kept to match the Sydney page (a possible /consent-orders/ target, Q-3). The table scrolls inside its own container on phones."}</ReviewNote>
          </section>

          {/* ── Superannuation ── */}
          <section id="super" data-screen-label="Superannuation" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What happens to superannuation following separation?"}
            </h2>
            <P>{"Superannuation can represent a significant part of your financial assets and is treated as property for family law purposes, even though access to it is generally restricted until retirement or another condition of release is satisfied."}</P>
            <P>{"There are several ways superannuation can be dealt with as part of your property settlement:"}</P>
            <List items={[
              <><B>{"Superannuation splitting:"}</B>{" A portion of one person's superannuation entitlement can be allocated to the other through consent orders, Court orders or a Binding Financial Agreement."}</>,
              <><B>{"Retaining existing superannuation:"}</B>{" Each person may retain their own superannuation, with the division of other assets adjusted as part of the overall property settlement."}</>,
              <><B>{"Superannuation flagging:"}</B>{" In certain circumstances, a flagging arrangement may be used to prevent payment of a superannuation benefit until the parties' entitlements are determined."}</>,
            ]} />
            <P>{"Superannuation is not necessarily treated in the same way as readily accessible assets, such as savings or investments. Its treatment will depend on your individual circumstances, including your age, financial position, the nature of your superannuation interests and when you may be able to access them."}</P>
            <P>{"More complex superannuation arrangements, including defined benefit schemes and self-managed superannuation funds, may require expert valuations and additional legal and financial considerations."}</P>
            <P last>{"Our Melbourne family lawyers can advise you on how your superannuation should be considered within your overall property settlement, taking into account both your immediate financial needs and long-term financial security."}</P>
            <InShort>{"Super can be split, left in place with other assets adjusted, or flagged. There is no automatic discount, and defined benefit schemes need special valuation."}</InShort>
            <ReviewNote>{CHANGED + " Tash's \"s-word valuations\" reads \"expert valuations\" (D-05 word, which the build rejects). Tash gave no new \"In short\" here, so the existing one stays."}</ReviewNote>
          </section>

          {/* ── The home and Victorian land ── */}
          <section id="home" data-screen-label="The home and Victorian land" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Can I keep the family home following separation?"}
            </h2>
            <P>{"The family home often holds considerable financial and emotional significance. You may be concerned about maintaining stability for your children, remaining in familiar surroundings or whether you can afford to retain the property following separation."}</P>
            <P>{"There is no requirement for the family home to be sold as part of a property settlement. Depending on your circumstances, options may include:"}</P>
            <List items={[
              "Retaining the family home and paying your former partner an agreed settlement amount",
              "Selling the property and dividing the net proceeds",
              "Retaining the property as part of a broader division of assets, liabilities and superannuation",
              "Agreeing to defer the sale or transfer of the property for a specified period, where appropriate",
            ]} />
            <P>{"Your ability to retain the family home will depend on your financial circumstances, borrowing capacity, ongoing affordability and the terms of your overall property settlement."}</P>
            <H3>{"Transferring property ownership in Victoria"}</H3>
            <P>{"Where your property settlement involves a transfer of ownership, the change in title is registered through Land Use Victoria. The transfer may be supported by consent orders, Court orders or a Binding Financial Agreement."}</P>
            <P>{"In Victoria, eligible property transfers arising from the breakdown of a marriage or de facto relationship may be exempt from land transfer duty, commonly known as stamp duty. This exemption may extend beyond the family home to investment properties and other real estate, provided the relevant legislative requirements are satisfied."}</P>
            <P>{"We can advise you on the appropriate structure of your property settlement and work with your financial advisers, lenders and conveyancing professionals where necessary."}</P>
            <H3>{"Who can remain in the family home following separation?"}</H3>
            <P>{"You do not necessarily need to leave the family home because your relationship has ended. Interim living arrangements may be agreed between you and your former partner or, where agreement cannot be reached, determined by the Court in appropriate circumstances."}</P>
            <P>{"Where there are concerns about family violence or safety, additional legal protections may be available, including family violence intervention orders that restrict a person's access to the home."}</P>
            <P last>{"Our Melbourne family lawyers can help you understand your options, protect your financial interests and work towards an arrangement that takes into account your housing needs and long-term financial security."}</P>
            <InShort>{"The home can be kept, sold or transferred. A Victorian title changes through Land Use Victoria, and the State Revenue Office exempts transfers made solely because of a relationship breakdown, if its conditions are met."}</InShort>
            <ReviewNote>{CHANGED + " Tash gave no new \"In short\" here, so the existing one stays (it still names the State Revenue Office, which her body copy no longer does). No duty figure is given, deliberately (D-02)."}</ReviewNote>
          </section>

          {/* ── Mid-page prompt ── (shared with the hubs, D-31) */}
          <MidPrompt office="melbourne" img={images.anastasia} objectPosition="50% 12%" heading="Not sure where your situation fits?" text="A first conversation with our Melbourne team is confidential, and you do not need your figures in order before you call." cta="Talk to us" topic="property" />

          {/* ── Family violence ── */}
          <section id="safety" data-screen-label="Family violence" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How does family violence affect a property settlement?"}
            </h2>
            <P>{"If you or your children are in immediate danger, call 000."}</P>
            <P>{"Family violence can take many forms, including physical violence, emotional abuse, coercive and controlling behaviour, and financial abuse."}</P>
            <P>{"Financial abuse may include restricting access to money, preventing a partner from working, controlling financial decisions or incurring debts in another person's name without their consent."}</P>
            <H3>{"The impact of family violence on property settlement"}</H3>
            <P>{"Changes to Australian family law that came into effect on 10 June 2025 expressly recognise the economic impact of family violence when determining property settlements."}</P>
            <P>{"The Court considers, where relevant, how family violence has affected a person's ability to contribute financially or otherwise during the relationship, as well as its impact on their current and future circumstances."}</P>
            <P>{"Our Melbourne family lawyers can help you understand how these considerations may apply to your property settlement and advise you on the information and supporting evidence that may be relevant, without compromising your safety."}</P>
            <H3>{"Family violence intervention orders in Victoria"}</H3>
            <P>{"In Victoria, family violence intervention orders are generally made by the Magistrates' Court of Victoria and can provide important protections for individuals and their families."}</P>
            <P>{"An intervention order may include conditions restricting a person's contact with you or excluding them from the family home. While these orders do not determine the division of property, they may affect interim living arrangements and the way your family law matter progresses."}</P>
            <H3>{"Resolving financial matters safely"}</H3>
            <P>{"Negotiation and mediation may not be appropriate in every circumstance, particularly where there has been family violence, coercive control or a significant imbalance of power."}</P>
            <P>{"Exceptions to the usual requirements to attempt dispute resolution before commencing Court proceedings may apply where there are concerns about family violence or safety."}</P>
            <P>{"At Nolan Family Law & Mediation, we provide confidential, sensitive and personalised legal advice. Our Melbourne team can help you understand your legal options, protect your financial interests and determine an appropriate pathway towards resolving your matter."}</P>
            <P>{"We can arrange consultations and discuss safe methods of communication, taking into account your individual circumstances."}</P>
            <p data-reveal="true" style={{ ...pStyle, margin: "0 0 28px" }}>
              {"Family violence support is also available through "}
              <a href="https://www.orangedoor.vic.gov.au/" target="_blank" rel="noopener" style={{ fontWeight: "600" }}>
                {"The Orange Door"}
              </a>
              {", a free Victorian service providing assistance to individuals, children and families experiencing family violence."}
            </p>
            {isLive("articleFamilyViolencePropertyVictoria") && (
            <p data-reveal="true" data-live-only="articleFamilyViolencePropertyVictoria" style={{ ...pStyle, margin: "0" }}>
              {"Our guide to "}
              <LiveLink to="articleFamilyViolencePropertyVictoria" style={{ fontWeight: "600" }}>
                {"family violence and property settlements in Victoria"}
              </LiveLink>
              {" goes into more detail."}
            </p>)}
            <InShort>{"Family violence, including financial abuse, may affect your property settlement. Victorian intervention orders can provide protection, including restricting access to the family home. Free support is available through The Orange Door."}</InShort>
            <ReviewNote>{CHANGED + " Tash's Orange Door sentence and \"In short\" lose the D-05 word before \"support\" (the build rejects it). The Orange Door links to its official site in a new tab. BEN · The article sentence is hidden until the D-28 article is live (LiveLink)."}</ReviewNote>
          </section>

          {/* ── De facto couples ── */}
          <section id="defacto" data-screen-label="De facto couples" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Do de facto couples in Victoria have the same rights as married couples?"}
            </h2>
            <P>{"You do not need to have been married to have financial rights and entitlements following separation. Eligible de facto couples, including same-sex couples, have similar rights to married couples in relation to property settlement, superannuation division and partner maintenance."}</P>
            <P>{"To be eligible to seek financial orders under Australian family law, at least one of the following requirements must generally be satisfied:"}</P>
            <List items={[
              "Your relationship lasted for at least two years in total.",
              "You have a child of the relationship.",
              "You made substantial contributions and would otherwise suffer serious injustice if an order were not made.",
              "Your relationship was registered under a prescribed State or Territory law.",
            ]} />
            <P>{"Additional geographical requirements also apply."}</P>
            <P>{"In Victoria, couples can register their relationship through Births, Deaths and Marriages Victoria under the Relationships Act 2008. However, registration is not necessary for a de facto relationship to be legally recognised or for a financial claim to be made."}</P>
            <P>{"Unlike married couples, de facto couples generally have two years from the breakdown of their relationship to commence Court proceedings for property settlement or partner maintenance."}</P>
            <P>{"Our Melbourne family lawyers can help you understand your legal position, whether you are seeking a property settlement, responding to a financial claim or uncertain about whether your relationship is legally recognised."}</P>
            {isLive("articleDeFactoVictoria") && (
            <p data-reveal="true" data-live-only="articleDeFactoVictoria" style={{ ...pStyle, margin: "0" }}>
              <LiveLink to="articleDeFactoVictoria" style={{ fontWeight: "600" }}>
                {"Learn more about de facto relationships in Victoria"}
              </LiveLink>
            </p>)}
            <InShort>{"Eligible de facto couples in Victoria have similar financial rights to married couples under the Family Law Act. A two-year time limit generally applies from separation, and relationship registration is not essential."}</InShort>
            <ReviewNote>{CHANGED + " \"Learn more about de facto relationships in Victoria\" links to the D-28 article and is hidden until that article is live (no live Victorian de facto page yet)."}</ReviewNote>
          </section>

          {/* ── Wills and nominations ── */}
          <section id="wills" data-screen-label="Wills and nominations" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Does separating affect my will?"}
            </h2>
            <P>{"Separation does not automatically change your will in Victoria. This means that your former partner may remain a beneficiary or executor under your existing will, even after your relationship has ended."}</P>
            <P>{"While divorce generally revokes certain provisions in a will relating to a former spouse, separation alone does not have the same effect."}</P>
            <P>{"Following separation, we recommend reviewing your estate planning arrangements, including:"}</P>
            <List items={[
              "Your will.",
              "Superannuation death benefit nominations.",
              "Powers of attorney.",
              "Medical treatment decision-maker appointments.",
            ]} />
            <P>{"Superannuation death benefits are generally dealt with separately from your will and may be distributed in accordance with a valid beneficiary nomination or the applicable superannuation fund rules."}</P>
            <P>{"Reviewing these arrangements early in the separation process can help ensure that your financial and personal affairs reflect your changed circumstances and wishes for the future."}</P>
            <P>{"If you are entering a new relationship, a Binding Financial Agreement may also form an important part of your broader financial and estate planning arrangements."}</P>
            <P last>
              <a href={url("melbournePrenups")} style={{ fontWeight: "600" }}>
                {"Learn more about prenups and Binding Financial Agreements in Melbourne"}
              </a>
            </P>
            <InShort>{"Separation does not automatically change your will in Victoria. We recommend reviewing your will and superannuation beneficiary nominations soon after separation to ensure they reflect your current wishes."}</InShort>
            <ReviewNote>{CHANGED}</ReviewNote>
          </section>

          {/* ── Before court ── */}
          <section id="before-court" data-screen-label="Before court" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What steps should we take before going to Court?"}
            </h2>
            <P>{"Australian family law encourages separating couples to make a genuine effort to resolve their financial matters before commencing Court proceedings."}</P>
            <P>{"Unless an exception applies, there are certain steps that parties are generally required to take, known as pre-action procedures. These include:"}</P>
            <List items={[
              "Exchanging relevant financial information and supporting documents.",
              "Identifying the issues in dispute.",
              "Making genuine efforts to reach an agreement through negotiation or dispute resolution, such as mediation.",
            ]} />
            <P>{"Exceptions may apply in circumstances involving family violence, urgency or where complying with these requirements would cause undue prejudice."}</P>
            <H3>{"Financial disclosure"}</H3>
            <P>{"Both parties have an obligation to provide full and frank financial disclosure throughout the property settlement process. This includes providing relevant information and documentation concerning income, assets, liabilities, superannuation, business interests and other financial resources."}</P>
            <P>{"Comprehensive financial disclosure is essential to understanding your financial position, making informed decisions and achieving a legally sound property settlement. A failure to disclose relevant financial information may also provide grounds for challenging a settlement in the future."}</P>
            <P>{"Our Melbourne family lawyers can guide you through the financial disclosure and negotiation process, assist you in preparing for mediation and provide strategic legal advice and representation throughout."}</P>
            <P>{"Our focus is on achieving a practical and lasting resolution through agreement wherever possible, while protecting your financial interests and providing experienced representation should Court proceedings become necessary."}</P>
            <P last>
              <a href={`${url("melbourneHub")}#mediation`} style={{ fontWeight: "600" }}>
                {"Learn more about family law mediation in Melbourne"}
              </a>
            </P>
            <InShort>{"Before commencing Court proceedings, you are generally required to exchange financial information and make genuine efforts to reach agreement, unless an exception applies. Full and frank financial disclosure is required throughout the process."}</InShort>
            <ReviewNote>{CHANGED + " BEN · Links to the Melbourne mediation page (paused per Tash; your call). The old line offering mediation at Bourke Street or by video is gone with Tash's copy."}</ReviewNote>
          </section>

          {/* ── Court in Melbourne ── */}
          <section id="court" data-screen-label="Court in Melbourne" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What happens if we need the court in Melbourne?"}
            </h2>
            <p data-reveal="true" style={{ ...pStyle, margin: "0 0 28px" }}>
              {"Most property matters settle, many after proceedings have started. Where one does not, Victorian cases are heard by the Federal Circuit and Family Court of Australia, whose Melbourne registry is in the Owen Dixon Commonwealth Law Courts Building at 305 William Street. There is also a registry in Dandenong."}
            </p>
            <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", margin: "0 0 16px" }}>
              {"Understanding the Court process"}
            </div>
            <ol data-reveal="true" style={{ listStyle: "none", margin: "0 0 28px", padding: "0", display: "flex", flexDirection: "column", gap: "1px", background: "#E8E4DC", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden" }}>
              {([
                ["One", "Commencing proceedings", "We prepare and file your Court application and supporting documents, setting out the orders you are seeking and the relevant financial information."],
                ["Two", "Initial Court stages", "The Court identifies the issues in dispute, considers any interim matters and establishes a timetable for progressing your matter."],
                ["Three", "Dispute resolution", "Opportunities to reach agreement continue throughout the Court process, including through negotiation, mediation and Court-based dispute resolution."],
                ["Four", "Final hearing and determination", "If agreement cannot be reached, we prepare your matter for a final hearing, where a judge considers the evidence and determines an appropriate property settlement."],
              ] as const).map(([n, title, text]) => (
                <li key={n} style={{ background: "#FEFDFB", padding: "24px 28px" }}>
                  <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "8px" }}>
                    {n}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 8px" }}>
                    {title}
                  </h3>
                  <p style={{ fontSize: "16.5px", lineHeight: "1.7", color: "#2C3E50", margin: "0", maxWidth: "60ch" }}>
                    {text}
                  </p>
                </li>
              ))}
            </ol>
            <P>{"Where urgent action is required to protect your financial interests, such as preventing the sale or disposal of an asset, we can advise you on the available legal protections and seek urgent Court orders where appropriate."}</P>
            <P last>
              {"For further information, read our guide to "}
              <a href={url("melbourneHub", "court")} style={{ fontWeight: "600" }}>
                {"going to Court in Melbourne"}
              </a>
              {"."}
            </P>
            <InShort>{"Commencing Court proceedings does not necessarily mean a final hearing. Opportunities to reach agreement continue throughout the process, and urgent orders may be sought where necessary to protect your financial interests."}</InShort>
            <ReviewNote>{CHANGED + " Steps from Tash's screenshot. The opening paragraph (registries) and the H2 are unchanged: Tash did not amend them."}</ReviewNote>
          </section>

          {/* ── Property in two states ── */}
          <section id="two-states" data-screen-label="Property in two states" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What if we own property in both Victoria and New South Wales?"}
            </h2>
            <P>{"Owning property across multiple states can introduce additional considerations when resolving your financial matters following separation."}</P>
            <P>{"As property settlements are governed by federal family law, assets located in both Victoria and New South Wales can generally be dealt with as part of a single property settlement."}</P>
            <P>{"However, each state has its own requirements relating to property transfers, land registration and stamp duty exemptions. These differences need to be carefully considered when structuring and implementing your settlement."}</P>
            <P>{"Where property valuations are required, we can assist in engaging suitably qualified valuers with knowledge of the relevant property markets."}</P>
            <P last>{"With established practices in both Melbourne and Sydney, Nolan Family Law & Mediation is well positioned to assist clients with interstate property settlements. Our teams can draw on their respective local knowledge and experience to provide a coordinated approach to your financial matters, including those involving residential property, commercial assets and significant investment portfolios."}</P>
            <InShort>{"One family law settlement can cover property in both states. Transfers and duty are handled separately in each."}</InShort>
            <ReviewNote>{CHANGED + " Tash gave no new \"In short\" here, so the existing one stays. The Sydney page is reached only through the header city switch (D-49), so there is no link here."}</ReviewNote>
          </section>

          {/* ── How we help ── */}
          <section id="how" data-screen-label="How we help" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How can we help you with your property settlement?"}
            </h2>
            <P>{"At Nolan Family Law & Mediation, our Melbourne family lawyers take the time to understand your financial circumstances, your priorities and what you want to achieve following separation."}</P>
            <P>{"We provide tailored legal advice and representation throughout every stage of your property settlement, including:"}</P>
            <List items={[
              "Assessing your financial position, legal entitlements and obligations.",
              "Identifying assets, liabilities and financial resources.",
              "Managing financial disclosure and arranging expert valuations where required.",
              "Advising on complex financial arrangements involving businesses, companies, family trusts, inheritances and superannuation.",
              "Negotiating financial settlements and representing your interests throughout mediation.",
              "Preparing consent orders and Binding Financial Agreements.",
              "Assisting with the implementation of your settlement, including property transfers, refinancing arrangements and superannuation splitting.",
              "Providing strategic representation in contested Court proceedings.",
            ]} />
            <P>{"Our focus is on achieving practical and lasting financial resolutions through negotiation and agreement wherever possible, while providing strong representation when Court proceedings are necessary."}</P>
            <P>{"We recognise the importance of managing legal costs and ensuring that the approach we recommend is proportionate to the issues involved. From your initial consultation, we provide clear advice about your options, our recommended strategy and anticipated legal costs."}</P>
            <P last>
              <a href="#book" data-pick-topic="fees" style={{ fontWeight: "600" }}>
                {"Talk to us about costs"}
              </a>
            </P>
            <InShort>{"We provide strategic, personalised advice throughout your property settlement, from understanding your financial entitlements to negotiating, formalising and implementing your agreement."}</InShort>
            <ReviewNote>{CHANGED + " CHECK · Ben and Chad: the costs sentence (D-02, no figures). SEO · Tash's heading drops \"Melbourne\" from the old one (question for Ben)."}</ReviewNote>
          </section>
        </div>
      </div>
    </div>

    {/* ── Your Melbourne lawyer ── */}
    <section data-screen-label="Your Melbourne lawyer" data-section="true" style={{ background: "#F8F6F2" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "48px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"Who you would be working with"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0", maxWidth: "24ch", textWrap: "pretty" }}>
            {"Your Melbourne lawyer"}
          </h2>
        </div>
        <div data-person="true" data-reveal="true" style={{ display: "grid", gridTemplateColumns: "148px minmax(0,1fr)", gap: "32px", alignItems: "start", maxWidth: "860px", padding: "34px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
          <img src={images.anastasia.src} width={images.anastasia.width} height={images.anastasia.height} alt="Anastasia Simes, Partner at Nolan Family Law and Mediation in Melbourne" loading="lazy" style={{ display: "block", width: "148px", height: "148px", borderRadius: "3px", objectFit: "cover", objectPosition: "50% 15%", background: "#DCE9F0" }} decoding="async" />
          <div style={{ minWidth: "0" }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "0 0 6px" }}>
              {"Anastasia Simes"}
            </h3>
            <div style={{ fontSize: "15px", fontWeight: "600", color: "#3A6D8C", marginBottom: "18px" }}>
              {"Partner · Melbourne"}
            </div>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 14px", maxWidth: "58ch" }}>
              {"Anastasia leads our Melbourne practice at "}
              {offices.melbourne.streetShort}
              {". She has practised family law for more than a decade and acts for Victorians in property settlements, from early negotiation and consent orders to matters that need the court. Clients value her careful, practical approach to the financial detail and her steadiness when the stakes feel high."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0" }}>
              <a href={url("profile:anastasia-simes")} style={{ fontWeight: "600" }}>
                {"Read Anastasia's profile"}
              </a>
            </p>
          </div>
        </div>
        <ReviewNote>{CHANGED + " Tash asked to remove her reviewer card here and leave Anastasia. The byline above still reads \"Reviewed by Tash Nolan\" and the schema keeps her as reviewedBy (question for Ben). CHECK · Ben: Anastasia's property description and \"Clients value...\". Her live profile says 11 years; the page keeps \"more than a decade\" (Ben, 3 Dec)."}</ReviewNote>
      </div>
    </section>

    {/* ── Bourke Street ── */}
    <section data-screen-label="Bourke Street" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0" }}>
        <div data-clip="true" style={{ overflow: "hidden", aspectRatio: "2 / 1", maxHeight: "520px", background: "#E8E4DC" }}>
          <Picture img={images.bourkeStreet} alt={`Entrance to ${offices.melbourne.streetShort}, Melbourne, where Nolan Family Law and Mediation's Melbourne office is located`} sizes="(max-width: 1240px) 100vw, 1240px" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px" }}>
      </div>
    </section>

    {/* ── Related reading ── */}
    <section data-screen-label="Related reading" data-section="true" style={{ background: "#F8F6F2", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "96px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "32px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "0" }}>
            {"Related reading"}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "24px" }}>
          <a href={url("melbourneHub")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Family law in Melbourne"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={`${url("melbourneHub")}#mediation`} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Family law mediation in Melbourne"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("melbourneChildCustody")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Child custody and parenting in Melbourne"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("melbournePrenups")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Prenups and binding financial agreements in Melbourne"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          {isLive("articleDeFactoVictoria") && (<a href={url("articleDeFactoVictoria")} data-card="true" data-reveal="true" data-live-only="articleDeFactoVictoria" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"De facto property rights in Victoria"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>)}
          {" "}
          {isLive("articleFamilyViolencePropertyVictoria") && (<a href={url("articleFamilyViolencePropertyVictoria")} data-card="true" data-reveal="true" data-live-only="articleFamilyViolencePropertyVictoria" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Family violence and property settlements in Victoria"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>)}
          {" "}
          <a href={url("profile:anastasia-simes")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Anastasia's profile"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
        </div>
        <ReviewNote>{"BEN · The two Victorian article cards (D-28) are in the markup but hidden until each article is live (liveOnly). Their URLs are the proposals in REDIRECT-MAP.csv. No Sydney toggle card: the Sydney twin is reached only through the header city switch (hand-off, D-49)."}</ReviewNote>
        <AllGuidesLink topic="property" />
      </div>
    </section>

    {/* ── FAQ ── */}
    <section id="faq" data-screen-label="FAQ" data-section="true" data-toc-section="true" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "40px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "0" }}>
            {"Questions people ask us"}
          </div>
        </div>
        <div style={{ maxWidth: "860px", borderTop: "1px solid #E8E4DC" }}>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Is property split 50/50 in Victoria?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. There is no starting presumption of equal shares. The court looks at what each of you contributed and at your circumstances now and in the future, and the result must be just and equitable. Some settlements end close to equal and many do not."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"How long do I have to apply for a property settlement in Victoria?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Married couples generally have 12 months from when their divorce order takes effect, and de facto couples two years from separation. After that you need the court's permission, which depends on showing hardship and is not guaranteed."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Do we need to be divorced before we divide our property?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. You can settle your property at any time after separating, and many people finish it well before a divorce. Once a divorce order takes effect, the 12 month time limit starts to run."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Can we get consent orders in Melbourne without going to court?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Yes. You file an application and proposed orders with the Federal Circuit and Family Court, and a registrar reviews them without a hearing. If the registrar is satisfied, the orders are made and bind you both."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Will I pay stamp duty if the family home is transferred to me following separation?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"In Victoria, property transfers arising from the breakdown of a marriage or de facto relationship may be exempt from land transfer duty, commonly known as stamp duty, provided the relevant legal requirements are satisfied. The exemption may also extend to investment properties and other real estate."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Does a family violence intervention order affect our property settlement?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"A family violence intervention order does not determine how your property is divided. However, it may affect interim living arrangements, including who can remain in the family home, and how your property settlement is negotiated or progressed. The economic impact of family violence, including financial abuse, is now expressly recognised under Australian family law when determining property settlements."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Does separating cancel my will in Victoria?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. Separation has no automatic effect on a Victorian will. A divorce generally revokes gifts to a former spouse, but the rest of the will stands, so most people update their will and super nominations soon after separating."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"What if my former partner will not disclose their finances?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Both of you have a continuing duty to disclose. If documents are missing, we can ask for them formally, seek them from banks and other institutions through the court, and ask the court to make orders. Hiding assets can lead to the court adjusting the division."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Do de facto couples have to register their relationship to make a claim?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. Registration on the Victorian Relationships Register is one way to qualify, but a relationship of at least two years, a child together, or substantial contributions where serious injustice would result can also qualify."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"What happens to our pet when we separate?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Since June 2025 the Family Law Act deals with pets as companion animals. If you cannot agree, the court can decide which of you keeps a pet, considering matters such as who has cared for it and any family violence."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"We own property in Victoria and New South Wales. Do we need two settlements?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. One family law settlement or set of orders can deal with property in both states. The transfers and any duty are then handled separately in each state."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"How do your fees work for a property settlement?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"It depends on how complex your matter is and how it unfolds. We discuss costs openly at the start and keep you informed as things progress. Talk to us about costs."}
            </p>
          </details>
        </div>
        <ReviewNote>{"LEGAL REVIEW · Tash: all 12 answers, especially consent orders, duty, intervention orders, wills, the de facto gateways and companion animals. CHECK · Ben and Chad: the fees answer (D-02). SEO · All 12 questions are in FAQPage schema, worded exactly as on the page."}</ReviewNote>
      </div>
    </section>

    {/* ── Consultation CTA ── */}
    <CtaBand office="melbourne" heading={"Talk to our Melbourne team about your property."} lede={`A first conversation is confidential, and you do not need everything worked out before you call. Visit us at ${offices.melbourne.streetShort}, Melbourne, or meet by video from anywhere in Victoria.`} topic="property" askStage submitLabel="Book a consultation" />
    </>
  );
}
