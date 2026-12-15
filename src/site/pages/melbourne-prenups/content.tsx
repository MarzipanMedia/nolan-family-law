/**
 * Page sections for "melbourne-prenups", converted from export/prenuptial-agreements-melbourne.html
 * by tools/convert-prototype.mjs --notes and then maintained by hand (shared MidPrompt and
 * CtaBand, the hub's photo files). The copy is the approved copy:
 * change wording only with Ben's sign-off. URLs come from the routes file and office details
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
            {"Melbourne · Prenups and BFAs"}
          </div>
          <h1 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(40px, 5.4vw, 72px)", lineHeight: "1.06", letterSpacing: "-0.015em", color: "#1A2E40", margin: "0 0 26px", maxWidth: "17ch", textWrap: "pretty" }}>
            {"Prenups and binding financial agreements in Melbourne"}
          </h1>
          <p data-reveal="true" style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", maxWidth: "52ch", margin: "0 0 20px", textWrap: "pretty" }}>
            {"Entering into a new relationship, planning a marriage or building a life together can be an opportunity to establish clarity around your financial arrangements and future expectations."}
          </p>
          <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "14px", margin: "0 0 38px", maxWidth: "56ch" }}>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Whether you wish to protect assets acquired before your relationship, preserve an inheritance, safeguard business interests or establish greater financial certainty for both parties, a Binding Financial Agreement can form an important part of your broader financial planning."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Commonly referred to as a prenup, a Binding Financial Agreement can be entered into before, during or after a marriage or de facto relationship. It allows you to establish how property and financial matters will be dealt with, subject to certain legal requirements."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, our Melbourne family lawyers provide considered, strategic advice on the preparation, review and negotiation of Binding Financial Agreements. We advise clients with a broad range of financial circumstances, including complex business interests, corporate structures, family trusts and intergenerational wealth."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Led by Partner Anastasia Simes and based at "}
              {offices.melbourne.streetShort}
              {" in the Melbourne CBD, our Melbourne team provides personalised legal advice tailored to your individual circumstances, financial objectives and long-term interests."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Our approach is to help you establish financial clarity and certainty through careful planning, comprehensive advice and considered drafting."}
            </p>
          </div>
          <div data-reveal="true" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a href="#book" data-press="true" data-pick-topic="bfa" data-cta-position="hero" style={{ background: "#B4552F", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", textDecoration: "none" }}>
              {"Talk to us"}
            </a>
            {" "}
            <PhoneLink office="melbourne" location="body" position="hero" data-click-location="body" data-cta-position="hero" data-press="true" style={{ border: "1px solid #BFC8D2", color: "#1A2E40", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", background: "rgba(248,246,242,0.6)", textDecoration: "none" }}>
              {offices.melbourne.phoneDisplay}
            </PhoneLink>
          </div>
          <ReviewNote>{"SEO · H1, title tag and meta description unchanged: Tash's heading line matches the H1 word for word. CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Prenups and BFAs in Melbourne\"), applied 13 Dec. Hero copy is Tash's intro; her line \"Protecting your financial interests. Planning for your future with confidence.\" is the strapline under the byline, as on the Sydney page. The three points under Anastasia's photo are Tash's new banner."}</ReviewNote>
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
                {"Asset protection and financial certainty"}
              </div>
            </div>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Tailored agreements and independent legal advice"}
              </div>
            </div>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Melbourne CBD or video consultations"}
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
            {"Prenups and binding financial agreements"}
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
          {"Protecting your financial interests. Planning for your future with confidence."}
        </h2>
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
              {"A prenuptial agreement, commonly referred to as a prenup, is a type of Binding Financial Agreement made under the Family Law Act 1975."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"A Binding Financial Agreement allows you to establish how your assets, liabilities, superannuation and maintenance will be dealt with in the event of separation. Agreements can be entered into before, during or after a marriage or de facto relationship."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"For an agreement to be binding, specific legal requirements must be satisfied, including the requirement for each party to obtain independent legal advice before signing."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"Comprehensive financial disclosure, careful drafting and allowing sufficient time for negotiation and independent legal advice are important considerations in reducing the risk of a future challenge."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"A Binding Financial Agreement does not determine parenting arrangements or replace a will, but it can form an important part of your broader financial and estate planning arrangements."}
            </p>
          </div>
        </aside>
        <ReviewNote>{"CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Prenups and BFAs in Melbourne\"), applied 13 Dec. Tash asked for a question in this box and rewrote the answer. CHECK · Ben: the question \"What is a prenup, and is it binding?\" is ours, worded as on the Sydney page (Tash gave none)."}</ReviewNote>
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
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0", maxWidth: "24ch", textWrap: "pretty" }}>
            {"Where are you starting from?"}
          </h2>
        </div>
        <div data-route-cards="6" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "24px" }}>
          <a href="#binding" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"We're getting married"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"You want an agreement in place well before the day."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#defacto" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"We live together, or are about to"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"De facto and registered relationships."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#wills" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"A second marriage, with children of our own"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Keeping what you meant for them safe."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#property" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"A family business, farm or trust"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Protecting what the wider family relies on."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#asked" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"My partner has asked me to sign one"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"You need your own lawyer, and we can be it."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#book" data-card="true" data-reveal="true" data-pick-topic="bfa" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"Not sure where to start"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Tell us a little and we will call you."}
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
            <a href="#who" data-toc-link="who" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Who it is for"}
            </a>
            {" "}
            <a href="#what" data-toc-link="what" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"What it is"}
            </a>
            {" "}
            <a href="#binding" data-toc-link="binding" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"What makes it binding"}
            </a>
            {" "}
            <a href="#defacto" data-toc-link="defacto" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"De facto and registered relationships"}
            </a>
            {" "}
            <a href="#wills" data-toc-link="wills" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Your will and estate"}
            </a>
            {" "}
            <a href="#property" data-toc-link="property" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Property and duty"}
            </a>
            {" "}
            <a href="#limits" data-toc-link="limits" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"What it can't do"}
            </a>
            {" "}
            <a href="#asked" data-toc-link="asked" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"If you've been asked to sign one"}
            </a>
            {" "}
            <a href="#process" data-toc-link="process" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"How it works with us"}
            </a>
            {" "}
            <a href="#challenge" data-toc-link="challenge" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"If an agreement is challenged"}
            </a>
            {" "}
            <a href="#talking" data-toc-link="talking" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Raising it with your partner"}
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
              <a href="#who" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Who it is for"}
              </a>
              {" "}
              <a href="#what" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"What it is"}
              </a>
              {" "}
              <a href="#binding" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"What makes it binding"}
              </a>
              {" "}
              <a href="#defacto" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"De facto and registered relationships"}
              </a>
              {" "}
              <a href="#wills" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Your will and estate"}
              </a>
              {" "}
              <a href="#property" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Property and duty"}
              </a>
              {" "}
              <a href="#limits" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"What it can't do"}
              </a>
              {" "}
              <a href="#asked" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"If you've been asked to sign one"}
              </a>
              {" "}
              <a href="#process" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"How it works with us"}
              </a>
              {" "}
              <a href="#challenge" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"If an agreement is challenged"}
              </a>
              {" "}
              <a href="#talking" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Raising it with your partner"}
              </a>
              {" "}
              <a href="#faq" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Questions"}
              </a>
            </nav>
          </details>

          {/* ── Who it is for ── */}
          <section id="who" data-screen-label="Who it is for" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Is a prenup worth having, and who is it for?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Most couples never need to rely on a financial agreement. Its value lies in the certainty it gives while the relationship is going well, and in the time and cost it saves if it is ever needed."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The couples who come to our Melbourne office usually have something specific they want to look after. One partner may own a home bought before the relationship, or be the next generation in a family farm in regional Victoria. A couple marrying for the second time may want to make sure their adult children still inherit what was always meant for them. Someone may hold an interest in a family trust that the wider family would like kept separate. Others have moved to Melbourne from overseas with an agreement signed elsewhere and want to know whether it still works here."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"None of these situations means a relationship is expected to fail. They mean there is something one or both of you are responsible for beyond the two of you, and an agreement is a way of honouring that."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"A prenup is most useful where there is a home, business, farm, trust or inheritance to protect, or children from an earlier relationship. It is about clarity, not mistrust."}
              </p>
            </div>
          </section>

          {/* ── What it is ── */}
          <section id="what" data-screen-label="What it is" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What is a binding financial agreement?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"\"Prenup\" is the everyday word. The legal term in Australia is a financial agreement, often called a binding financial agreement or BFA. It is a private contract made under the Family Law Act 1975, which is federal law, so the same rules apply in Melbourne as anywhere else in Australia. What changes from state to state is the law that sits around the agreement, such as wills, estates and duty, and that is where much of this page focuses."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 28px", textWrap: "pretty" }}>
              {"An agreement can be made at four points in a relationship:"}
            </p>
            <div data-reveal="true" style={{ overflowX: "auto", marginBottom: "28px", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
              <table style={{ width: "100%", minWidth: "560px", borderCollapse: "collapse", fontSize: "16px", background: "#FEFDFB" }}>
                <caption style={{ captionSide: "top", textAlign: "left", padding: "18px 22px 0", fontSize: "14px", color: "#4A5A66" }}>
                  {"When a Binding Financial Agreement can be made"}
                </caption>
                <thead>
                  <tr>
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }}>
                      {"When"}
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }}>
                      {"Married couples"}
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }}>
                      {"De facto couples"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Before marriage or commencing a de facto relationship"}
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
                      {"During the relationship"}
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
                      {"Section 90C (before divorce becomes final)"}
                    </td>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Section 90UD"}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", verticalAlign: "top" }}>
                      {"After divorce"}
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
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Each can deal with property, financial resources and superannuation, and can address maintenance of one partner by the other. A well-drafted agreement also records the reasons behind its terms, which helps if anyone later has to interpret it."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"A prenup is a federal financial agreement that can be signed before, during or after a marriage or de facto relationship. Victorian law matters for what surrounds it."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Prenups and BFAs in Melbourne\"), applied 13 Dec. Table updated to Tash's version: section 90C covers agreements made after separation but before divorce becomes final, and section 90D after divorce. The sentence above the table (\"four points\") now matches its four rows. Tash gave no other changes to this section. LEGAL REVIEW · Tash: superannuation splitting under an agreement (paragraph below the table)."}</ReviewNote>
          </section>

          {/* ── What makes it binding ── */}
          <section id="binding" data-screen-label="What makes it binding" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What makes a prenup legally binding, and can it be challenged?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A Binding Financial Agreement must satisfy specific legal requirements under Australian family law."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Importantly, each party must obtain independent legal advice before signing the agreement. This advice must address the effect of the agreement on their legal rights and the advantages and disadvantages of entering into it at that time."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Both parties must sign the agreement, and the required legal advice statements must be provided."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Can a Binding Financial Agreement be set aside?"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Even where the formal requirements have been satisfied, a Binding Financial Agreement may be set aside by the Court in certain circumstances, including:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"Fraud, including the non-disclosure of material financial information."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Duress, undue influence or unconscionable conduct."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Circumstances arising after the agreement was made that make it impracticable to carry out."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"A material change in circumstances relating to the care, welfare or development of a child that would result in hardship if the agreement remained in effect."}
              </li>
            </ul>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Why timing and preparation matter"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The High Court decision in "}
              <a href="https://www.hcourt.gov.au/cases-and-judgments/judgments/judgments-1998-current/thorne-v-kennedy" target="_blank" rel="noopener" style={{ fontWeight: "600" }}>
                <em>{"Thorne v Kennedy"}</em>
                {" [2017] HCA 49"}
              </a>
              {" highlights the importance of allowing sufficient time for each party to consider the agreement, obtain independent legal advice and make an informed decision without undue pressure."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Careful drafting, comprehensive financial disclosure and allowing adequate time for advice and negotiation are important steps in reducing the risk of a future challenge."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Our Melbourne family lawyers take a considered and thorough approach to preparing, reviewing and negotiating Binding Financial Agreements, with a focus on protecting your financial interests and achieving greater long-term certainty."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Independent legal advice, comprehensive financial disclosure, careful drafting and sufficient time to consider an agreement without undue pressure are important safeguards in reducing the risk of a future challenge."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Prenups and BFAs in Melbourne\"), applied 13 Dec. Thorne v Kennedy links to the High Court judgment page, as on the Sydney page (Tash's copy gives the case name without a link)."}</ReviewNote>
          </section>

          {/* ── De facto and registered relationships ── */}
          <section id="defacto" data-screen-label="De facto and registered relationships" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Should de facto couples in Victoria consider a Binding Financial Agreement?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"You do not need to be planning a marriage to benefit from a Binding Financial Agreement."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Whether you are moving in together, purchasing property jointly or have been in an established de facto relationship for several years, a Binding Financial Agreement can help protect your financial interests and establish greater certainty about your future."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Under Australian family law, eligible de facto couples have similar financial rights and obligations to married couples following separation. Financial agreements for de facto couples are subject to similar legal requirements, including the requirement for each party to obtain independent legal advice before signing."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"In Victoria, couples can also register their relationship under the Relationships Act 2008. Registration may have important legal implications, including eligibility to seek a property settlement even where the relationship has lasted less than two years."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Whether or not you choose to register your relationship, a Binding Financial Agreement can be a valuable part of your broader financial planning."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Our Melbourne family lawyers can advise you on the legal implications of entering into a de facto relationship and prepare a tailored agreement that reflects your financial circumstances, objectives and long-term interests."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Binding Financial Agreements are available to de facto couples as well as married couples. They can help protect your financial interests and provide greater certainty, regardless of whether your relationship is registered."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Prenups and BFAs in Melbourne\"), applied 13 Dec."}</ReviewNote>
          </section>

          {/* ── Your will and estate ── */}
          <section id="wills" data-screen-label="Your will and estate" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How does a prenup affect my will in Victoria?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A Binding Financial Agreement and a will serve different purposes, but both can form important parts of your broader financial and estate planning arrangements."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"The effect of marriage and divorce on your will"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"In Victoria, marriage generally revokes an existing will, subject to certain exceptions, including where the will was made in contemplation of that marriage."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Divorce also has legal implications for your will, generally revoking provisions benefiting your former spouse and their appointment as executor. Separation alone does not have the same effect."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Reviewing your will is particularly important if you are entering a second marriage, have children from a previous relationship or wish to preserve established assets or intergenerational wealth."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"How a Binding Financial Agreement works alongside your will"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A Binding Financial Agreement primarily addresses financial arrangements in the event of separation. While an agreement can continue to operate following the death of a party, it does not replace a will or prevent an eligible person from making a family provision claim against an estate in Victoria."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Careful consideration should therefore be given to how your Binding Financial Agreement and estate planning arrangements work together to reflect your long-term financial objectives and wishes."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Anastasia Simes, Partner of our Melbourne practice, has experience in both Binding Financial Agreements and wills. This broader legal perspective allows us to consider your financial arrangements in the context of your wider estate planning objectives, particularly where complex financial structures, blended families or intergenerational wealth are involved."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"A Binding Financial Agreement complements, rather than replaces, your will. We recommend reviewing both as part of your broader financial and estate planning arrangements."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Prenups and BFAs in Melbourne\"), applied 13 Dec. Tash's copy names Anastasia for wills, which closes the earlier check."}</ReviewNote>
          </section>

          {/* ── Mid-page prompt ── (shared with the hubs, D-31) */}
          <MidPrompt office="melbourne" img={images.anastasia} objectPosition="50% 12%" heading="Thinking about an agreement before a wedding or a move?" text="The earlier we talk, the more options you have." cta="Talk to us" topic="bfa" />

          {/* ── Property and duty ── */}
          <section id="property" data-screen-label="Property and duty" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How does a prenup deal with property, and is stamp duty payable?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A Binding Financial Agreement can provide greater certainty about how property and financial interests will be dealt with in the event of separation."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"An agreement can be tailored to address a range of financial arrangements, including:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"Property and assets acquired before the relationship."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Property purchased jointly during the relationship."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Business interests, companies and family trusts."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Inheritances, family gifts and intergenerational wealth."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Increases in the value of assets during the relationship."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Financial contributions made towards property owned by the other partner."}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Where complex financial structures are involved, careful drafting is particularly important. We can work alongside your accountants, financial advisers and other professional advisers to ensure your agreement takes into account your broader financial and commercial arrangements."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Stamp duty on property transfers in Victoria"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If a Binding Financial Agreement is implemented following separation, it may involve transferring ownership of property between the parties."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"In Victoria, eligible property transfers arising from the breakdown of a marriage or de facto relationship may be exempt from land transfer duty, commonly known as stamp duty. This exemption may extend to the family home, investment properties and other real estate, provided the relevant legislative requirements are satisfied."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Our Melbourne family lawyers can advise you on the potential duty implications of your proposed financial arrangements and ensure these are considered when structuring your agreement, obtaining expert advice where appropriate."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"A Binding Financial Agreement can help protect property, business interests and family wealth. Eligible property transfers following separation may also be exempt from Victorian stamp duty."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Prenups and BFAs in Melbourne\"), applied 13 Dec. CHECK · Ben: the last sentence before the In short box reads \"obtaining expert advice\"; Tash's word there is the one the site does not use (D-05), changed as \"expert valuation\" was elsewhere."}</ReviewNote>
          </section>

          {/* ── What it can't do ── */}
          <section id="limits" data-screen-label="What it can't do" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What can't a prenup do?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"While a Binding Financial Agreement can provide greater certainty about your financial arrangements, there are certain matters it cannot determine."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Parenting arrangements"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A Binding Financial Agreement cannot determine where your children will live, how much time they will spend with each parent or how decisions about their upbringing will be made."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Parenting arrangements are dealt with separately, with the children's best interests as the priority."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Child support"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Child support is governed by separate legislation and cannot simply be excluded through a Binding Financial Agreement. Parents may, however, formalise their child support arrangements through a separate Binding Child Support Agreement."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Spousal and de facto partner maintenance"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A Binding Financial Agreement can include provisions limiting or excluding maintenance. However, Australian family law places certain restrictions on the effectiveness of these provisions, particularly where a party is unable to support themselves without relying on an income-tested government benefit."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Our Melbourne family lawyers can advise you on the scope and limitations of a Binding Financial Agreement and how best to structure it to protect your financial interests."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"A Binding Financial Agreement addresses financial matters between partners. Parenting arrangements and child support are dealt with separately, and provisions excluding maintenance are subject to legal limitations."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Prenups and BFAs in Melbourne\"), applied 13 Dec."}</ReviewNote>
          </section>

          {/* ── If you've been asked to sign one ── */}
          <section id="asked" data-screen-label="If you've been asked to sign one" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"My partner has asked me to sign a prenup. What should I do?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Being presented with a Binding Financial Agreement can raise questions about your financial security and what the proposed agreement may mean for your future. Taking the time to understand its terms and obtain independent legal advice is an important first step."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Your lawyer will explain how the agreement affects your legal rights, the advantages and disadvantages of entering into it, and the potential financial implications for you."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"You are not obliged to accept the agreement in the form in which it is presented. There may be provisions that require clarification, further financial disclosure or negotiation to better protect your interests."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"It is important that you have sufficient time to consider the agreement, obtain advice and make an informed decision without undue pressure."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Our Melbourne family lawyers regularly assist clients who have been presented with a proposed Binding Financial Agreement. We provide considered, independent advice and assist you in negotiating terms that reflect your individual circumstances and financial interests."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Obtain independent legal advice before signing a prenup. Take the time to understand its implications and negotiate its terms where appropriate."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Prenups and BFAs in Melbourne\"), applied 13 Dec. Tash's own wording (\"regularly assist clients who have been presented with\" an agreement) closes the earlier check."}</ReviewNote>
          </section>

          {/* ── How it works with us ── */}
          <section id="process" data-screen-label="How it works with us" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What is the process for preparing a prenup with our Melbourne team?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Every Binding Financial Agreement is tailored to your individual circumstances, financial arrangements and long-term objectives. While the complexity of each agreement will differ, the process generally involves the following stages."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Initial consultation"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We begin with a confidential consultation at our Bourke Street office in the Melbourne CBD or by video conference. We take the time to understand your financial circumstances, what you wish to protect and your objectives for the agreement. We explain your legal options and recommend an approach tailored to your needs."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Financial disclosure"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Both parties should provide full and frank financial disclosure, including details of their assets, liabilities, income, superannuation, business interests and other financial resources, together with relevant supporting documentation."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Comprehensive financial disclosure is an important part of preparing a robust agreement and reducing the risk of a future challenge."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Drafting and negotiation"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We prepare a tailored Binding Financial Agreement that reflects your instructions, financial circumstances and objectives. The proposed agreement is then provided to your partner's independent legal representative for review and advice."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We manage any subsequent negotiations and amendments on your behalf, with a view to reaching agreed terms that protect your financial interests."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Independent legal advice and signing"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Once the terms have been agreed, each party must receive independent legal advice before signing. We guide you through the signing process, including the required legal advice statements and associated documentation."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Timing and planning ahead"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The time required to finalise a Binding Financial Agreement will depend on the complexity of your financial arrangements, the availability of financial disclosure and the extent of negotiations required."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If you are planning to marry, we recommend commencing the process well in advance of your wedding to allow sufficient time for careful drafting, negotiation and independent legal advice."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Understanding your legal costs"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We are committed to transparency when it comes to legal costs. Our Melbourne family lawyers explain our fee structure from the outset, provide a written estimate of anticipated legal costs and keep you informed of any material changes as your matter progresses."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              <a href="#book" data-pick-topic="fees" style={{ fontWeight: "600" }}>
                {"Talk to us about costs"}
              </a>
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"We guide you through every stage, from financial disclosure and drafting to negotiation, independent legal advice and signing. We recommend starting well in advance of your wedding."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Prenups and BFAs in Melbourne\"), applied 13 Dec. The \"Talk to us about costs\" link opens the enquiry form on this page with the Fees topic selected, as before."}</ReviewNote>
          </section>

          {/* ── If an agreement is challenged ── */}
          <section id="challenge" data-screen-label="If an agreement is challenged" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What happens if a Binding Financial Agreement is challenged?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Disputes concerning whether a Binding Financial Agreement is legally binding or whether it should be set aside can be determined by the Federal Circuit and Family Court of Australia."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Careful drafting, comprehensive financial disclosure, independent legal advice and sufficient time for each party to consider the agreement are important safeguards in reducing the risk of a future challenge."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Our Melbourne family lawyers can advise you on the validity and enforceability of an existing Binding Financial Agreement and provide strategic advice and representation, whether you are seeking to challenge an agreement or uphold its terms."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Careful preparation and independent legal advice can help reduce the risk of a future challenge. Our Melbourne family lawyers can assist with disputes concerning the validity and enforceability of Binding Financial Agreements."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Prenups and BFAs in Melbourne\"), applied 13 Dec. The court's Melbourne and Dandenong registry details are no longer in this section."}</ReviewNote>
          </section>

          {/* ── Raising it with your partner ── */}
          <section id="talking" data-screen-label="Raising it with your partner" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How do I raise a prenup with my partner?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"For many people this is the hardest part. It can feel as if suggesting an agreement means you are planning for the worst."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"It helps to start from the reason, not the document. \"Mum and Dad want the farm to stay in the family\" or \"I want my kids to know the house is theirs one day\" is easier to hear than \"I think we need a prenup\". It also helps to raise it early, long before anything is booked, so it is a conversation rather than a condition."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Many couples find the process brings them closer. Talking openly about money, debts and expectations is something most relationships benefit from, and each of you has your own lawyer to make sure your interests are looked after."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Start with why it matters to you, raise it early, and let the process do the rest."}
              </p>
            </div>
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
              {". She has practised family law for more than a decade, with experience in complex financial matters, and she also drafts wills, which makes her well placed to look at an agreement alongside your estate planning."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0" }}>
              <a href={url("profile:anastasia-simes")} style={{ fontWeight: "600" }}>
                {"Read Anastasia's profile"}
              </a>
            </p>
          </div>
        </div>
        <ReviewNote>{"CHECK · Ben: \"more than a decade\" follows the hub's rule until her years are confirmed (her live profile says 11). CHANGED · Copy from Tash's email of 13 Dec 2026 (\"Website feedback: Prenups and BFAs in Melbourne\"), applied 13 Dec. Tash's reviewer card is removed at her request; the byline at the top still names her as reviewer."}</ReviewNote>
      </div>
    </section>

    {/* ── Sydney toggle and related reading ── */}
    <section data-screen-label="Sydney toggle and related reading" data-section="true" style={{ background: "#F8F6F2", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "96px 24px" }}>
        <a href={url("sydneyPrenups")} data-card="true" data-reveal="true" data-location-toggle="true" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "18px 32px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px 34px", color: "#1A2E40", textDecoration: "none", marginBottom: "56px" }}>
          <span style={{ minWidth: "0" }}>
            <span style={{ display: "block", fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "8px" }}>
              {"In New South Wales instead?"}
            </span>
            {" "}
            <span style={{ display: "block", fontFamily: "var(--font-serif)", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"Our Sydney team also prepares prenups and binding financial agreements."}
            </span>
          </span>
          {" "}
          <span data-arrow="true" aria-hidden="true" style={{ fontSize: "20px", color: "#3A6D8C" }}>
            {"→"}
          </span>
        </a>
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
          <a href={url("melbourneProperty")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Property settlement in Melbourne"}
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
          <a href={url("profile:anastasia-simes")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Anastasia's profile"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
        </div>
        <ReviewNote>{"BEN · The \"De facto property rights in Victoria\" card (D-28 article) is in the markup but hidden until the article is live. Its URL is the proposal in REDIRECT-MAP.csv."}</ReviewNote>
        <AllGuidesLink topic="agreements" />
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
              {"Is a prenup legally binding in Victoria?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Yes, if it meets the requirements of the Family Law Act. Both partners must sign, each must receive independent legal advice from their own lawyer before signing, and the lawyers' signed statements must be exchanged. Because the law is federal, the rules are the same in Victoria as in the rest of Australia."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Do de facto couples in Victoria need one?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Not every de facto couple needs an agreement, but the Family Law Act applies to Victorian de facto couples much as it does to married couples. If you have significant assets or are buying property together, an agreement gives you the same certainty a married couple can have."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Does registering our relationship change anything?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"It can. A relationship registered under the Relationships Act 2008 (Vic) can allow either partner to seek property orders without waiting for the relationship to reach two years. If you are planning to register, consider an agreement at the same time."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Does getting married cancel my will?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"In Victoria, marriage generally revokes a will made before it, unless the will was made in contemplation of that marriage. Anyone signing a prenup should review their will at the same time."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Can my partner still make a claim on my estate?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Possibly. A financial agreement deals with separation. A family provision claim under Victorian law is a separate process, and an agreement does not automatically prevent one. Plan your wills and your agreement together."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"How close to the wedding is too close?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"There is no fixed cut-off, but an agreement signed shortly before a wedding is more open to challenge, as the High Court's decision in Thorne v Kennedy showed. Aim to have it finished well before the date, ideally before major arrangements are locked in."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Can we use the same lawyer?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. Each of you must receive independent legal advice, which in practice means separate lawyers at separate firms."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Is an overseas prenup valid here?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Not automatically. An agreement made overseas may not meet the Family Law Act's requirements, so have it reviewed by an Australian family lawyer. Often the answer is a new Australian agreement."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Is duty payable if property changes hands under the agreement?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"In Victoria, a transfer made solely because a marriage or domestic relationship has ended can be exempt from land transfer duty. Whether it applies depends on the transfer, so check with the State Revenue Office at the time."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Can an agreement be changed later?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Yes. You can make a new agreement that replaces the old one, or end it with a termination agreement, following the same formal steps. Many couples review their agreement after major events such as children or an inheritance."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Does a prenup cover our children?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. Parenting arrangements and child support are dealt with separately from a financial agreement."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"What happens if we never sign one?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"If the relationship ends, property is divided under the Family Law Act, by agreement between you or, if you can't agree, by the court, looking at contributions and future needs."}
            </p>
          </details>
        </div>
        <ReviewNote>{"LEGAL REVIEW · Tash: every answer, especially registration, estate claims, overseas agreements, termination (section 90J) and duty. SEO · All 12 questions are in FAQPage schema, worded exactly as on the page."}</ReviewNote>
      </div>
    </section>

    {/* ── Consultation CTA ── (the shared band: topic BFA, no stage question) */}
    <CtaBand office="melbourne" heading={"Talk it through with someone who has seen it before."} lede={`A first conversation is confidential and there is no obligation. Visit us at ${offices.melbourne.streetShort}, Melbourne, or meet by video from anywhere in Victoria.`} topic="bfa" submitLabel="Book a consultation" />
    </>
  );
}
