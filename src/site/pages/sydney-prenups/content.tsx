/**
 * Page sections for "sydney-prenups", converted from export/prenuptial-agreements-sydney.html
 * by tools/convert-prototype.mjs --notes and then maintained by hand (shared MidPrompt and
 * CtaBand, the shared photo files, the article link from the routes file, and the trust
 * ribbon left to the footer). The copy is the approved copy:
 * change wording only with Ben's sign-off. URLs come from the routes file and office details
 * from the office config, never from this file.
 */
import { url } from '@/config/routes';
import { offices } from '@/config/offices';
import { PhoneLink } from '@/components/PhoneLink';
import { ReviewNote } from '@/components/ReviewNote';
import { MidPrompt } from '@/components/MidPrompt';
import { CtaBand } from '@/components/CtaBand';
import { images } from '@/site/images';
import { Picture } from '@/components/Picture';
import { AllGuidesLink } from '@/components/RelatedGuides';

export function Content() {
  return (
    <>

    {/* ── Hero ── */}
    <section data-screen-label="Hero" style={{ background: "#F8F6F2" }}>
      <div data-hero-grid="true" style={{ maxWidth: "1240px", margin: "0 auto", padding: "88px 24px 72px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "64px", alignItems: "start" }}>
        <div style={{ minWidth: "0" }}>
          <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "26px" }}>
            {"Sydney · Prenups and BFAs"}
          </div>
          <h1 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(40px, 5.4vw, 72px)", lineHeight: "1.06", letterSpacing: "-0.015em", color: "#1A2E40", margin: "0 0 26px", maxWidth: "17ch", textWrap: "pretty" }}>
            {"Prenups and binding financial agreements in Sydney"}
          </h1>
          <p data-reveal="true" style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", maxWidth: "52ch", margin: "0 0 20px", textWrap: "pretty" }}>
            {"Entering a new relationship or preparing for marriage is an exciting time. It is also an opportunity to have meaningful conversations about your financial future and what matters most to each of you."}
          </p>
          <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "14px", margin: "0 0 38px", maxWidth: "56ch" }}>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Whether you are bringing significant assets into a relationship, have interests in a family business or trust, have built a successful professional practice, or wish to preserve your wealth for children from a previous relationship, a Binding Financial Agreement can provide clarity, certainty and peace of mind."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Commonly referred to as a prenuptial agreement, a Binding Financial Agreement allows couples to determine how their financial affairs will be managed in the event of separation, rather than leaving those decisions to be determined under the Family Law Act."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we understand that these conversations can be sensitive. Our approach is discreet, considered and pragmatic, helping you navigate the process in a way that respects your relationship while protecting your individual interests."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Based in Sydney's CBD, our experienced family lawyers advise on and prepare Binding Financial Agreements for couples before, during and after marriage or a de facto relationship, including those with complex financial structures, business interests and intergenerational wealth."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Our Principal, Tash Nolan, has been consistently recognised by Doyle's Guide since 2023, reflecting her expertise and commitment to excellence in family law."}
            </p>
          </div>
          <div data-reveal="true" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a href="#book" data-pick-topic="bfa" data-press="true" style={{ background: "#B4552F", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", textDecoration: "none" }}>
              {"Talk to us"}
            </a>
            {" "}
            <PhoneLink office="sydney" location="body" position="hero" data-press="true" style={{ border: "1px solid #BFC8D2", color: "#1A2E40", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", background: "rgba(248,246,242,0.6)", textDecoration: "none" }}>
              {"Call "}
              {offices.sydney.phoneDisplay}
            </PhoneLink>
          </div>
          <ReviewNote>{"SEO · Title tag is 60 characters (Ben, 23 Nov), and leads with \"prenup\" wording. H1 as approved in the draft. The query baseline is D-57 in DECISIONS.md (D-40 in the Claude Design copy) and sydney-prenup-gsc-baseline.csv. The homepage prenup card links here with the anchor \"prenup lawyers in Sydney\"; the homepage title is unchanged. CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec. Hero copy is Tash's intro; her line \"Protecting what matters. Planning your future together.\" is the strapline under the byline, so the H1 keeps the search wording."}</ReviewNote>
        </div>
        <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Tash's portrait until a real photograph of a Sydney couple arrives (D-57; Ben, 8 Dec). */}
          <div data-clip="true" style={{ position: "relative", overflow: "hidden", borderRadius: "3px", aspectRatio: "4 / 3.6", maxHeight: "560px", background: "linear-gradient(180deg, #DCE9F0 0%, #E8E4DC 100%)" }}>
            <Picture img={images.tashHero} alt="Tash Nolan, Principal, who leads Nolan Family Law and Mediation's Sydney office" priority data-hero-img="true" sizes="(max-width: 900px) 80vw, 450px" style={{ position: "absolute", left: "50%", bottom: "0", transformOrigin: "50% 100%", width: "80%", maxWidth: "450px", height: "auto", translate: "-50% 0", mixBlendMode: "multiply" }} />
          </div>
          <ReviewNote>{"IMAGE · Ben, 8 Dec: Tash's portrait is the hero for launch. Ben, 23 Nov: a photograph of a Sydney couple aged about 45 or over replaces it once one exists, to make the page feel more human. This conflicts with the draft's image note (\"No stock imagery of couples or rings\"), so it needs a real or commissioned photograph, not stock, and Chad should confirm it. Tash's portrait stays in the mid-page prompt and the lawyer card. The fact strip under the photo was removed at Tash's request (11 Dec)."}</ReviewNote>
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
            {"Prenups and binding financial agreements"}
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
          {"Protecting what matters. Planning your future together."}
        </h2>

        {/* ── Quick Answer ── */}
        <aside aria-labelledby="quick-answer" data-screen-label="Quick Answer" data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px 56px", padding: "40px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
          <div>
            <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "14px" }}>
              {"Quick answer"}
            </div>
            <h3 id="quick-answer" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "0", textWrap: "pretty" }}>
              {"What is a prenup, and is it binding?"}
            </h3>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "62ch" }}>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"A prenuptial agreement, formally known as a Binding Financial Agreement, is an agreement made under the Family Law Act 1975. Available to both married and de facto couples, it allows you to determine how your property, financial assets and superannuation will be dealt with in the event of separation."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"To be binding, the agreement must satisfy specific legislative requirements, including that each party receives independent legal advice before signing. Allowing sufficient time to negotiate the agreement, providing full and frank financial disclosure and ensuring neither party feels pressured to sign can help mitigate the risk of the agreement being challenged in the future."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"It is also important to consider your broader estate planning arrangements. We therefore recommend considering your financial agreement and estate planning arrangements together to ensure they reflect your intentions and provide greater certainty for the future."}
            </p>
          </div>
        </aside>
        <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec. Her red edits strike \"in NSW\" from this heading and rewrite the answer as these three paragraphs. CHECK · Ben: your reply to Tash said this section would be removed; it is kept, rewritten, because her markup edits it rather than deleting it."}</ReviewNote>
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
            {"What brings you here?"}
          </h2>
          <p style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", maxWidth: "52ch", margin: "0", textWrap: "pretty" }}>
            {"Pick whichever is closest. Each one opens the part of this page that matters most to you right now."}
          </p>
        </div>
        <div data-route-cards="6" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "24px" }}>
          <a href="#hold" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"We're planning to get married"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Creating financial certainty before you begin your next chapter together."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#defacto" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"We're entering a de facto relationship"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Understanding your legal rights and planning your financial future together."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#will" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"I want to preserve wealth for my children"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Protecting intergenerational wealth and considering your broader estate planning arrangements."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#trusts" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"I have business or family interests to protect"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Safeguarding business interests, family trusts, professional practices and complex financial structures."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#handed" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"I've been asked to enter into a financial agreement"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Independent legal advice to help you understand your rights, obligations and options."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#book" data-pick-topic="bfa" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"I'd like to explore my options"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"A confidential conversation about your circumstances and how we can assist."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
        </div>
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
            <a href="#when" data-toc-link="when" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"When it makes sense"}
            </a>
            {" "}
            <a href="#law" data-toc-link="law" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"How the law treats it"}
            </a>
            {" "}
            <a href="#hold" data-toc-link="hold" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"What makes it binding"}
            </a>
            {" "}
            <a href="#will" data-toc-link="will" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Estate planning"}
            </a>
            {" "}
            <a href="#notional" data-toc-link="notional" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Notional estate"}
            </a>
            {" "}
            <a href="#defacto" data-toc-link="defacto" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"De facto couples"}
            </a>
            {" "}
            <a href="#trusts" data-toc-link="trusts" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Trusts and companies"}
            </a>
            {" "}
            <a href="#duty" data-toc-link="duty" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Transfer duty"}
            </a>
            {" "}
            <a href="#outside" data-toc-link="outside" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"What sits outside it"}
            </a>
            {" "}
            <a href="#handed" data-toc-link="handed" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Being asked to sign"}
            </a>
            {" "}
            <a href="#cost" data-toc-link="cost" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"What affects the cost"}
            </a>
            {" "}
            <a href="#process" data-toc-link="process" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"The process"}
            </a>
            {" "}
            <a href="#court" data-toc-link="court" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"If it is challenged"}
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
              <a href="#when" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"When it makes sense"}
              </a>
              {" "}
              <a href="#law" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"How the law treats it"}
              </a>
              {" "}
              <a href="#hold" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"What makes it binding"}
              </a>
              {" "}
              <a href="#will" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Estate planning"}
              </a>
              {" "}
              <a href="#notional" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Notional estate"}
              </a>
              {" "}
              <a href="#defacto" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"De facto couples"}
              </a>
              {" "}
              <a href="#trusts" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Trusts and companies"}
              </a>
              {" "}
              <a href="#duty" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Transfer duty"}
              </a>
              {" "}
              <a href="#outside" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"What sits outside it"}
              </a>
              {" "}
              <a href="#handed" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Being asked to sign"}
              </a>
              {" "}
              <a href="#cost" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"What affects the cost"}
              </a>
              {" "}
              <a href="#process" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"The process"}
              </a>
              {" "}
              <a href="#court" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"If it is challenged"}
              </a>
              {" "}
              <a href="#faq" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Questions"}
              </a>
            </nav>
          </details>

          {/* ── When it makes sense ── */}
          <section id="when" data-screen-label="When it makes sense" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"When does a prenup make sense for a Sydney couple?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A prenup is not a forecast. Most couples who sign one never look at it again. What it gives you is an answer, agreed in advance, to the questions that are hardest to discuss once a relationship is under strain."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"In our Sydney practice, the people who ask about agreements tend to have one of a handful of things in common. One partner owns property bought before the relationship, often a home in which the other partner will now live. Someone runs a business or a professional practice, or holds shares in a family company that a parent or sibling also depends on. A family trust sits behind the family's wealth, and the trustee or the wider family would like it kept out of any future dispute. One partner is marrying for the second time and has adult children who expect to inherit. And some couples arrive from overseas with an agreement signed in another country and want to know whether it still means anything here."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"It also tends to suit couples where one partner has much more than the other, because a clear agreement protects the partner with less as well. Knowing what you would each receive, rather than hoping, is a form of security in its own right."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If you are unsure how to raise it, start with the reason rather than the document, and start early. A conversation about why the agreement matters to you is far easier than a conversation about a draft."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"A prenup earns its keep where there is property from before the relationship, a business, a family trust or company, a second family, or an overseas agreement. It is about certainty for both of you."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: the \"protects the partner with less\" framing."}</ReviewNote>
          </section>

          {/* ── How the law treats it ── */}
          <section id="law" data-screen-label="How the law treats it" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How does Australian law treat a prenup?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Australian law does not use the word \"prenup\". The Family Law Act 1975 calls it a financial agreement, and lawyers usually say binding financial agreement, or BFA. Because the Act is Commonwealth law, the rules for making a valid agreement are the same in Sydney as in Perth or Hobart. What differs in NSW is the state law around the agreement: wills, family provision claims, relationship registration and duty. Those are the sections that follow."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 28px", textWrap: "pretty" }}>
              {"You can sign an agreement at different stages of your relationship, and the Act sets out which section applies at each stage:"}
            </p>
            <div data-reveal="true" style={{ overflowX: "auto", marginBottom: "28px", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
              <table style={{ width: "100%", minWidth: "560px", borderCollapse: "collapse", fontSize: "16px", background: "#FEFDFB" }}>
                <caption style={{ captionSide: "top", textAlign: "left", padding: "18px 22px 0", fontSize: "14px", color: "#4A5A66" }}>
                  {"The section of the Family Law Act that applies at each stage"}
                </caption>
                <thead>
                  <tr>
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }}>
                      {"Stage of relationship"}
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }}>
                      {"Marriage"}
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }}>
                      {"De facto relationship"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Before entering the relationship or marriage"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Section 90B"}
                    </td>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Section 90UB"}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"During the relationship or marriage"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Section 90C"}
                    </td>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Section 90UC"}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"After separation"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Section 90C (before a divorce order is made)"}
                    </td>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Section 90UD"}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", verticalAlign: "top" }}>
                      {"After a divorce order is made"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", verticalAlign: "top" }}>
                      {"Section 90D"}
                    </td>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", verticalAlign: "top" }}>
                      {"Not applicable"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"An agreement can deal with any property either of you owns now or acquires later, your superannuation, and whether one of you would support the other financially after separation. A well-written agreement also explains why it says what it says, which helps if anyone has to read it years from now."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"People sometimes ask whether a prenup is the same as consent orders. It is not. Consent orders are made by the court, usually after separation, once a judicial officer is satisfied the arrangement is just and equitable. A financial agreement is a private contract that a court never approves. We compare the two in detail on our property settlement page: "}
              <a href={url("sydneyProperty", "consent-vs-bfa")} style={{ fontWeight: "600" }}>
                {"Consent orders or a BFA"}
              </a>
              {"."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"A prenup is a federal financial agreement that can be made before, during or after a marriage or de facto relationship. NSW law shapes what surrounds it."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec. Table updated to Tash's version: section 90C covers agreements made after separation but before a divorce order is made. CHECK · Ben: the sentence introducing the table was reworded to fit four rows."}</ReviewNote>
          </section>

          {/* ── What makes it hold ── */}
          <section id="hold" data-screen-label="What makes it hold" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What makes a Binding Financial Agreement legally binding?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A carefully prepared Binding Financial Agreement can provide clarity and certainty for both parties. However, there are specific legal requirements that must be satisfied under the Family Law Act 1975."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Sections 90G and 90UJ of the Act set out the requirements for financial agreements to be binding on married and de facto couples respectively. These include:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"The agreement must be signed by both parties."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Each party must receive independent legal advice before signing, addressing the effect of the agreement on their rights and the advantages and disadvantages of entering into it."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Each party must receive a signed statement from their lawyer confirming that the required legal advice has been provided."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"A copy of each lawyer's statement must be provided to the other party or their lawyer."}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Unlike Consent Orders, a Binding Financial Agreement does not ordinarily require court approval or need to be filed with the Court."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Can a Binding Financial Agreement be set aside?"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Even where the formal requirements have been satisfied, there are circumstances in which a court may set aside a Binding Financial Agreement."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Under sections 90K and 90UM of the Act, these circumstances may include:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"Fraud, including the non-disclosure of material financial information."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Duress, undue influence or unconscionable conduct."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Circumstances arising after the agreement was made that render it impracticable to carry out."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"A material change in circumstances relating to the care, welfare and development of a child, resulting in hardship if the agreement is not set aside."}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The preparation of a Binding Financial Agreement therefore involves considerably more than simply documenting the terms agreed between the parties. The circumstances in which the agreement is negotiated, the financial disclosure exchanged and the quality of the independent legal advice are all important considerations."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Why is it important to plan ahead?"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The High Court's decision in "}
              <a href="https://www.hcourt.gov.au/cases-and-judgments/judgments/judgments-1998-current/thorne-v-kennedy" target="_blank" rel="noopener" style={{ fontWeight: "600" }}>
                {"Thorne v Kennedy [2017] HCA 49"}
              </a>
              {" highlights the importance of the circumstances in which a financial agreement is entered into."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"In that case, the High Court set aside financial agreements entered into before and after marriage, notwithstanding that independent legal advice had been obtained. The decision illustrates that compliance with the formal requirements alone does not necessarily protect an agreement from challenge."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We recommend commencing discussions well in advance of your intended wedding date, allowing both parties sufficient time to obtain independent legal advice, consider the proposed terms and negotiate the agreement without undue pressure."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we take a considered and thorough approach to preparing financial agreements, with a focus on protecting your interests, minimising the risk of future disputes and providing greater certainty for your financial future."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Two lawyers, signed advice statements exchanged, honest disclosure and time to think. If the wedding is close, the agreement is at risk."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec. Headings changed as in her table of recommended wording. Thorne v Kennedy links to the High Court judgment page she sent (tracking tag removed). Tash gave no \"In short\" here; the existing one is kept."}</ReviewNote>
          </section>

          {/* ── Your will in NSW ── */}
          <section id="will" data-screen-label="Your will in NSW" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How do marriage and separation affect my estate planning?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"When entering into a Binding Financial Agreement, it is important to consider not only what happens in the event of separation, but also how you wish your wealth to be distributed upon your death."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Marriage and your existing will"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Under section 12 of the Succession Act 2006 (NSW), marriage generally revokes an existing will, subject to certain exceptions, including where a will has been made in contemplation of marriage."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"This is particularly important for individuals entering a second marriage, those with children from a previous relationship, or those wishing to preserve intergenerational wealth. Without appropriate estate planning, your assets may not be distributed in accordance with your intentions."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Separation, divorce and your will"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Under section 13 of the Succession Act, divorce generally revokes certain provisions in your will relating to your former spouse, including gifts and appointments as executor or trustee, subject to statutory exceptions."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Separation alone, however, does not automatically alter or revoke your will. This also applies to the breakdown of a de facto relationship. It is therefore important to review your estate planning arrangements following any significant change in your personal circumstances."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Financial agreements and claims against your estate"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"While a Binding Financial Agreement may record your intentions regarding each other's estates, it does not automatically prevent a surviving spouse or former partner from making a family provision claim."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"In NSW, under section 95 of the Succession Act, a release of the right to make a family provision claim requires the approval of the Supreme Court to be effective. A financial agreement may nevertheless be a relevant consideration in determining any subsequent claim."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"A considered approach to protecting your wealth"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we recognise the importance of considering financial agreements within the context of your broader estate and succession planning arrangements."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"This is particularly relevant for clients with children from previous relationships, family businesses, trusts, significant assets or intergenerational wealth."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Our approach is to ensure that your family law and estate planning arrangements complement one another, providing greater certainty for you and your family while protecting your long-term financial interests."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"A Binding Financial Agreement is not simply about protecting assets in the event of separation; it forms part of a broader strategy for protecting wealth, preserving family interests and planning for the future."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec."}</ReviewNote>
          </section>

          {/* ── Notional estate ── */}
          <section id="notional" data-screen-label="Notional estate" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What is notional estate and why is it relevant to financial agreements?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"NSW has unique succession laws that are particularly relevant to individuals seeking to protect family wealth, preserve inheritances or provide for children from previous relationships."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Under the Succession Act 2006 (NSW), certain eligible persons, including spouses, de facto partners, former spouses and children, may apply to the Supreme Court for further provision from a deceased person's estate."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"In NSW, the Court's powers can extend beyond the assets held in the deceased person's estate at the time of their death. In certain circumstances, the Court may designate other assets as 'notional estate' for the purpose of determining a family provision claim."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"These assets may include jointly owned property, certain assets held through trusts or superannuation arrangements, and assets that have been gifted or transferred during a person's lifetime."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"For individuals entering into a Binding Financial Agreement, particularly those with significant assets, complex financial structures or children from previous relationships, these provisions highlight the importance of a coordinated approach to financial and estate planning."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A Binding Financial Agreement, your Will, the way in which your assets are structured and your broader succession planning arrangements should be considered together to ensure they reflect your intentions and minimise the risk of future disputes."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we recognise the importance of these considerations and can work alongside your estate planning, accounting and financial advisers to develop an approach tailored to your individual circumstances."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"In NSW, a family provision claim can reach some property outside the estate, including jointly held assets and some earlier transfers. Plan your agreement, your will and how you hold your assets as one."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec. Tash gave no \"In short\" here; the existing one is kept."}</ReviewNote>
          </section>

          {/* ── Mid-page prompt ── */}
          <MidPrompt office="sydney" img={images.tashSmall} objectPosition="50% 12%" eyebrow="Every situation is different" heading="Not sure how this applies to your family?" text="A first conversation can show you which parts matter for you." cta="Talk to us" phonePrefix="or call " topic="bfa" />
          <ReviewNote>{"TEMPLATE · Mid-page prompt (D-31), copied from melbourne-family-law.html with Tash's photo and the Sydney number. One per page. Links carry data-cta-position=\"mid\". The eyebrow \"Every situation is different\" is the Melbourne hub's."}</ReviewNote>

          {/* ── De facto and registered couples ── */}
          <section id="defacto" data-screen-label="De facto and registered couples" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Can I enter into a Binding Financial Agreement if I am not married?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"You do not need to be married or contemplating marriage to enter into a Binding Financial Agreement."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"In Australia, the Family Law Act 1975 provides a framework for resolving financial matters between de facto couples, similar to that which applies to married couples."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Under Part VIIIAB of the Act, couples can enter into a Binding Financial Agreement before commencing a de facto relationship, during the relationship or following separation. These agreements are subject to substantially the same formal requirements as those that apply to married couples, including the requirement for each party to obtain independent legal advice."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"When is a relationship considered de facto?"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Whether a de facto relationship exists depends on the individual circumstances of the couple, including the nature and duration of their relationship, their living arrangements, financial interdependence and mutual commitment to a shared life."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Importantly, there is no requirement for a couple to have lived together for two years before entering into a Binding Financial Agreement."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Understanding your financial rights and obligations"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Generally, de facto couples may be eligible to seek a property settlement under the Family Law Act where:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"The relationship has lasted for at least two years;"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"There is a child of the relationship;"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"The relationship has been registered under a prescribed State or Territory law; or"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"One party has made substantial contributions and a failure to make an order would result in serious injustice."}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"In NSW, couples can register their relationship through the NSW Registry of Births, Deaths and Marriages. Registering a relationship can have important legal and financial implications, regardless of its duration."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Planning your financial future together"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Whether you are moving in together, purchasing property, combining finances or bringing significant assets into a relationship, a Binding Financial Agreement can provide greater clarity and certainty about your respective financial interests."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we provide tailored advice to de facto couples at every stage of their relationship, helping them understand their rights, protect their interests and make informed decisions about their financial future."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"De facto couples in NSW use the same federal agreements as married couples. Registering your relationship can bring you within the Family Law Act straight away, so plan the two together."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec. Tash gave no \"In short\" here; the existing one is kept."}</ReviewNote>
          </section>

          {/* ── Trusts, companies and practices ── */}
          <section id="trusts" data-screen-label="Trusts, companies and practices" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Can a Binding Financial Agreement protect business interests and family wealth?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"For individuals with interests in family trusts, private companies, professional practices or significant inherited wealth, a Binding Financial Agreement can be an important part of a broader asset protection strategy."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"When determining a property settlement, the Court may look beyond assets held in an individual's personal name. The nature of a person's interest in, control over and access to assets held within companies and trusts may be relevant in determining whether those assets constitute property or a financial resource."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A carefully drafted Binding Financial Agreement should address these interests and provide clarity as to how they, and any future growth in their value, are to be treated in the event of separation."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Family trusts and companies"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Where family trusts or private companies are involved, it is important that the financial agreement takes into account the underlying legal and financial structures, including trust deeds, company constitutions and shareholder agreements. Consideration should also be given to the interests of other family members and stakeholders."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Business interests and professional practices"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"For business owners and professionals, a Binding Financial Agreement can provide greater certainty regarding the treatment of business interests, professional practices, goodwill and future growth in value. This is particularly important where business partners, shareholders or other third parties have an interest in the ongoing operation and ownership of the business."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Inheritances, gifts and intergenerational wealth"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Financial agreements can also address existing and anticipated inheritances, gifts from family members and financial contributions towards the acquisition of property. Establishing how these assets and any increase in their value are to be treated can help preserve family wealth and minimise the risk of future disputes."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"A coordinated approach to complex financial arrangements"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we have extensive experience advising clients whose financial affairs involve family companies, trusts, professional practices, superannuation interests and complex asset structures."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Where appropriate, we work collaboratively with our clients' accountants, financial advisers, commercial lawyers and estate planning advisers to ensure that their financial agreements complement their broader business, financial and succession planning arrangements."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Our approach is tailored to the individual circumstances of each client, with a focus on protecting financial interests, preserving family wealth and providing long-term certainty."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"If a trust, company or practice is part of the picture, the agreement needs to deal with control as well as ownership, and to fit the documents that already govern the structure."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec. Tash gave no \"In short\" here; the existing one is kept."}</ReviewNote>
          </section>

          {/* ── Transfer duty ── */}
          <section id="duty" data-screen-label="Transfer duty" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Will we pay stamp duty if property is transferred under a Binding Financial Agreement?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"One of the benefits of a Binding Financial Agreement is that property transfers made pursuant to the agreement following separation may be exempt from transfer duty (commonly known as stamp duty)."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"In NSW, section 68 of the Duties Act 1997 provides an exemption from transfer duty for eligible property transfers following the breakdown of a marriage or de facto relationship. This may include the transfer of the family home or an investment property from joint names into one party's sole name, or from one party to the other."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A Binding Financial Agreement entered into before or during a relationship may facilitate access to this exemption if the relationship subsequently breaks down and the relevant statutory requirements are satisfied."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We can advise you on the potential duty implications of your proposed financial arrangements and, where appropriate, work with your accountant or other professional advisers to ensure these are considered when structuring your agreement."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Property transfers between spouses or former partners following separation may be exempt from NSW transfer duty (stamp duty) where the relevant legislative requirements are satisfied. We can advise you on whether the exemption is likely to apply to your circumstances."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec."}</ReviewNote>
          </section>

          {/* ── What sits outside it ── */}
          <section id="outside" data-screen-label="What sits outside it" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What sits outside a prenup?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A Binding Financial Agreement primarily deals with financial matters between you and your partner, including property, assets, liabilities and maintenance. It cannot determine parenting arrangements, including where children will live or how much time they will spend with each parent. These arrangements are dealt with separately, with the children's best interests as the paramount consideration when a court makes parenting orders."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Child support is also governed by separate legislation. While parents can enter into a Binding Child Support Agreement, a prenup cannot simply exclude their child support obligations."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A Binding Financial Agreement can include provisions limiting or excluding spousal or de facto partner maintenance. However, the Family Law Act places certain limitations on the enforceability of these provisions, particularly where a party is unable to support themselves without relying on an income-tested pension, allowance or benefit."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We can advise you on what can and cannot be included in your agreement and how best to structure it to protect your financial interests."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"A prenup can address property division, financial arrangements and maintenance between partners, subject to certain legal limitations. Parenting arrangements and child support are dealt with separately."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec."}</ReviewNote>
          </section>

          {/* ── Being handed one to sign ── */}
          <section id="handed" data-screen-label="Being handed one to sign" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"I've been given a prenup to sign. Where do I start?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Being presented with a prenuptial agreement can raise questions about your relationship, your financial security and what the agreement may mean for your future. Taking the time to understand the proposed terms and obtain independent legal advice is an important first step."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Australian law requires each party to receive independent legal advice before signing a Binding Financial Agreement. Your lawyer will explain the effect of the agreement on your rights, the advantages and disadvantages of entering into it, and the potential financial implications for you."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"You are not obliged to accept the agreement in the form in which it is presented. There may be provisions that require clarification, further financial disclosure or negotiation to better protect your interests."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"It is important that you have sufficient time to consider the agreement, obtain advice and make an informed decision without undue pressure."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we regularly assist clients who have been presented with a proposed Binding Financial Agreement. We provide clear, practical and independent advice, helping you understand your options and negotiate terms that take into account your individual circumstances and financial interests."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Take your time, get your own lawyer, and ask about anything you don't understand. Being asked to sign does not mean being asked to agree to everything."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec. Tash gave no \"In short\" here; the existing one is kept."}</ReviewNote>
          </section>

          {/* ── What affects the cost ── */}
          <section id="cost" data-screen-label="What affects the cost" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What affects the cost of a prenup?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The cost of a Binding Financial Agreement depends on your individual circumstances, the complexity of your financial arrangements and the scope of legal work required."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Factors that may influence the cost include:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"The nature, value and complexity of your assets and liabilities."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Interests in businesses, companies, family trusts or overseas assets."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"The extent of financial disclosure required."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Whether we are preparing the agreement or reviewing and advising on an agreement prepared by another lawyer."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"The extent of negotiations and amendments required before the agreement is finalised."}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we believe in transparency when it comes to legal costs. We explain our fee structure from the outset, provide a written estimate of anticipated legal costs before commencing work and keep you informed of any material changes as your matter progresses."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"As each party is required to obtain independent legal advice, your partner will incur separate legal fees."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              <a href="#book" data-pick-topic="fees" style={{ fontWeight: "600" }}>
                {"Talk to us about costs"}
              </a>
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"The cost of a prenup depends on the complexity of your financial arrangements and the extent of legal work and negotiation required. We explain our fees from the outset and provide a Costs Agreement before commencing work."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec. The \"Talk to us about costs\" link opens the enquiry form with the Fees topic selected."}</ReviewNote>
          </section>

          {/* ── Working with us at Bligh Street ── */}
          <section id="process" data-screen-label="Working with us at Bligh Street" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What is the process for preparing a prenup with Nolan?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Every Binding Financial Agreement is tailored to the individual circumstances of the parties. While the complexity and scope of each agreement will differ, the process generally involves the following stages."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Initial consultation"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We begin with a confidential consultation at our Bligh Street office in the Sydney CBD or by video conference if that is more convenient for you. We take the time to understand your circumstances, financial arrangements, objectives and what you wish to protect. We explain your legal options and advise you on how the agreement can be structured to address your interests."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Financial disclosure"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Both parties should provide full and frank financial disclosure, including details of their assets, liabilities, income, superannuation, business interests and interests in trusts or other financial structures, together with relevant supporting documentation. Comprehensive financial disclosure is an important part of preparing a robust agreement and reducing the risk of a future challenge."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Drafting and negotiation"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We prepare a tailored Binding Financial Agreement that reflects your instructions and financial circumstances. The draft is then provided to your partner's independent legal representative for review and advice. We manage any subsequent negotiations and amendments on your behalf, with a view to reaching agreed terms."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Independent legal advice and signing"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Once the terms have been agreed, each party must receive independent legal advice before signing the agreement. We guide you through the execution process, including the required legal advice statements and associated documentation."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Timing and planning ahead"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The time required to finalise a Binding Financial Agreement will depend on the complexity of your financial arrangements, the availability of financial disclosure and the extent of negotiations required."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If you are planning to marry, we strongly recommend commencing the process well in advance of your wedding. Allowing sufficient time for drafting, negotiation and independent legal advice is important to reducing the risk of a future challenge to the agreement."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"We guide you through each stage of preparing a Binding Financial Agreement, from your initial consultation and financial disclosure to drafting, negotiation, independent legal advice and signing. If you are planning to marry, we recommend commencing the process well in advance of your wedding."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec."}</ReviewNote>
          </section>

          {/* ── If it is ever challenged ── */}
          <section id="court" data-screen-label="If it is ever challenged" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Where would a prenup be challenged in NSW?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If a dispute arises about whether a Binding Financial Agreement is binding or whether it should be set aside, proceedings can be brought in the Federal Circuit and Family Court of Australia."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Careful drafting, comprehensive financial disclosure, independent legal advice and sufficient time for each party to consider the agreement are important steps in reducing the risk of a future challenge."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we assist clients with both the preparation of Binding Financial Agreements and disputes concerning their validity and enforceability."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Disputes concerning the validity or enforceability of a Binding Financial Agreement can be determined by the Federal Circuit and Family Court of Australia. Careful drafting, comprehensive financial disclosure and independent legal advice can help minimise the risk of a future challenge."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec."}</ReviewNote>
          </section>
        </div>
      </div>
    </div>

    {/* ── Your lawyers ── */}
    <section data-screen-label="Your lawyers" data-section="true" style={{ background: "#F8F6F2", borderTop: "1px solid #CFE0EA" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "48px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"Who you would be working with"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0", maxWidth: "24ch", textWrap: "pretty" }}>
            {"Your prenup lawyer in Sydney"}
          </h2>
        </div>
        <div data-person="true" data-reveal="true" style={{ display: "grid", gridTemplateColumns: "148px minmax(0,1fr)", gap: "32px", alignItems: "start", maxWidth: "860px", padding: "34px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
          <img src={images.tashSmall.src} width={images.tashSmall.width} height={images.tashSmall.height} alt="Tash Nolan, Principal at Nolan Family Law and Mediation" loading="lazy" style={{ display: "block", width: "148px", height: "148px", borderRadius: "3px", objectFit: "cover", objectPosition: "50% 20%" }} decoding="async" />
          <div style={{ minWidth: "0" }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "0 0 6px" }}>
              {"Tash Nolan"}
            </h3>
            <div style={{ fontSize: "15px", fontWeight: "600", color: "#3A6D8C", marginBottom: "18px" }}>
              {"Principal"}
            </div>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 14px", maxWidth: "58ch" }}>
              {"With over 16 years of legal experience, Tash brings a broad commercial and legal perspective to her family law practice. Prior to focusing exclusively on family law, she practised in property law, commercial law, and wills and estates, giving her a comprehensive understanding of the broader financial, commercial and estate planning considerations that often underpin Binding Financial Agreements."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 14px", maxWidth: "58ch" }}>
              {"Tash advises clients across all aspects of family law, from straightforward property settlements to complex, high-net-worth financial matters involving business interests, corporate entities, family trusts and superannuation. Her approach to preparing and negotiating Binding Financial Agreements extends beyond the immediate legal considerations, taking into account her clients' long-term financial interests, asset protection objectives and individual circumstances."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 14px", maxWidth: "58ch" }}>
              {"Tash holds a Master of Applied Law in Family Law and is a Nationally Accredited Mediator. Tash has been recognised in Doyle's Guide every year since 2023, and Nolan Family Law & Mediation every year since 2024."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0" }}>
              <a href={url("profile:tash-nolan")} style={{ fontWeight: "600" }}>
                {"Read Tash's profile"}
              </a>
              {" · "}
              <a href={url("team")} style={{ fontWeight: "600" }}>
                {"See everyone at the firm"}
              </a>
            </p>
          </div>
        </div>
        <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback - Prenups & BFAs page\"), applied 13 Dec. Profile text is Tash's own. Her title stays Principal."}</ReviewNote>
      </div>
    </section>

    {/* ── Melbourne toggle and related reading ── */}
    <section data-screen-label="Melbourne toggle and related reading" data-section="true" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "96px 24px" }}>
        <a href={url("melbournePrenups")} data-card="true" data-reveal="true" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "18px 32px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px 34px", color: "#1A2E40", textDecoration: "none", marginBottom: "56px" }}>
          <span style={{ minWidth: "0" }}>
            <span style={{ display: "block", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "8px" }}>
              {"In Victoria instead?"}
            </span>
            {" "}
            <span style={{ display: "block", fontFamily: "var(--font-serif)", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"Our Melbourne office also prepares prenups and binding financial agreements."}
            </span>
            {" "}
            <span style={{ display: "block", fontSize: "16px", lineHeight: "1.6", color: "#4A5A66", marginTop: "6px" }}>
              {"The agreement is federal, but Victoria's wills and estate rules differ, so our Bourke Street team sets them out separately"}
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
            {"Planning ahead: agreements, property and family law in Sydney"}
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "24px" }}>
          <a href={url("sydneyHub")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Family law in Sydney"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Our Sydney guide, from separation to settlement"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("sydneyProperty", "consent-vs-bfa")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Consent orders or a BFA"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"How the two compare, side by side"}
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
              {"Dividing property if a relationship ends"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("article:binding-financial-agreements-are-they-worth-the-paper-theyre-written-on")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Are binding financial agreements worth the paper they're written on?"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"When agreements hold up, and when they do not"}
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
          {" "}
          <a href={url("profile:tash-nolan")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Tash's profile"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Her background, recognition and approach"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
        </div>
        <ReviewNote>{"CHECK · Ben: the Melbourne sub-line, the related reading heading and the six card sub-lines are new copy; the draft gave titles only. Q-5: confirm the article \"Are binding financial agreements worth the paper they're written on?\" is imported and its URL is unchanged. The href here is a guess at the live slug; take the real one from the routes file."}</ReviewNote>
        <AllGuidesLink topic="agreements" />
      </div>
    </section>

    {/* ── Rooms image ── */}
    <section data-screen-label="Rooms image" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0" }}>
        <div data-clip="true" style={{ overflow: "hidden", aspectRatio: "2 / 1", maxHeight: "520px", background: "#E8E4DC" }}>
          <img src="/images/meeting-rooms-at-25-bligh-street-sydney-where-we-c1e5d7b5.webp" width={1300} height={650} alt={`Meeting rooms at ${offices.sydney.streetShort}, Sydney, where couples meet with us to plan their agreements`} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} decoding="async" />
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
            {"Prenup questions, answered plainly"}
          </h2>
        </div>
        <div style={{ maxWidth: "860px", borderTop: "1px solid #E8E4DC" }}>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Is a prenup legally binding in NSW?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Yes, if it follows the Family Law Act's requirements. You both sign, each of you first receives independent legal advice from your own lawyer, and the lawyers' signed advice statements are exchanged. The rules come from federal law, so they are the same in NSW as in every other state."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Does getting married revoke my will in NSW?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Generally, yes. Under the Succession Act 2006 (NSW), marriage revokes an existing will unless it was made in contemplation of that marriage, or says it was made in contemplation of marriage generally. Review your will whenever you sign a prenup."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"What is notional estate?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Notional estate is property outside a deceased person's estate that the Supreme Court of NSW can treat as part of it when deciding a family provision claim. It can include jointly owned assets and some transfers made before death. NSW is unusual in having this power."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Can a prenup stop my partner claiming on my estate?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Not on its own in NSW. A promise not to bring a family provision claim binds only if the Supreme Court approves the release. Your agreement can still show what you both intended, so plan it alongside your wills."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Do de facto couples in NSW need a prenup?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"They don't need one, but many benefit from one. De facto couples in NSW are generally covered by the Family Law Act much as married couples are, so if you are buying property together or bringing significant assets into the relationship, an agreement gives you the same certainty."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Does registering our relationship in NSW matter?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Yes, it can. A relationship registered under the Relationships Register Act 2010 (NSW) meets the Family Law Act's threshold for de facto property claims without the usual two years. If you plan to register, consider an agreement at the same time."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Is transfer duty payable if property changes hands under our agreement?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Often not, if the transfer happens because the relationship has broken down and is made under a binding financial agreement or court orders. Section 68 of the Duties Act 1997 (NSW) provides the exemption. Check with Revenue NSW before the transfer."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"How close to the wedding is too close?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"There is no fixed deadline, but the closer to the wedding an agreement is signed, the easier it is to challenge. In Thorne v Kennedy, the High Court set aside an agreement signed four days before a wedding. Aim to finish months ahead."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Can one lawyer act for both of us?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. Each partner must receive independent legal advice, so you need separate lawyers at separate firms."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Will an overseas prenup work in Australia?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Not necessarily. An agreement signed overseas may not meet the Family Law Act's requirements, so an Australian family lawyer should review it. Often the safest course is to sign a new Australian agreement."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Can we change or end our agreement later?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Yes. You can replace it with a new agreement, or end it with a termination agreement, following the same formal steps. Many couples review their agreement after children, an inheritance or a business sale."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Does a prenup deal with our children?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. Arrangements for children and child support are handled separately from a financial agreement."}
            </p>
          </details>
        </div>
        <ReviewNote>{"LEGAL REVIEW · Tash: every answer, especially notional estate, the section 95 release, registration, duty, overseas agreements and termination (section 90J). SEO · All 12 questions are in FAQPage schema in the head, worded exactly as here. CHECK · Ben: the heading \"Prenup questions, answered plainly\" is new copy, following the property page."}</ReviewNote>
      </div>
    </section>

    {/* ── Consultation CTA ── */}
    <CtaBand
      office="sydney"
      heading={"Plan it properly, and in good time."}
      lede={"Whether you are proposing an agreement or have been asked to sign one, a first conversation will show you where you stand and what to do next. It is confidential, with no obligation."}
      promises={[
        "Run a conflict check before anything else",
        "Explain how an agreement would work for your situation, including your wills",
        "Talk through timing, especially if a wedding is planned",
        "Tell you how our fees work, and put an estimate in writing",
      ]}
      topics={[
        ["bfa", "A prenup or binding financial agreement"],
        ["signing", "I've been asked to sign one"],
        ["wills", "Wills alongside an agreement"],
        ["fees", "Fees and how this works"],
        ["other", "Something else"],
      ]}
      askStage
      stages={[
        ["wedding", "A wedding date is set"],
        ["moving", "Moving in or registering"],
        ["exploring", "Just exploring", true],
      ]}
      topic="bfa"
    />
    <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px" }}>
      <ReviewNote>{"CHECK · Ben: form topic and stage options are new for this page, replacing the property settlement ones. Topic is pre-selected to \"A prenup or binding financial agreement\" (value bfa). The hero button, the \"I'd rather talk it through\" card and the mid-page prompt set it via pickBFA; \"Talk to us about costs\" sets fees. Delivers to the Sydney team."}</ReviewNote>
    </div>
    </>
  );
}
