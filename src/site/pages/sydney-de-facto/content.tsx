/**
 * Page sections for "sydney-de-facto", converted from export/sydney-de-facto-relationship-lawyer.html
 * by tools/convert-prototype.mjs --notes and then maintained by hand, as the Sydney divorce page:
 * the shared MidPrompt and CtaBand, the shared photo files (the 25 Bligh Street entrance from the
 * homepage's Sydney card, Tash's portrait in the mid-page prompt, the Bligh Street rooms) and the
 * trust ribbon left to the footer. The "In Victoria
 * instead?" card renders only once articleDeFactoVictoria is live (D-61).
 * Copy is export/sydney-de-facto-draft-v1.md word for word, with Tash's amends of 13 Dec 2026
 * (hero, quick answer, routing cards, every guide section; the "Your lawyers" section removed at
 * her request). Change wording only with Ben's sign-off. URLs come from the routes file and office details
 * from the office config, never from this file.
 */
import { url, isLive } from '@/config/routes';
import { offices } from '@/config/offices';
import { PhoneLink } from '@/components/PhoneLink';
import { ReviewNote } from '@/components/ReviewNote';
import { MidPrompt } from '@/components/MidPrompt';
import { CtaBand } from '@/components/CtaBand';
import { images } from '@/site/images';
import { AllGuidesLink } from '@/components/RelatedGuides';

