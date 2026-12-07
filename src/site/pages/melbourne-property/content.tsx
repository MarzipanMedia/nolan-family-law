/**
 * Page sections for "melbourne-property", converted from export/property-settlement-melbourne.html
 * by tools/convert-prototype.mjs --notes and then maintained by hand (shared MidPrompt and
 * CtaBand, the hub's photo files, LiveLink for the two D-28 articles). The copy is the approved copy:
 * change wording only with Ben's sign-off. URLs come from the routes file and office details
 * from the office config, never from this file.
 */
import { url, isLive } from '@/config/routes';
import { offices } from '@/config/offices';
import { PhoneLink } from '@/components/PhoneLink';
import { ReviewNote } from '@/components/ReviewNote';
import { LiveLink } from '@/components/LiveLink';
import { MidPrompt } from '@/components/MidPrompt';
import { CtaBand } from '@/components/CtaBand';
import { Picture } from '@/components/Picture';
import { images } from '@/site/images';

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
            {"Once a relationship ends, the money questions rarely wait their turn. Can I stay in the house? What happens to my super, or to the mortgage in both our names? Is the inheritance from my mother still mine?"}
          </p>
          <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "14px", margin: "0 0 38px", maxWidth: "56ch" }}>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Leaving those questions open carries its own risk. Deadlines keep running from the day a divorce takes effect or a de facto relationship ends, and an arrangement made over the kitchen table binds neither of you, however fair it felt at the time."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Our Melbourne office helps Victorians work out what is in the pool, reach a fair division, and record it in a form that lasts: consent orders or a financial agreement, with court kept for the cases that truly need it."}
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
          {"Clear advice on dividing a home, super and debts after separating in Victoria."}
        </h2>
        <aside aria-labelledby="quick-answer" data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px 56px", padding: "40px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
          <div>
            <div id="quick-answer" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "14px" }}>
              {"Quick answer"}
            </div>
          </div>
          <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", maxWidth: "62ch", textWrap: "pretty" }}>
            {"Separating couples in Victoria divide their property under the federal Family Law Act 1975, whether they were married or in a de facto relationship that ended on or after 1 March 2009. Everything either of you owns or owes goes into the picture, including superannuation. There is no automatic 50/50 split: since 10 June 2025 the Act sets out what the court weighs, including contributions, each person's future circumstances, the economic effect of family violence and any wasted assets. Married couples generally have 12 months from when a divorce order takes effect to apply to the court, and de facto couples two years from separation. Most settle by agreement and make it binding with consent orders or a financial agreement."}
          </p>
        </aside>
        <ReviewNote>{"LEGAL REVIEW · Tash: the whole box, especially the 1 March 2009 date, the 10 June 2025 summary and both time limits."}</ReviewNote>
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
            {"Where are you starting from?"}
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "1.7", color: "#4A5A66", margin: "0", maxWidth: "56ch", textWrap: "pretty" }}>
            {"Choose the situation closest to yours. Each card opens the part of the guide written for it."}
          </p>
        </div>
        <div data-route-cards="6" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "24px" }}>
          <a href="#consent-vs-bfa" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"We have agreed, and want it settled properly"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Consent orders or a financial agreement."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#divide" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"I am not sure what I am entitled to"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"What goes in the pool, and how it is weighed."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#timelimits" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"I am worried about a deadline"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"The 12 month and two year limits."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#home" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"The house is the big question"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Staying, selling or transferring a Victorian title."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#safety" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"There has been violence or control"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"How it bears on property, and where to find support. If you are in danger now, call 000."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#defacto" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"We were never married"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"De facto property rights in Victoria."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
        </div>
        <ReviewNote>{"CHECK · Ben: card 5 names 000 only, matching the child custody card. Support services sit in #safety."}</ReviewNote>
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
          <section id="what" data-screen-label="What it covers" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What does a property settlement cover in Victoria?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A property settlement is the formal division of what a separating couple owns and owes. In Victoria it happens under the same federal law as in every other state, so a Melbourne couple and a Brisbane couple start from the same rules. What differs is the Victorian machinery around it: the land titles office, the State Revenue Office, the Magistrates' Court and the Victorian services that support people leaving unsafe relationships. This page covers both."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The pool is wide. It takes in the home and any other real estate, savings, shares, businesses, interests in trusts, cars, superannuation and the debts against all of them, whoever's name they sit in and whenever they were acquired. Something owned before the relationship, or received as a gift or inheritance, is still part of the picture, although how much weight it carries depends on the facts."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Separation and divorce are separate processes. You can settle your property months before a divorce, or without ever divorcing, and a divorce on its own divides nothing. Our page on "}
              <a href={url("melbourneHub")} style={{ fontWeight: "600" }}>
                {"family law in Melbourne"}
              </a>
              {" explains separation and divorce in Victoria, and this page goes further into the money."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Property settlement in Victoria follows the federal Family Law Act. The pool includes everything either of you owns or owes, super included, and it is a separate process from divorce."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: \"whenever they were acquired\", and the treatment of pre-relationship assets, gifts and inheritances in summary form."}</ReviewNote>
          </section>

          {/* ── Time limits ── */}
          <section id="timelimits" data-screen-label="Time limits" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How long do I have to apply?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Two clocks matter. If you were married, you generally have "}
              <span style={{ fontWeight: "600", color: "#1A2E40" }}>
                {"12 months from the day your divorce order takes effect"}
              </span>
              {" to apply to the court for property orders or spousal maintenance. If you were in a de facto relationship, the limit is "}
              <span style={{ fontWeight: "600", color: "#1A2E40" }}>
                {"two years from the day the relationship ended"}
              </span>
              {"."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Consent orders count as an application, so they need to be filed within the same window. A financial agreement is not caught by these limits in the same way, but it still needs to be signed properly, and leaving it late makes any dispute harder."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If a deadline passes, you need the court's permission to apply out of time. That is not a formality. The court generally needs to be satisfied that real hardship would follow if permission were refused, and nobody can promise it will be given. The safer course is to start well before either date."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"The clocks also explain why the date you separated matters so much, especially for de facto couples. People can be separated while still living under one roof, and if the date is ever disputed, records such as changed bank arrangements, separate sleeping arrangements and what you told family become evidence."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"12 months from a divorce order taking effect, or two years from the end of a de facto relationship. After that you need the court's permission, which is never guaranteed."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: sections 44(3) and 44(5), leave out of time and the hardship test (section 44(4) and (6)), the statement that consent orders must be filed within time, and the sentence about financial agreements and the limits."}</ReviewNote>
          </section>

          {/* ── How it is decided ── */}
          <section id="divide" data-screen-label="How it is decided" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How is property divided under the 2025 changes?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"There is no formula and no presumption of equal shares. Since 10 June 2025, the Family Law Act has set out the matters a court must consider in a single place (section 79 for married couples, section 90SM for de facto couples), replacing the older approach that many websites still describe."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"In practice the court works out what the property and the debts are, then looks back at what each of you contributed and forward at your circumstances, and asks whether the result is just and equitable. Contributions are both financial and non-financial: wages and savings count, and so do caring for children and running the household. Looking forward, the court considers matters such as age, health, earning capacity and who will be providing a home for the children."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 28px", textWrap: "pretty" }}>
              {"The 2025 changes made several things explicit that were previously argued case by case:"}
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
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"The court does not have to follow a fixed sequence of steps, and the outcome rests on the particular facts. A long relationship where both people contributed in different ways often ends close to equal. A short one, or one where most of the wealth came from one side, often does not."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"No automatic 50/50. The court weighs what each of you contributed and your future circumstances. Since June 2025 it also expressly considers family violence, wasted assets, debts, housing the children and pets."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: the restructured section 79 and section 90SM; the five rows of the table (section 79(5) and the companion animal provisions in section 79(6) and (7)); \"no fixed sequence of steps\"; and the last paragraph, which generalises about outcomes."}</ReviewNote>
          </section>

          {/* ── Making it final ── */}
          <section id="consent-vs-bfa" data-screen-label="Making it final" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How do we make an agreement final?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"An agreement you reach between yourselves, by email or over a coffee, is not binding. Either of you can change your mind, and either of you can still make a claim within the time limits, including against property bought or received after you thought it was settled. There are two ways to make it final."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              <span style={{ fontWeight: "600", color: "#1A2E40" }}>
                {"Consent orders"}
              </span>
              {" turn your agreement into orders of the Federal Circuit and Family Court of Australia. You both sign an application and the proposed orders, and they are filed with the court. A registrar reads them to check the division is just and equitable, and that the paperwork works. Nobody has to attend a hearing. Once made, the orders bind you both and the court can enforce them."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 28px", textWrap: "pretty" }}>
              <span style={{ fontWeight: "600", color: "#1A2E40" }}>
                {"A financial agreement"}
              </span>
              {" is a private contract under the Family Law Act, made after separation: section 90C or 90D for married couples, depending on whether a divorce has happened, and section 90UD for de facto couples. It does not go to the court for approval, but it is only binding if strict requirements are met, including independent legal advice for each of you, certified by your lawyers."}
            </p>
            <div data-reveal="true" data-table-scroll="true" style={{ overflowX: "auto", marginBottom: "28px", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
              <table style={{ width: "100%", minWidth: "640px", borderCollapse: "collapse", fontSize: "16px", background: "#FEFDFB" }}>
                <caption style={{ captionSide: "top", textAlign: "left", padding: "18px 22px 0", fontSize: "14px", color: "#4A5A66" }}>
                  {"Consent orders and a financial agreement after separation, side by side"}
                </caption>
                <thead>
                  <tr>
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }} />
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }}>
                      {"Consent orders"}
                    </th>
                    <th scope="col" style={{ textAlign: "left", padding: "16px 22px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", color: "#3A6D8C", borderBottom: "1px solid #E8E4DC" }}>
                      {"Financial agreement after separation"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"What it is"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Orders made by the court, based on your agreement"}
                    </td>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"A private contract under the Family Law Act"}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Independent check of fairness"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Yes, by a registrar"}
                    </td>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"No. Each person must have independent legal advice instead"}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Who sees it"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"The court and the parties. Not published"}
                    </td>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Only the parties and their lawyers"}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"When it takes effect"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"When the court makes the orders"}
                    </td>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"When the last person signs, if the requirements are met"}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"How it can be undone"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"Only on limited grounds, such as fraud, duress or a miscarriage of justice"}
                    </td>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", borderBottom: "1px solid #E8E4DC", verticalAlign: "top" }}>
                      {"On grounds set out in the Act, including fraud, non-disclosure and some technical defects"}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" style={{ textAlign: "left", padding: "15px 22px", fontWeight: "600", color: "#1A2E40", verticalAlign: "top" }}>
                      {"Often suits"}
                    </th>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", verticalAlign: "top" }}>
                      {"Most separating couples who have agreed"}
                    </td>
                    <td style={{ padding: "15px 22px", color: "#2C3E50", verticalAlign: "top" }}>
                      {"Couples who want privacy, or terms orders cannot easily cover"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"For most Melbourne couples, consent orders give certainty with an independent check built in. A financial agreement can suit some situations well, but it leaves less room for error. We explain both and help you choose; the decision is always yours."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"If you are thinking about an agreement before or during a relationship rather than after it ends, our page on "}
              <a href={url("melbournePrenups")} style={{ fontWeight: "600" }}>
                {"prenups and binding financial agreements in Melbourne"}
              </a>
              {" covers that."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Informal agreements are not binding. Consent orders are your agreement made into court orders without a hearing; a financial agreement is a private contract with strict rules. Both are final once properly done."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: the section numbers (90C, 90D, 90UD); the registrar's role; \"not published\" for consent orders; when each takes effect; the setting-aside grounds in summary (section 79A and section 90K, and their de facto equivalents); and whether consent orders must be filed within the time limits. SEO · #consent-vs-bfa kept to match the Sydney page (a possible /consent-orders/ target, Q-3). The table scrolls inside its own container on phones."}</ReviewNote>
          </section>

          {/* ── Superannuation ── */}
          <section id="super" data-screen-label="Superannuation" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What happens to superannuation?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Super is property for these purposes, even though it is held in trust and usually cannot be touched until retirement. It can be divided in three main ways: by a splitting order or a splitting term in a financial agreement, which moves part of one person's balance into an account for the other; by leaving super where it is and adjusting the other assets instead; or, less often, by flagging it so the fund cannot pay it out until the split is settled."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"There is no automatic discount for super because it is not available today. Whether a dollar in super is treated differently from a dollar in the bank depends on the circumstances, including your ages and when each of you can access it."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Defined benefit schemes, common among Victorian public servants, police, teachers and some health workers, are valued differently from ordinary accounts, and an actuary's valuation is often needed. The fund must be notified before a splitting order is made, so this step takes planning."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Super can be split, left in place with other assets adjusted, or flagged. There is no automatic discount, and defined benefit schemes need special valuation."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: Part VIIIB in summary, the three approaches, the \"no automatic discount\" statement, the procedural fairness notice to the trustee, and the list of occupations for defined benefit schemes."}</ReviewNote>
          </section>

          {/* ── The home and Victorian land ── */}
          <section id="home" data-screen-label="The home and Victorian land" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Can I keep the family home, and what happens to the title?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"There is no rule that the home must be sold. Common outcomes are that one person buys out the other's share, the home is sold and the proceeds divided, or one person keeps it as part of a wider division. Which is possible usually turns on whether the person keeping it can refinance the mortgage in their own name."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Once the division is final, a Victorian title is changed by registering a transfer with "}
              <span style={{ fontWeight: "600", color: "#1A2E40" }}>
                {"Land Use Victoria"}
              </span>
              {". Where the transfer happens because of family law orders, the transfer usually refers to the order. Where there is a financial agreement, it is the supporting document instead."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Land transfer duty, often called stamp duty, may not be payable. The "}
              <span style={{ fontWeight: "600", color: "#1A2E40" }}>
                {"State Revenue Office"}
              </span>
              {" has an exemption for transfers made solely because a marriage or domestic relationship has broken down, where the property passes from one or both of you to one or both of you, a dependent child, or a trustee for them, and nobody else gains an interest. It can cover an investment property or vacant land as well as the home. The State Revenue Office decides each case on the evidence, so the transfer and the supporting documents need to be prepared with that in mind."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Before final orders, who lives in the home is usually worked out by agreement. Where there has been violence, a family violence intervention order can include a condition excluding one person from the home for a time, which is covered in the next part of this guide."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"The home can be kept, sold or transferred. A Victorian title changes through Land Use Victoria, and the State Revenue Office exempts transfers made solely because of a relationship breakdown, if its conditions are met."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: Duties Act 2000 (Vic) section 44 and its conditions as summarised; whether the exemption needs an order or financial agreement or can apply without one; the Land Use Victoria transfer wording; and \"who lives in the home before final orders\". No duty figure is given, deliberately (D-02)."}</ReviewNote>
          </section>

          {/* ── Mid-page prompt ── (shared with the hubs, D-31) */}
          <MidPrompt office="melbourne" img={images.anastasia} objectPosition="50% 12%" heading="Not sure where your situation fits?" text="A first conversation with our Melbourne team is confidential, and you do not need your figures in order before you call." cta="Talk to us" topic="property" />

          {/* ── Family violence ── */}
          <section id="safety" data-screen-label="Family violence" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What if there has been family violence?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If you are in danger now, call 000."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Family violence includes far more than physical harm. Under Victorian law and the Family Law Act it covers threats, coercion and control, and economic abuse: controlling the money, stopping someone from working, or putting debts in their name without real consent. Many people only recognise it for what it was some time after leaving."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"It matters to a property settlement. Since June 2025 the Act expressly allows the court to consider the economic effect of family violence, both on what a person was able to contribute and on their circumstances now. Records can help later, such as messages, bank statements and anything showing how money was controlled, but your safety comes before any of it."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Separately, a "}
              <span style={{ fontWeight: "600", color: "#1A2E40" }}>
                {"family violence intervention order"}
              </span>
              {" made by the Magistrates' Court of Victoria can protect you while the family law side is worked out. Police can apply for one, or you can apply yourself. An order can include a condition that excludes the other person from the home, which may decide who stays there in the short term. An intervention order does not divide property, and it sits alongside any family law case rather than replacing it."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The court's usual requirement to try to resolve a financial dispute before filing does not apply where there is family violence or a risk of it, and nobody should feel pressed into a meeting or a mediation that does not feel safe."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 28px", textWrap: "pretty" }}>
              <span style={{ fontWeight: "600", color: "#1A2E40" }}>
                {"The Orange Door"}
              </span>
              {" is a free Victorian service for people experiencing family violence, and you can contact it directly without a referral. If you want to talk to us, we will go at your pace and arrange contact in whatever way feels safe for you."}
            </p>
            {isLive("articleFamilyViolencePropertyVictoria") && (
            <p data-reveal="true" data-live-only="articleFamilyViolencePropertyVictoria" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Our guide to "}
              <LiveLink to="articleFamilyViolencePropertyVictoria" style={{ fontWeight: "600" }}>
                {"family violence and property settlements in Victoria"}
              </LiveLink>
              {" goes into more detail."}
            </p>)}
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Family violence, including economic abuse, is now an express consideration in dividing property. An intervention order from the Magistrates' Court can protect you, and can affect who stays in the home for now. The Orange Door offers free support."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: the Victorian and federal definitions in summary; the economic-effect consideration; the exclusion condition; the pre-action exemption for family violence (Family Law Rules 2021, rule 4.01 and Schedule 1); and whether to also name Safe Steps and 1800RESPECT. CHECK · Ben: \"we will go at your pace and arrange contact in whatever way feels safe\" is a service promise. Confirm with Anastasia. BEN · The article sentence is hidden until the D-28 article is live (LiveLink). Its URL is the proposal in REDIRECT-MAP.csv."}</ReviewNote>
          </section>

          {/* ── De facto couples ── */}
          <section id="defacto" data-screen-label="De facto couples" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Do de facto couples in Victoria have the same rights?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Largely, yes. Victoria referred its powers over de facto financial matters to the Commonwealth, so where a de facto relationship ended on or after 1 March 2009, property and maintenance claims go to the same federal court, under the same principles, as for married couples. Same sex couples are included."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"There are extra hurdles. Before the court can make orders, it must be satisfied of at least one of these: the relationship lasted at least two years in total; there is a child of the relationship; one of you made substantial contributions and it would be seriously unjust not to make orders; or the relationship was registered. There is also a link to a participating state or territory, which Victoria and New South Wales both are, through where you lived during the relationship or when it ended."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Registering a relationship on the "}
              <span style={{ fontWeight: "600", color: "#1A2E40" }}>
                {"Victorian Relationships Register"}
              </span>
              {", kept by Births, Deaths and Marriages Victoria, meets the registration requirement and is strong evidence that the relationship existed. Registration is not required for a claim, and most de facto couples are never registered."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 28px", textWrap: "pretty" }}>
              {"If the relationship ended before 1 March 2009, or does not meet the federal tests, Victorian law may apply instead, and advice is worth getting early."}
            </p>
            {isLive("articleDeFactoVictoria") && (
            <p data-reveal="true" data-live-only="articleDeFactoVictoria" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Our guide to "}
              <LiveLink to="articleDeFactoVictoria" style={{ fontWeight: "600" }}>
                {"de facto property rights in Victoria"}
              </LiveLink>
              {" covers the detail."}
            </p>)}
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"De facto couples who separated after 1 March 2009 are covered by the Family Law Act. One of four gateways must be met, a registered relationship being one, and the two year time limit applies."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: the 1 March 2009 commencement, section 90SB gateways, section 90SK geographic requirement as summarised, the Relationships Act 2008 (Vic) and registration as meeting section 90SB(d), and the sentence on Victorian law for relationships outside the Act. The article sentence is hidden until imported (D-28)."}</ReviewNote>
          </section>

          {/* ── Wills and nominations ── */}
          <section id="wills" data-screen-label="Wills and nominations" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Does separating change my will?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Not by itself. Under the Wills Act 1997 (Vic), separation has no automatic effect on a will, so a will leaving everything to your former partner still does exactly that until you change it. A divorce order generally revokes gifts to a former spouse and their appointment as executor, but the rest of the will stands, and a divorce can be a year or more away."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Superannuation is outside your will. Most funds pay a death benefit according to a nomination you have made, or at the trustee's discretion, and a separation does not change a binding nomination. That is why most people review their will, their super nominations and any powers of attorney soon after separating, rather than waiting for the settlement to finish."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"If you are planning a new relationship, our page on "}
              <a href={url("melbournePrenups")} style={{ fontWeight: "600" }}>
                {"prenups and binding financial agreements in Melbourne"}
              </a>
              {" explains how an agreement and a will can work together."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Separation does not change a Victorian will, and divorce changes only part of it. Super death benefits follow your nomination, so review both soon after separating."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: Wills Act 1997 (Vic) sections 13 and 14 as summarised; whether the end of a domestic partnership has any statutory effect in Victoria; the superannuation nomination statement; and powers of attorney. CHECK · Ben: Anastasia happy for the page to mention wills (as on the prenup page)."}</ReviewNote>
          </section>

          {/* ── Before court ── */}
          <section id="before-court" data-screen-label="Before court" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What do we need to try before going to court?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The court expects separating couples to make a genuine attempt to settle before filing. For property, that means following the pre-action procedures in the court's rules: inviting the other person to resolve things, exchanging financial information, and trying a form of dispute resolution such as mediation, unless an exemption applies. Each of you then files a certificate saying what you did."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Exemptions include family violence or a risk of it, urgency, such as where property is about to be sold or hidden, and cases where waiting would cause real unfairness. Unlike parenting cases, property cases do not need a section 60I certificate."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Disclosure runs through all of it. You each have a duty to give full and frank disclosure of your finances, from tax returns and bank statements to super and business records, and it continues until the matter is finished. Orders made on an incomplete picture can be set aside later."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Our Melbourne office offers "}
              <a href={url("melbourneMediation")} style={{ fontWeight: "600" }}>
                {"family law mediation in Melbourne"}
              </a>
              {" for property matters, in person at Bourke Street or by video."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Before filing, you are expected to try to settle, exchange documents and usually mediate, unless there is family violence or urgency. Full disclosure is required throughout."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: Family Law Rules 2021, rule 4.01 and Schedule 1 as summarised, the Genuine Steps Certificate, the exemptions, and \"property cases do not need a section 60I certificate\". No Melbourne mediator is named (Q-11), and no section 60I claim is made (D-13)."}</ReviewNote>
          </section>

          {/* ── Court in Melbourne ── */}
          <section id="court" data-screen-label="Court in Melbourne" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What happens if we need the court in Melbourne?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 28px", textWrap: "pretty" }}>
              {"Most property matters settle, many after proceedings have started. Where one does not, Victorian cases are heard by the Federal Circuit and Family Court of Australia, whose Melbourne registry is in the Owen Dixon Commonwealth Law Courts Building at 305 William Street. There is also a registry in Dandenong."}
            </p>
            <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", margin: "0 0 16px" }}>
              {"What happens first"}
            </div>
            <ol data-reveal="true" style={{ listStyle: "none", margin: "0 0 28px", padding: "0", display: "flex", flexDirection: "column", gap: "1px", background: "#E8E4DC", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden" }}>
              <li style={{ background: "#FEFDFB", padding: "24px 28px" }}>
                <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "8px" }}>
                  {"One"}
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 8px" }}>
                  {"Filing"}
                </h3>
                <p style={{ fontSize: "16.5px", lineHeight: "1.7", color: "#2C3E50", margin: "0", maxWidth: "60ch" }}>
                  {"An application is filed with financial statements, the genuine steps certificate and an undertaking about disclosure."}
                </p>
              </li>
              <li style={{ background: "#FEFDFB", padding: "24px 28px" }}>
                <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "8px" }}>
                  {"Two"}
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 8px" }}>
                  {"Early events"}
                </h3>
                <p style={{ fontSize: "16.5px", lineHeight: "1.7", color: "#2C3E50", margin: "0", maxWidth: "60ch" }}>
                  {"A registrar or judge sets a timetable, and the court looks at whether the matter can settle."}
                </p>
              </li>
              <li style={{ background: "#FEFDFB", padding: "24px 28px" }}>
                <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "8px" }}>
                  {"Three"}
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 8px" }}>
                  {"Dispute resolution"}
                </h3>
                <p style={{ fontSize: "16.5px", lineHeight: "1.7", color: "#2C3E50", margin: "0", maxWidth: "60ch" }}>
                  {"Most cases go to a conference or mediation run by or through the court."}
                </p>
              </li>
              <li style={{ background: "#FEFDFB", padding: "24px 28px" }}>
                <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "8px" }}>
                  {"Four"}
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 8px" }}>
                  {"Evidence and hearing"}
                </h3>
                <p style={{ fontSize: "16.5px", lineHeight: "1.7", color: "#2C3E50", margin: "0", maxWidth: "60ch" }}>
                  {"Only if it still does not settle do the parties file evidence for a final hearing, where a judge decides."}
                </p>
              </li>
            </ol>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Urgent applications can be heard quickly, for example to stop an asset being sold. Our hub's section on "}
              <a href={url("melbourneHub", "court")} style={{ fontWeight: "600" }}>
                {"going to court in Melbourne"}
              </a>
              {" covers the court in more general terms."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Victorian cases go to the Federal Circuit and Family Court in William Street or Dandenong. Most settle along the way, and urgent orders are possible."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: the four steps in summary (Central Practice Direction and the financial proceedings practice direction), the documents filed, and the Dandenong registry."}</ReviewNote>
          </section>

          {/* ── Property in two states ── */}
          <section id="two-states" data-screen-label="Property in two states" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What if we own property in both Victoria and New South Wales?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"It is more common than people expect: a home in Melbourne and an investment unit in Sydney, or a family farm across the border. The good news is that the Family Law Act covers both states, so one settlement or one set of orders can deal with everything, wherever it is."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The practical work is where the states differ. Each title is transferred through its own state's land registry, and duty is assessed by each state's revenue office under its own rules, so a transfer that is exempt in Victoria needs separate attention in New South Wales. Valuations should be done by valuers who know each market."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"Nolan has offices in both cities, so our Melbourne and Sydney lawyers can work on the same matter."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"One family law settlement can cover property in both states. Transfers and duty are handled separately in each."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: \"one set of orders can deal with everything\"; separate duty regimes in each state. CHECK · Ben: the last sentence. The Sydney page is reached only through the header city switch (D-49), so there is no link here."}</ReviewNote>
          </section>

          {/* ── How we help ── */}
          <section id="how" data-screen-label="How we help" data-toc-section="true" style={{ padding: "72px 0", borderTop: "1px solid #E8E4DC" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How do we help Melbourne clients with property?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 28px", textWrap: "pretty" }}>
              {"We start with where you stand: what is in the pool, what the law is likely to make of your situation, and what each route would involve. From there we gather and check disclosure, arrange valuations where they are needed, and negotiate directly or through mediation. When you reach agreement we draft the consent orders or financial agreement, and we see the settlement through, including transfers, refinancing and super splits."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 0px", textWrap: "pretty" }}>
              {"We aim for agreement first, because it is usually quicker, cheaper and less painful for everyone, and we go to court when that is what it takes. Costs depend on how complex your matter is and how it unfolds, and we explain them clearly at the start. "}
              <a href="#book" data-pick-topic="fees" style={{ fontWeight: "600" }}>
                {"Talk to us about costs"}
              </a>
              {"."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Advice on where you stand, disclosure and valuations, negotiation or mediation, then a binding agreement and help putting it into effect. Costs are discussed openly from the first conversation."}
              </p>
            </div>
            <ReviewNote>{"CHECK · Ben and Chad: the costs sentence (D-02, no figures)."}</ReviewNote>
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
        <div data-reveal="true" style={{ display: "grid", gridTemplateColumns: "72px minmax(0,1fr)", gap: "22px", alignItems: "center", maxWidth: "860px", marginTop: "20px", padding: "24px 34px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
          <img src={images.tashSmall.src} width={images.tashSmall.width} height={images.tashSmall.height} alt="Tash Nolan, Principal" loading="lazy" style={{ display: "block", width: "72px", height: "72px", borderRadius: "3px", objectFit: "cover", objectPosition: "50% 15%", background: "#DCE9F0" }} decoding="async" />
          <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0" }}>
            <a href={url("profile:tash-nolan")} style={{ fontWeight: "600" }}>
              {"Tash Nolan"}
            </a>
            {", Principal, who reviewed this page. Tash is recognised by Doyle's Guide in Sydney, including for high net-worth and complex financial matters, and Doyle's has recognised the firm every year since 2023."}
          </p>
        </div>
        <ReviewNote>{"CHECK · Ben: Anastasia's property description and \"Clients value...\". Her live profile says 11 years; the page keeps \"more than a decade\" (Ben, 3 Dec). Tash's Doyle's listing is worded as Sydney so the page does not imply Melbourne carries it."}</ReviewNote>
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
        <ReviewNote>{"CHECK · Ben: where this photograph came from and whether its licence covers this page (D-68). It shows identifiable passers-by. If the licence is unclear, remove this section, as on the prenup page."}</ReviewNote>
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
          <a href={url("melbourneMediation")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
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
              {"Will I pay stamp duty if the house is transferred to me after separating?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p data-faq-answer="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Often not. The State Revenue Office exempts transfers made solely because a marriage or domestic relationship has broken down, if its conditions are met. It assesses each transfer on the documents lodged, so it is worth preparing them with the exemption in mind."}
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
              {"It does not divide property, but it can affect who lives in the home in the short term and how the case is run. Separately, the court can now consider the economic effect of family violence when dividing property."}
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