export function Content() {
  return (
    <>

    {/* ── Hero ── */}
    <section data-screen-label="Hero" style={{ background: "#F8F6F2" }}>
      <div data-hero-grid="true" style={{ maxWidth: "1240px", margin: "0 auto", padding: "88px 24px 72px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "64px", alignItems: "start" }}>
        <div style={{ minWidth: "0" }}>
          <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "26px" }}>
            {"Sydney · De facto relationships"}
          </div>
          <h1 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(40px, 5.4vw, 72px)", lineHeight: "1.06", letterSpacing: "-0.015em", color: "#1A2E40", margin: "0 0 26px", maxWidth: "17ch", textWrap: "pretty" }}>
            {"De facto relationship lawyers in Sydney"}
          </h1>
          <p data-reveal="true" style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", maxWidth: "52ch", margin: "0 0 20px", textWrap: "pretty" }}>
            {"The end of a relationship can bring uncertainty about your future, particularly when you have shared a home, built financial interests together or raised a family without being married. Understanding your legal rights and responsibilities is an important step towards moving forward with confidence."}
          </p>
          <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "14px", margin: "0 0 38px", maxWidth: "56ch" }}>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Under Australian family law, parties to a de facto relationship may have similar rights and entitlements to married couples when it comes to property settlement, superannuation division and financial support. Whether these rights apply will depend on the circumstances of your relationship."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"It is also important to be aware that statutory time limits apply following the breakdown of a de facto relationship. Generally, you have two years from the date of separation to commence Court proceedings for property settlement or de facto partner maintenance."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we take the time to understand your circumstances, explain your options and provide practical, personalised advice to protect your interests. Our focus is on achieving constructive resolutions through negotiation and agreement wherever possible, while providing strong representation when necessary."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Based in Bligh Street in the Sydney CBD, our team is led by Principal Tash Nolan, who is recognised in Doyle's Guide among Sydney's Leading Family & Divorce Lawyers."}
            </p>
          </div>
          <div data-reveal="true" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a href="#book" data-pick-topic="defacto" data-press="true" data-cta-position="hero" style={{ background: "#B4552F", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", textDecoration: "none" }}>
              {"Talk to us"}
            </a>
            {" "}
            <PhoneLink office="sydney" location="body" position="hero" data-press="true" data-cta-position="hero" style={{ border: "1px solid #BFC8D2", color: "#1A2E40", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", background: "rgba(248,246,242,0.6)", textDecoration: "none" }}>
              {"Call "}
              {offices.sydney.phoneDisplay}
            </PhoneLink>
          </div>
          <ReviewNote>{"SEO · Title tag \"De Facto Relationship Lawyers Sydney | Nolan Family Law\", 55 characters (Ben, 27 Nov): \"relationship lawyer(s) sydney\" wording leads Search Console (about 2,000 impressions a year each for plural and singular, positions 9 to 10), ahead of \"de facto lawyer(s) sydney\". Baseline: D-60 and sydney-de-facto-gsc-baseline.csv. The homepage \"Separation & Divorce\" card gains a link here, \"De facto relationship lawyers in Sydney\"; the homepage title and H1 are unchanged."}</ReviewNote>
        </div>
        <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div data-clip="true" style={{ overflow: "hidden", borderRadius: "3px", aspectRatio: "4 / 3.6", maxHeight: "560px", background: "#E8E4DC" }}>
            <img data-hero-img="true" src="/images/entrance-to-25-bligh-street-sydney-552a47f9.webp" width={768} height={512} alt={`The entrance to ${offices.sydney.streetShort}, Sydney, where our Sydney office is`} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%" }} fetchPriority="high" decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 100px), 1fr))", gap: "1px", background: "#E8E4DC", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden" }}>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Same court, same principles"}
              </div>
              <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#4A5A66" }}>
                {"As for married couples"}
              </div>
            </div>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Two years from separation to apply"}
              </div>
              <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#4A5A66" }}>
                {"The deadline that matters most"}
              </div>
            </div>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Bligh Street or by video"}
              </div>
              <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#4A5A66" }}>
                {"Sydney CBD, or wherever you are"}
              </div>
            </div>
          </div>
          <ReviewNote>{"IMAGE · The 25 Bligh Street entrance (public/images/entrance-to-25-bligh-street-sydney-552a47f9.webp), used today only in the homepage's Sydney card and never as a hero; not the lobby (divorce) or the glass-walled rooms (property). CHECK · Ben: the source file is 768 × 512, so it may look soft at this size on large screens; a larger original can be swapped in place. The three fact-strip sub-lines are new copy; the draft gave the headings only. LEGAL REVIEW · Tash: \"two years from separation\" (section 44(5) runs from the end of the relationship). CHECK · Ben: the fact strip's \"Same court, same principles\" predates Tash's 13 Dec copy, which says \"similar\" principles throughout."}</ReviewNote>
        </div>
      </div>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px 72px" }}>

        {/* ── Breadcrumb and byline ── */}
        <nav aria-label="Breadcrumb" data-screen-label="Breadcrumb and byline" data-reveal="true" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", fontSize: "14px", color: "#4A5A66", paddingBottom: "28px", marginBottom: "40px", borderBottom: "1px solid #E8E4DC" }}>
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
            {"De facto relationships"}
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
          {"Clear answers on where you stand when a relationship ends without a marriage."}
        </h2>

        {/* ── Quick answer ── */}
        <aside aria-labelledby="quick-answer" data-screen-label="Quick answer" data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px 56px", padding: "40px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
          <div>
            <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "14px" }}>
              {"Quick answer"}
            </div>
            <h3 id="quick-answer" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "0", textWrap: "pretty" }}>
              {"How do de facto relationships work in NSW?"}
            </h3>
          </div>
          <div style={{ maxWidth: "62ch" }}>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 14px", textWrap: "pretty" }}>
              {"You do not need to be married for your relationship to be recognised under Australian family law. A de facto relationship generally exists where two people who are not married to each other or related by family live together as a couple on a genuine domestic basis. This applies to both same-sex and opposite-sex couples."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 14px", textWrap: "pretty" }}>
              {"There is no minimum period of living together for a relationship to be recognised as de facto. However, certain requirements must be satisfied before you can apply to the Court for property settlement or de facto partner maintenance."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 14px", textWrap: "pretty" }}>
              {"Generally, at least one of the following must apply:"}
            </p>
            <ul style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 14px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 6px" }}>
                {"Your relationship lasted for at least two years in total."}
              </li>
              <li style={{ margin: "0 0 6px" }}>
                {"You have a child of the relationship."}
              </li>
              <li style={{ margin: "0 0 6px" }}>
                {"Your relationship was registered under a prescribed State or Territory law."}
              </li>
              <li style={{ margin: "0 0 6px" }}>
                {"You made substantial contributions during the relationship and would suffer a serious injustice if the Court did not make an order."}
              </li>
            </ul>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 14px", textWrap: "pretty" }}>
              {"For eligible de facto couples in NSW, financial matters following separation are generally dealt with under the Family Law Act 1975, applying principles similar to those that apply to married couples."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 14px", textWrap: "pretty" }}>
              {"Unlike married couples, who generally have 12 months from the date their divorce becomes final, de facto couples generally have two years from the breakdown of their relationship to commence Court proceedings for property settlement or maintenance."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"Our Sydney family lawyers, based at "}
              {offices.sydney.streetShort}
              {" in the Sydney CBD, can help you understand your legal rights and financial entitlements, taking into account the individual circumstances of your relationship."}
            </p>
          </div>
        </aside>
        <ReviewNote>{"COPY · Tash's amends of 13 Dec 2026 (email \"Website feedback - De facto relationship lawyers in Sydney\"), applied word for word. The street address comes from the office config. The quick answer is now longer than one paragraph and is no longer a single snippet-length answer."}</ReviewNote>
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
            {"Where are you up to?"}
          </h2>
          <p style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", maxWidth: "52ch", margin: "0", textWrap: "pretty" }}>
            {"Every relationship is different. Explore the information most relevant to your circumstances and the next steps available to you."}
          </p>
        </div>
        <div data-route-cards="6" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "24px" }}>
          <a href="#status" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"I'm unsure whether my relationship is legally recognised"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Understand what constitutes a de facto relationship under Australian family law."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#claim" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"We were together for less than two years"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Understand when you may have financial rights and entitlements following a shorter relationship."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#property" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"We've separated and need to resolve our financial matters"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Understand your rights and options for property settlement and financial arrangements."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#evidence" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"My former partner disputes our de facto relationship"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Understand how the existence and duration of your relationship can be established."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#book" data-pick-topic="defacto" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"I'm concerned about my safety"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Understand your legal options and the support available to help you move forward safely. In an emergency, call 000."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#book" data-pick-topic="defacto" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"I'd like to speak with a family lawyer"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Receive confidential, personalised advice about your circumstances and the options available to you."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
        </div>
        <ReviewNote>{"COPY · Tash's amends of 13 Dec 2026 (email \"Website feedback - De facto relationship lawyers in Sydney\"), applied word for word. Targets unchanged (#status, #claim, #property, #evidence, then the form for the last two). CHECK · Ben: the safety card now says \"Understand your legal options and the support available\" but still opens the enquiry form; the page names no support service. If Chad would like 1800RESPECT (1800 737 732) named, it fits the same line."}</ReviewNote>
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
            <a href="#status" data-toc-link="status" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Are we de facto?"}
            </a>
            {" "}
            <a href="#whichlaw" data-toc-link="whichlaw" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Which law applies"}
            </a>
            {" "}
            <a href="#claim" data-toc-link="claim" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Less than two years"}
            </a>
            {" "}
            <a href="#evidence" data-toc-link="evidence" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Proving it, and the dates"}
            </a>
            {" "}
            <a href="#property" data-toc-link="property" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Property"}
            </a>
            {" "}
            <a href="#deadline" data-toc-link="deadline" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"The deadline"}
            </a>
            {" "}
            <a href="#maintenance" data-toc-link="maintenance" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Maintenance"}
            </a>
            {" "}
            <a href="#children" data-toc-link="children" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Children"}
            </a>
            {" "}
            <a href="#agreements" data-toc-link="agreements" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Agreements"}
            </a>
            {" "}
            <a href="#wills" data-toc-link="wills" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Wills"}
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
              <a href="#status" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Are we de facto?"}
              </a>
              {" "}
              <a href="#whichlaw" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Which law applies"}
              </a>
              {" "}
              <a href="#claim" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Less than two years"}
              </a>
              {" "}
              <a href="#evidence" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Proving it, and the dates"}
              </a>
              {" "}
              <a href="#property" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Property"}
              </a>
              {" "}
              <a href="#deadline" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"The deadline"}
              </a>
              {" "}
              <a href="#maintenance" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Maintenance"}
              </a>
              {" "}
              <a href="#children" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Children"}
              </a>
              {" "}
              <a href="#agreements" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Agreements"}
              </a>
              {" "}
              <a href="#wills" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Wills"}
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

          {/* ── Are we de facto ── */}
          <section id="status" data-screen-label="Are we de facto" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Are we in a de facto relationship?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"It is not always clear whether a relationship is legally recognised as a de facto relationship, particularly where you have maintained separate finances, lived apart for periods of time or made informal arrangements throughout your relationship."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Under Australian family law, a de facto relationship exists where two people who are not married to each other or related by family live together as a couple on a genuine domestic basis."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"There is no single factor that determines whether a de facto relationship exists. Instead, the Court considers the circumstances of the relationship as a whole, including:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"The duration of your relationship"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"The nature and extent of your shared living arrangements"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Whether you have an intimate relationship"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"The extent to which your finances are shared or you financially support one another"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"The ownership, use and acquisition of property"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Your mutual commitment to a shared life"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Whether your relationship has been formally registered"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"The care and support of any children"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"How your relationship is recognised by family, friends and others"}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"No single factor is decisive. For example, maintaining separate bank accounts or spending periods of time apart for work does not necessarily mean that you are not in a de facto relationship."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Importantly, you do not need to have been together for two years for your relationship to be recognised as de facto. The two-year requirement relates to eligibility to seek certain financial orders following separation, and exceptions may apply."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Australian family law recognises both same-sex and opposite-sex de facto relationships. A de facto relationship may also exist even where one party remains legally married to another person or is in another de facto relationship."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Different legal requirements may apply for social security, immigration and inheritance purposes. Recognition of your relationship in one context does not necessarily establish its status under family law."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If there is uncertainty or disagreement about whether a de facto relationship existed, or when it began or ended, we can help you understand your legal position and the implications for your financial rights and obligations."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"De facto status depends on the relationship as a whole, not its duration. Different criteria may apply for Centrelink and immigration purposes."}
              </p>
            </div>
            <ReviewNote>{"COPY · Tash's amends of 13 Dec 2026 (email \"Website feedback - De facto relationship lawyers in Sydney\"), applied word for word. SEO · The one copy use of \"defacto\" (D-62) was in the old first sentence and is gone; it remains in the Service schema's alternate names. Question for Ben."}</ReviewNote>
          </section>

          {/* ── Which law applies ── */}
          <section id="whichlaw" data-screen-label="Which law applies" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Which law applies to de facto relationships in NSW?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"In NSW, financial matters arising from the breakdown of a de facto relationship are generally governed by the Family Law Act 1975, the same federal legislation that applies to married couples."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Since 1 March 2009, eligible de facto couples have been able to seek property settlement, superannuation division and partner maintenance under federal family law, applying similar principles to those that apply to married couples."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Different legislation may apply to relationships that ended before this date."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"There are also certain geographical requirements that must be satisfied before the Court can determine financial matters arising from the breakdown of a de facto relationship."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If you or your former partner have lived interstate or overseas during your relationship, or have relocated since separating, we recommend obtaining legal advice early to understand which laws apply and how this may affect your financial rights and entitlements."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"De facto relationships that ended on or after 1 March 2009 are generally governed by federal family law, subject to geographical requirements."}
              </p>
            </div>
            <ReviewNote>{"COPY · Tash's amends of 13 Dec 2026 (email \"Website feedback - De facto relationship lawyers in Sydney\"), applied word for word."}</ReviewNote>
          </section>

          {/* ── Can I make a claim ── */}
          <section id="claim" data-screen-label="Can I make a claim" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Can I make a claim if we were together for less than two years?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"You may still have financial rights and entitlements following the breakdown of a de facto relationship, even if you were together for less than two years."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Under Australian family law, at least one of the following requirements must be satisfied before the Court can make property settlement or de facto partner maintenance orders:"}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              <strong style={{ display: "block" }}>
                {"Duration of the relationship"}
              </strong>
              {"Your de facto relationship lasted for at least two years in total. Separate periods of the relationship may be taken into account."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              <strong style={{ display: "block" }}>
                {"Children of the relationship"}
              </strong>
              {"You have a child of the de facto relationship."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              <strong style={{ display: "block" }}>
                {"Substantial contributions"}
              </strong>
              {"You made substantial contributions, whether financial, non-financial or as a homemaker or parent, and a failure to make an order would result in serious injustice to you."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              <strong style={{ display: "block" }}>
                {"Registered relationship"}
              </strong>
              {"Your relationship was registered under a prescribed State or Territory law, such as the NSW Relationships Register Act 2010."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Satisfying one of these requirements does not automatically entitle you to a particular financial outcome. Your entitlements will depend on your individual circumstances and the other applicable legal requirements."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Even if you do not satisfy these criteria, you may have other legal options available to you."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If you are uncertain about your financial rights or obligations following a shorter relationship, we can help you understand your legal position and advise you on the options available to you."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"A relationship of less than two years may still give rise to financial claims if you have a child together, your relationship was registered, or substantial contributions would otherwise go unrecognised, resulting in serious injustice."}
              </p>
            </div>
            <ReviewNote>{"COPY · Tash's amends of 13 Dec 2026 (email \"Website feedback - De facto relationship lawyers in Sydney\"), applied word for word. Format: each requirement is a paragraph with its label in bold on its own line, as in Tash's email (not bullets)."}</ReviewNote>
          </section>

          {/* ── Proving it and the dates ── */}
          <section id="evidence" data-screen-label="Proving it and the dates" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How do we establish when a de facto relationship began and ended?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Establishing when your de facto relationship began and ended can be important in determining your financial rights and entitlements following separation. The duration of your relationship may affect your eligibility to seek a property settlement or maintenance, while the date of separation generally determines when the two-year time limit for commencing Court proceedings begins."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Where there is uncertainty or disagreement about the existence or duration of a relationship, relevant evidence may include:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"Shared residential addresses, lease agreements or mortgage documents."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Joint bank accounts, household expenses and other financial arrangements."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Insurance policies and superannuation beneficiary nominations."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Government records identifying your relationship status."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Photographs, correspondence and records of shared experiences."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Information from family and friends who have knowledge of your relationship."}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"No single document or piece of evidence determines whether a de facto relationship existed. The circumstances of the relationship are considered as a whole."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Separation can occur when one person decides to end the relationship and communicates that decision through words or conduct. It is also possible to separate while continuing to live in the same home."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If you are considering separation or have recently separated, keeping a record of your separation date and any subsequent changes to your living and financial arrangements may be helpful."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Where the existence or duration of your relationship is disputed, we can help you understand your legal position, identify relevant evidence and advise you on the appropriate steps to protect your interests."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"The dates decide eligibility and the deadline, so gather consistent, everyday evidence of when the relationship began and ended."}
              </p>
            </div>
            <ReviewNote>{"COPY · Tash's amends of 13 Dec 2026 (email \"Website feedback - De facto relationship lawyers in Sydney\"), applied word for word. CHECK · Ben: Tash gave no new In short for this section; the existing one is kept."}</ReviewNote>
          </section>

          {/* ── Mid-page prompt ── */}
          <MidPrompt office="sydney" img={images.tashSmall} objectPosition="50% 12%" eyebrow="Every situation is different" text="A first conversation can show you whether you have a claim, and how long you have to make it." cta="Talk to us" phonePrefix="or call " topic="defacto" />
          <ReviewNote>{"TEMPLATE · Mid-page prompt (D-31), as on the prenup page. One per page, after the evidence section, before property. Links carry data-cta-position=\"mid\" and set the form topic to De facto."}</ReviewNote>

          {/* ── Property ── */}
          <section id="property" data-screen-label="Property" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How is property divided when a de facto relationship ends?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The breakdown of a de facto relationship can raise important questions about your financial future, including what happens to your home, savings, investments, superannuation and other assets."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Property settlements for eligible de facto couples are determined according to similar principles to those that apply to married couples. There is no automatic entitlement to an equal division of assets, and whose name an asset is held in does not necessarily determine how it will be divided."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"When determining an appropriate property settlement, consideration is given to:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"The assets, liabilities and superannuation interests of both parties"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Financial and non-financial contributions made before, during and after the relationship"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Contributions made as a homemaker or parent"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Each person's current and future circumstances, including their age, health, earning capacity and responsibilities for caring for children"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Whether the proposed division of property is just and equitable"}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Changes to Australian family law that came into effect on 10 June 2025 also expressly recognise the economic impact of family violence, including financial abuse, when determining property settlements. The legislation also addresses the housing needs of children, arrangements for companion animals and the obligation to provide full and frank financial disclosure."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Every relationship is different, and an appropriate property settlement will depend on your individual financial and personal circumstances."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we provide tailored advice to help you understand your financial entitlements, protect your interests and work towards a fair and practical resolution."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              <a href={url("sydneyProperty")} style={{ fontWeight: "600" }}>
                {"Learn more about property settlements"}
              </a>
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Property settlements for de facto couples follow similar principles to those for married couples, including the June 2025 reforms addressing family violence, children's housing needs and companion animals."}
              </p>
            </div>
            <ReviewNote>{"COPY · Tash's amends of 13 Dec 2026 (email \"Website feedback - De facto relationship lawyers in Sydney\"), applied word for word. The link goes to the Sydney property settlement page, as before."}</ReviewNote>
          </section>

          {/* ── The deadline ── */}
          <section id="deadline" data-screen-label="The deadline" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How long do we have to apply?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Generally, two years from the end of the relationship, for both property and maintenance. After that you need the court's permission to apply, which is given only in limited circumstances, so it is far safer to settle well before the deadline or to file in time. Our Sydney team explains "}
              <a href={url("sydneyHub", "timelimits")} style={{ fontWeight: "600" }}>
                {"how the time limits work after separation"}
              </a>
              {", including the different rule for married couples."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"You generally have two years from separation to apply, and late applications need the court's permission."}
              </p>
            </div>
            <ReviewNote>{"COPY · Tash's amends of 13 Dec 2026 (email \"Website feedback - De facto relationship lawyers in Sydney\"), applied word for word. The anchor #timelimits matches the Sydney hub's section id. Tash gave no new In short here; the existing one is kept."}</ReviewNote>
          </section>

          {/* ── Maintenance ── */}
          <section id="maintenance" data-screen-label="Maintenance" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Can a former de facto partner be required to financially support the other?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Following separation, one partner may be entitled to receive financial support from the other. This is known as de facto partner maintenance."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Maintenance may be payable where one person is unable to adequately support themselves and their former partner has the financial capacity to provide support."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"This may arise where you have taken time away from employment to care for children, have limited earning capacity, or your age or health affects your ability to support yourself financially."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Maintenance is not an automatic entitlement. Each person's financial circumstances, reasonable living expenses and capacity to earn an income must be considered."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The same eligibility requirements that apply to de facto property settlements generally apply to maintenance claims, together with the two-year time limit following separation."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Partner maintenance is separate from child support, which is intended to meet the financial needs of children."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"You can learn more in our articles on "}
              <a href={url("article:understanding-spousal-maintenance")} style={{ fontWeight: "600" }}>
                {"understanding spousal maintenance"}
              </a>
              {" and "}
              <a href={url("article:do-i-have-to-pay-spousal-maintenance")} style={{ fontWeight: "600" }}>
                {"when maintenance may be payable"}
              </a>
              {"."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Partner maintenance may be payable if one person cannot adequately support themselves and the other has the financial capacity to assist. A two-year time limit generally applies from separation."}
              </p>
            </div>
            <ReviewNote>{"COPY · Tash's amends of 13 Dec 2026 (email \"Website feedback - De facto relationship lawyers in Sydney\"), applied word for word."}</ReviewNote>
          </section>

          {/* ── Children ── */}
          <section id="children" data-screen-label="Children" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What about our children?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Whether or not you were married, the same family law principles apply when making parenting arrangements following separation."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The focus is on your children's best interests, including their safety, wellbeing and individual needs."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Parenting arrangements can be agreed between parents, with the assistance of mediation where appropriate, or formalised through a parenting plan or consent orders. Where agreement cannot be reached, the Court can determine arrangements that are in your children's best interests."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Unlike property settlement and partner maintenance, parenting matters are not subject to the two-year time limit following the breakdown of a de facto relationship."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We understand that decisions concerning your children can be among the most challenging aspects of separation. Our approach is to help you establish practical and sustainable parenting arrangements that support your children's wellbeing and provide greater certainty for your family."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              <a href={url("sydneyChildCustody")} style={{ fontWeight: "600" }}>
                {"Learn more about parenting arrangements"}
              </a>
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Parenting arrangements work the same way whether or not you were married, and have no two year deadline."}
              </p>
            </div>
            <ReviewNote>{"COPY · Tash's amends of 13 Dec 2026 (email \"Website feedback - De facto relationship lawyers in Sydney\"), applied word for word. The link goes to the Sydney child custody page, as before. Tash gave no new In short here; the existing one is kept."}</ReviewNote>
          </section>

          {/* ── Agreements ── */}
          <section id="agreements" data-screen-label="Agreements" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Can we reach an agreement without going to Court?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Yes. You do not need to become involved in contested Court proceedings to resolve your financial matters following separation. Agreements can often be reached through negotiation, mediation or collaborative family law."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Once an agreement has been reached, it is important to formalise it to provide certainty and protect both parties' financial interests."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"There are two principal ways to formalise a property settlement:"}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              <strong style={{ display: "block" }}>
                {"Consent orders"}
              </strong>
              {"An application is made to the Court seeking approval of your agreed financial arrangements. The Court must be satisfied that the proposed property settlement is just and equitable. In most circumstances, you will not need to attend Court."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              <strong style={{ display: "block" }}>
                {"Binding Financial Agreements"}
              </strong>
              {"A Binding Financial Agreement allows you to formalise your financial arrangements without seeking Court approval. Each party must receive independent legal advice before signing, and the agreement must satisfy certain legal requirements."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Informal agreements, including verbal agreements or agreements reached by email, may not provide the same legal protection or finality."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"De facto couples can also enter into a Binding Financial Agreement before or during their relationship to establish how their financial affairs will be dealt with in the event of separation."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, our focus is on helping you achieve a practical and lasting resolution through agreement wherever possible. We can advise you on the most appropriate way to formalise your financial arrangements, taking into account your individual circumstances."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              <a href={url("sydneyPrenups", "defacto")} style={{ fontWeight: "600" }}>
                {"Learn more about prenups and Binding Financial Agreements"}
              </a>
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Make an agreement binding by consent orders or a financial agreement. Informal agreements leave you exposed."}
              </p>
            </div>
            <ReviewNote>{"COPY · Tash's amends of 13 Dec 2026 (email \"Website feedback - De facto relationship lawyers in Sydney\"), applied word for word. Link anchor #defacto matches the Sydney prenup page's section id. CHECK · Ben: Tash gave no new In short here; the existing one (\"Informal agreements leave you exposed\") is kept but is firmer than her \"may not provide the same legal protection or finality\"."}</ReviewNote>
          </section>

          {/* ── Wills ── */}
          <section id="wills" data-screen-label="Wills" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Does separating affect my will?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Unlike divorce, the breakdown of a de facto relationship in NSW does not automatically revoke provisions in your will benefiting your former partner."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"This means that your former partner may remain a beneficiary or executor under your existing will, even after your relationship has ended."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Following separation, we recommend reviewing your estate planning arrangements, including:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"Your will."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Superannuation death benefit nominations."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Powers of attorney."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Enduring guardianship appointments."}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Reviewing these arrangements is an important step in ensuring that your financial and personal affairs reflect your changed circumstances and wishes for the future."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Separation from a de facto partner does not automatically change your will in NSW. We recommend reviewing your estate planning arrangements to ensure they reflect your current wishes."}
              </p>
            </div>
            <ReviewNote>{"COPY · Tash's amends of 13 Dec 2026 (email \"Website feedback - De facto relationship lawyers in Sydney\"), applied word for word."}</ReviewNote>
          </section>

          {/* ── How we help ── */}
          <section id="how" data-screen-label="How we help" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How can we help you following the breakdown of a de facto relationship?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we understand that the breakdown of a de facto relationship can bring uncertainty about your financial security, your family and your future."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We take the time to understand your circumstances, explain your legal rights and obligations, and provide clear, practical advice tailored to your individual needs."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We can assist you with:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"Establishing the existence and duration of a de facto relationship."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Understanding your financial rights, entitlements and obligations."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Negotiating property settlements, superannuation division and partner maintenance."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Resolving and formalising parenting arrangements."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Formalising financial settlements through consent orders or Binding Financial Agreements."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Making or responding to financial claims, including where the existence or duration of a relationship is disputed."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Providing strategic advice and representation where Court proceedings are necessary."}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Our focus is on achieving practical and lasting resolutions through negotiation, mediation or collaborative family law wherever appropriate, while protecting your interests throughout the process."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If you are experiencing family violence or have concerns about your safety, we provide a confidential and supportive environment in which to discuss your circumstances and explore your legal options."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"From your initial consultation, we provide clarity about your options, our recommended approach and anticipated legal costs, helping you make informed decisions about your future."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"We help you find out where you stand, then settle things by agreement first, and go to court only when that is what it takes."}
              </p>
            </div>
            <ReviewNote>{"COPY · Tash's amends of 13 Dec 2026 (email \"Website feedback - De facto relationship lawyers in Sydney\"), applied word for word. Tash gave no new In short here; the existing one is kept. No fees or figures (D-02)."}</ReviewNote>
          </section>
        </div>
      </div>
    </div>

    {/* ── Location toggle and related reading ── */}
    <section data-screen-label="Location toggle and related reading" data-section="true" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "96px 24px" }}>
        {isLive("articleDeFactoVictoria") && (<a href={url("articleDeFactoVictoria")} data-card="true" data-reveal="true" data-location-toggle="true" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "18px 32px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px 34px", color: "#1A2E40", textDecoration: "none", marginBottom: "20px" }}>
          <span style={{ minWidth: "0" }}>
            <span style={{ display: "block", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "8px" }}>
              {"In Victoria instead?"}
            </span>
            {" "}
            <span style={{ display: "block", fontFamily: "var(--font-serif)", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"Read about de facto property rights in Victoria"}
            </span>
            {" "}
            <span style={{ display: "block", fontSize: "16px", lineHeight: "1.6", color: "#4A5A66", marginTop: "6px" }}>
              {"De facto property claims work the same way under federal law, but some Victorian rules differ."}
            </span>
          </span>
          {" "}
          <span data-arrow="true" aria-hidden="true" style={{ fontSize: "20px", color: "#3A6D8C" }}>
            {"→"}
          </span>
        </a>)}
        <ReviewNote>{"CHECK · Ben: rendered only when articleDeFactoVictoria is live (D-28; draft 15996 is still being reworked and the slug is \"proposed, confirm\" in REDIRECT-MAP.csv). About 730 impressions a year on this page are Melbourne suburb searches at positions 25 to 75; this sends them to their own page rather than chasing them here. Component: the hubs' location toggle card (data-location-toggle), unchanged; the heading line is the draft's link text."}</ReviewNote>
        <div style={{ height: "56px" }} />
        <div data-reveal="true" style={{ marginBottom: "32px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"Related reading"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(28px, 3.4vw, 38px)", lineHeight: "1.2", color: "#1A2E40", margin: "0", maxWidth: "24ch", textWrap: "pretty" }}>
            {"More on de facto relationships and separation"}
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "24px" }}>
          <a href={url("article:the-family-court-and-de-facto-relationships")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"The Family Court and de facto relationships"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"How de facto cases run in court"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("article:understanding-spousal-maintenance")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Understanding spousal maintenance"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"When one former partner supports the other"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("sydneyHub")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Separation and family law in Sydney"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"What to do after separating, and the time limits"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("sydneyProperty")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Property settlement in Sydney"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Dividing property, super and debts"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("sydneyChildCustody")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Child custody in Sydney"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Parenting arrangements, agreed or decided"}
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
              {"Reaching agreement with help, out of court"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
        </div>
        <ReviewNote>{"CHECK · Ben: the related reading heading and the six card sub-lines are new copy; the draft gave titles only. CHECK · Ben: /the-family-court-and-de-facto-relationships/ gets one link back to this page with the anchor \"de facto relationship lawyers in Sydney\" (D-12 pattern), added by Claude Code during import. It ranks for informational searches (\"definition of de facto incapacity\", \"opposite of de facto\"); this page takes the commercial ones."}</ReviewNote>
        <AllGuidesLink topic="separation" />
      </div>
    </section>

    {/* ── Rooms image ── */}
    <section data-screen-label="Rooms image" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0" }}>
        <div data-clip="true" style={{ overflow: "hidden", aspectRatio: "2 / 1", maxHeight: "520px", background: "#E8E4DC" }}>
          <img src="/images/meeting-rooms-at-25-bligh-street-sydney-where-we-c1e5d7b5.webp" width={1300} height={650} alt={`Meeting rooms at ${offices.sydney.streetShort}, Sydney, where clients meet with us about separation and de facto relationships`} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} decoding="async" />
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
            {"De facto questions, answered plainly"}
          </h2>
        </div>
        <div style={{ maxWidth: "860px", borderTop: "1px solid #E8E4DC" }}>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"How long do you have to live together to be de facto in NSW?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"There is no minimum period. Whether you were de facto depends on the whole relationship. Two years matters for a different question: it is one of the ways to qualify to apply to the court for property or maintenance orders."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"We were together for less than two years. Can I still make a claim?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Possibly. You can still apply if you have a child together, if you made substantial contributions and it would be a serious injustice not to make orders, or if your relationship was registered in NSW. Periods together can also be added up."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Is my former partner entitled to half of everything?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. There is no automatic equal split for de facto or married couples. The court looks at what each of you contributed and at your future needs, and the result must be just and equitable, which may or may not be close to half."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Can we be de facto if we didn't always live together?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Sometimes. Living together is one of several circumstances the court weighs, and short periods apart, for work or family reasons, do not necessarily end a relationship. Couples who never shared a home at all will usually find it much harder to show a de facto relationship."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Can I be in a de facto relationship while still married to someone else?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Yes. The Family Law Act allows a de facto relationship to exist even if one of you is still legally married to another person, or in another de facto relationship at the same time."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"My former partner says we were never a couple. What happens now?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"The court decides on the evidence, and it can declare whether a de facto relationship existed and for how long. Gather documents that show a shared life over time, and keep a note of the dates it began and ended."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Does registering our relationship in NSW make a difference?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Yes. A relationship registered under the NSW Relationships Register Act 2010 meets the requirement to apply for property orders, however long it lasted. Registration is made through NSW Registry of Births, Deaths and Marriages."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Is the Centrelink definition of de facto the same?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. Centrelink, immigration and the Family Law Act each apply their own test. Being treated as a couple by Centrelink can be useful evidence, but it does not decide the question under family law."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Do I have to support my former de facto partner?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Only if they cannot adequately support themselves and you can reasonably afford to contribute. The court must make the order, and the application must generally be made within two years of separating."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Who keeps the dog when a de facto couple separates?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Since 10 June 2025, the court treats family pets as companion animals, with their own considerations, such as each person's and the children's attachment to the animal and any history of cruelty. It cannot order shared ownership."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Does separating from my de facto partner cancel my will in NSW?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. In NSW only marriage, divorce and annulment change a will automatically. A gift to a former de facto partner stays in place until you change it, so review your will and superannuation nominations when you separate."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"What does a de facto lawyer cost?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"It depends on what you need, from advice on whether you have a claim to a full property settlement, so we do not publish a price list. We explain how our fees work at the first meeting and confirm them in writing before we start. "}
              <a href="#book" data-pick-topic="fees" style={{ fontWeight: "600" }}>
                {"Talk to us about costs."}
              </a>
            </p>
          </details>
        </div>
        <ReviewNote>{"LEGAL REVIEW · Tash: every answer, especially \"periods together can be added up\" (90SB(a)), living apart (4AA and case law), concurrent relationships (4AA(5)(b)), declarations (90RD), NSW registration (90SB(d)), Centrelink as evidence, maintenance (90SE, 44(5)), companion animals (the factors and the bar on joint ownership or shared possession, per the Attorney-General's fact sheet), and the will answer (Succession Act sections 12 and 13). No dollar figures (D-02). None of the 12 repeats the hub's de facto FAQ (\"Do de facto couples have the same property rights as married couples in NSW?\") or its time limit FAQ. SEO · All 12 questions are in FAQPage schema, worded exactly as here."}</ReviewNote>
      </div>
    </section>

    {/* ── Consultation CTA ── */}
    <CtaBand
      office="sydney"
      heading={"Know where you stand, and how long you have."}
      lede={"Whether you have just separated, are not sure you count as a couple, or have received a claim from a former partner, a first conversation will show you where you stand. It is confidential, with no obligation."}
      promises={[
        "Run a conflict check before anything else",
        "Look at whether you were de facto, and whether a claim can be made",
        "Check the dates, and the two year deadline",
        "Tell you how our fees work, and put an estimate in writing",
      ]}
      topics={[
        ["defacto", "De facto separation and property"],
        ["status", "Whether we were in a de facto relationship"],
        ["claimed", "A former partner has made a claim against me"],
        ["children", "Arrangements for our children"],
        ["fees", "Fees and how this works"],
        ["other", "Something else"],
      ]}
      askStage
      stages={[
        ["separated", "Already separated"],
        ["considering", "Thinking about separating"],
        ["exploring", "Just exploring", true],
      ]}
      topic="defacto"
    />
    <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px" }}>
      <ReviewNote>{"CHECK · Ben: form topic and stage options are new for this page, replacing the divorce ones. Topic is pre-selected to \"De facto separation and property\" (value defacto); add defacto, status and claimed to the enquiry topics if the form schema needs them. The hero button, the two #book routing cards and the mid-page prompt set it via pickDefacto; \"Talk to us about costs.\" sets fees. Stages: \"Already separated\" (separated), \"Thinking about separating\" (considering), \"Just exploring\" (exploring, default). Delivers to the Sydney team."}</ReviewNote>
    </div>
    </>
  );
}
