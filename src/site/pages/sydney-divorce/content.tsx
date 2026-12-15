/**
 * Page sections for "sydney-divorce", converted from export/sydney-divorce-lawyer.html
 * by tools/convert-prototype.mjs --notes and then maintained by hand: the shared MidPrompt and
 * CtaBand, the shared photo files (the homepage's lobby photo, Tash's and Jessica's portraits),
 * Jessica's card as the Sydney hub's second card, and the trust ribbon left to the footer.
 * Copy is export/sydney-divorce-draft-v1.md word for word; it is the approved copy:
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
import { AllGuidesLink } from '@/components/RelatedGuides';

export function Content() {
  return (
    <>

    {/* ── Hero ── */}
    <section data-screen-label="Hero" style={{ background: "#F8F6F2" }}>
      <div data-hero-grid="true" style={{ maxWidth: "1240px", margin: "0 auto", padding: "88px 24px 72px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "64px", alignItems: "start" }}>
        <div style={{ minWidth: "0" }}>
          <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "26px" }}>
            {"Sydney · Divorce"}
          </div>
          <h1 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(40px, 5.4vw, 72px)", lineHeight: "1.06", letterSpacing: "-0.015em", color: "#1A2E40", margin: "0 0 26px", maxWidth: "17ch", textWrap: "pretty" }}>
            {"Divorce lawyers in Sydney"}
          </h1>
          <p data-reveal="true" style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", maxWidth: "52ch", margin: "0 0 20px", textWrap: "pretty" }}>
            {"Divorce is a significant step in moving forward following separation. Whether you are ready to formally end your marriage, considering remarriage or seeking clarity about the legal process, our experienced Sydney family lawyers can guide you through each stage."}
          </p>
          <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "14px", margin: "0 0 38px", maxWidth: "56ch" }}>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"In Australia, a divorce legally ends a marriage but does not resolve property settlements, spousal maintenance or parenting arrangements. These matters are dealt with separately, and it is important to understand your rights, obligations and the relevant statutory time limits."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Once a divorce order takes effect, a 12-month time limit generally applies to commencing proceedings for property settlement or spousal maintenance. Obtaining legal advice before finalising your divorce can help protect your financial interests and ensure you are well informed about the steps ahead."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we provide clear, practical and personalised advice on all aspects of separation and divorce. Whether you are making a sole or joint divorce application, we can assist you in navigating the process with confidence."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"Based in Bligh Street in the Sydney CBD, our team is led by Principal Tash Nolan, who is recognised in Doyle's Guide among Sydney's Leading Family & Divorce Lawyers."}
            </p>
          </div>
          <div data-reveal="true" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a href="#book" data-pick-topic="divorce" data-press="true" data-cta-position="hero" style={{ background: "#B4552F", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", textDecoration: "none" }}>
              {"Talk to us"}
            </a>
            {" "}
            <PhoneLink office="sydney" location="body" position="hero" data-press="true" style={{ border: "1px solid #BFC8D2", color: "#1A2E40", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", background: "rgba(248,246,242,0.6)", textDecoration: "none" }}>
              {"Call "}
              {offices.sydney.phoneDisplay}
            </PhoneLink>
          </div>
          <ReviewNote>{"SEO · Title tag is 52 characters (Ben, 27 Nov): \"divorce lawyers sydney\" (21,761 impressions, homepage position 2.4) leads the singular. H1 as approved in the draft. Baseline: D-58 and sydney-divorce-gsc-baseline.csv. CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback: Divorce page\"), applied 13 Dec. Hero copy is Tash's intro."}</ReviewNote>
        </div>
        <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div data-clip="true" style={{ overflow: "hidden", borderRadius: "3px", aspectRatio: "4 / 3.6", maxHeight: "560px", background: "#E8E4DC" }}>
            <img data-hero-img="true" src="/images/lobby-of-25-bligh-street-sydney-b488661d.webp" width={1436} height={1337} alt={`The lobby of ${offices.sydney.streetShort}, Sydney, where our Sydney office is`} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%" }} fetchPriority="high" decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 100px), 1fr))", gap: "1px", background: "#E8E4DC", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden" }}>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Sole or joint applications"}
              </div>
              <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#4A5A66" }}>
                {"Whichever suits your situation"}
              </div>
            </div>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Property and parenting alongside"}
              </div>
              <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#4A5A66" }}>
                {"Nothing left unfinished"}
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
          <ReviewNote>{"IMAGE · The 25 Bligh Street lobby (public/images/lobby-of-25-bligh-street-sydney-b488661d.webp, as on the homepage), not a portrait: Tash's photo is 360px, too small for the hero. CHECK · Ben: the three fact-strip sub-lines are new copy; the draft gave the headings only."}</ReviewNote>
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
            {"Divorce"}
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
          {"Ending the marriage properly, with your property, your children and your deadlines looked after alongside it."}
        </h2>

        {/* ── Quick answer ── */}
        <aside aria-labelledby="quick-answer" data-screen-label="Quick answer" data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px 56px", padding: "40px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
          <div>
            <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "14px" }}>
              {"Quick answer"}
            </div>
            <h3 id="quick-answer" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "0", textWrap: "pretty" }}>
              {"How does divorce work in NSW?"}
            </h3>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "62ch" }}>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"Divorce in NSW is governed by the Family Law Act 1975 (Cth), with applications determined by the Federal Circuit and Family Court of Australia."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"Australia has a no-fault divorce system, meaning the Court does not consider who was responsible for the breakdown of the marriage. To obtain a divorce, you must demonstrate that your marriage has broken down irretrievably, that you have been separated for at least 12 months and that there is no reasonable likelihood of reconciliation."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"You may apply for a divorce individually or jointly with your spouse. At least one party must also satisfy the Australian citizenship, domicile or residency requirements."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"A divorce order formally ends your marriage but does not resolve property settlement, superannuation division, spousal maintenance or parenting arrangements. These matters are dealt with separately."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"A divorce order generally becomes final one month and one day after it is made. From that date, a 12-month time limit generally applies to commencing proceedings for property settlement or spousal maintenance."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
              {"Our experienced Sydney family lawyers, based at "}
              {offices.sydney.streetShort}
              {", can guide you through the divorce process and advise you on the broader legal and financial implications of ending your marriage."}
            </p>
          </div>
        </aside>
        <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback: Divorce page\"), applied 13 Dec. The Bligh Street address comes from the office config."}</ReviewNote>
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
            {"Choose whichever sounds most like you. Each one takes you to the part of this page that matters most right now."}
          </p>
        </div>
        <div data-route-cards="6" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "24px" }}>
          <a href="#eligible" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"I'm ready to apply"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"What you need before you file."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#oneroof" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"We still live under the same roof"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"The extra evidence the court asks for."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#children" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"We have children under 18"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"What the court checks, and what it doesn't decide."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#apply" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"My spouse has applied and I've been served"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"What you need to do, and when."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#clock" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"Our divorce is already final"}
            </span>
            {" "}
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"The deadline you may not know about."}
            </span>
            {" "}
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href="#book" data-pick-topic="divorce" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"I'd rather talk it through"}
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
            <a href="#what" data-toc-link="what" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"What a divorce does"}
            </a>
            {" "}
            <a href="#eligible" data-toc-link="eligible" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Who can apply"}
            </a>
            {" "}
            <a href="#oneroof" data-toc-link="oneroof" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Under one roof"}
            </a>
            {" "}
            <a href="#short" data-toc-link="short" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Married under two years"}
            </a>
            {" "}
            <a href="#apply" data-toc-link="apply" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Applying together or alone"}
            </a>
            {" "}
            <a href="#children" data-toc-link="children" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Children"}
            </a>
            {" "}
            <a href="#hearing" data-toc-link="hearing" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Court and the final order"}
            </a>
            {" "}
            <a href="#clock" data-toc-link="clock" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Time limits after divorce"}
            </a>
            {" "}
            <a href="#lawyer" data-toc-link="lawyer" style={{ padding: "7px 0 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Do I need a lawyer?"}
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
                {"What a divorce does"}
              </a>
              {" "}
              <a href="#eligible" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Who can apply"}
              </a>
              {" "}
              <a href="#oneroof" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Under one roof"}
              </a>
              {" "}
              <a href="#short" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Married under two years"}
              </a>
              {" "}
              <a href="#apply" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Applying together or alone"}
              </a>
              {" "}
              <a href="#children" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Children"}
              </a>
              {" "}
              <a href="#hearing" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Court and the final order"}
              </a>
              {" "}
              <a href="#clock" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Time limits after divorce"}
              </a>
              {" "}
              <a href="#lawyer" style={{ padding: "9px 0", fontSize: "15px", color: "#4A5A66", borderTop: "1px solid #E8E4DC" }}>
                {"Do I need a lawyer?"}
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

          {/* ── What a divorce does ── */}
          <section id="what" data-screen-label="What a divorce does" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What does a divorce actually do?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The most common misunderstanding we hear at Bligh Street is that a divorce is where everything gets sorted out. In law it is the opposite. A divorce order does one thing: it formally ends a marriage, so that each of you is free to marry again. It says nothing about who keeps the home, how superannuation is split, whether anyone pays maintenance, or where the children live."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Those questions are dealt with through separate processes under the same Act. Property and spousal maintenance are settled by agreement and made binding with consent orders or a financial agreement, or decided by the court. Parenting arrangements are agreed in a parenting plan or consent orders, or decided by the court. None of this has to wait for a divorce. Many people settle their property and parenting arrangements in the year before they are even eligible to apply, and that is often the calmer order in which to do things."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The reverse is also true. Being divorced does not mean your financial ties are cut. Until property is formally settled, either of you can still bring a claim within the time allowed, and assets acquired after separation can still be part of the picture."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If you were never married, there is nothing to divorce. De facto couples deal with property and children under the same Act, with a different time limit: see "}
              <a href={url("sydneyDeFacto")} style={{ fontWeight: "600" }}>
                {"de facto relationships in Sydney"}
              </a>
              {"."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"A divorce ends the marriage and nothing else. Property, maintenance and parenting are separate, and you can settle them before or after the divorce."}
              </p>
            </div>
            <ReviewNote>{"LEGAL REVIEW · Tash: \"assets acquired after separation can still be part of the picture\" (the post-separation property point under section 79 as amended); whether to mention binding child support agreements here or leave them out."}</ReviewNote>
          </section>

          {/* ── Who can apply ── */}
          <section id="eligible" data-screen-label="Who can apply" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Who can apply for a divorce in Australia?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Australia has a no-fault divorce system. The only ground for divorce is that the marriage has broken down irretrievably. The Court does not consider who was responsible for the breakdown of the marriage."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Separation requirements"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"To apply for a divorce, you must have been separated for at least 12 months and one day, with no reasonable likelihood of reconciliation."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Separation does not require any formal documentation or mutual agreement. It can occur when one party decides to end the marital relationship and communicates that decision to the other, either through words or conduct. It is also possible to be separated while continuing to live under the same roof."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If you attempt to reconcile and resume your marital relationship on one occasion for a period of less than three months, the periods of separation before and after the reconciliation may be combined. However, the period of resumed cohabitation cannot be included in the required 12-month separation period."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Australian citizenship and residency requirements"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At the time of filing your divorce application, either you or your spouse must:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"Be an Australian citizen by birth, descent or grant of citizenship;"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Regard Australia as your home and intend to live in Australia indefinitely; or"}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Have ordinarily resided in Australia for the 12 months immediately preceding the application."}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"You do not need to have been married in Australia to obtain an Australian divorce. Provided your marriage is legally recognised in Australia and the relevant jurisdictional requirements are satisfied, you may apply for a divorce even if you were married overseas or are currently living outside Australia."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If your marriage certificate is in a language other than English, you will generally need to provide an English translation and supporting affidavit from the translator."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Applying for a divorce in NSW"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Divorce is governed by federal legislation, meaning the same eligibility requirements apply throughout Australia. Divorce applications in NSW are generally filed electronically through the Commonwealth Courts Portal."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Our experienced Sydney family lawyers can advise you on your eligibility, assist with preparing your application and guide you through any complexities arising from your individual circumstances."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"You can apply for a divorce in Australia once you have been separated for at least 12 months and one day, there is no reasonable likelihood of reconciliation, and either you or your spouse meets the Australian citizenship, domicile or residency requirements. Australia has a no-fault divorce system, meaning the reasons for the breakdown of your marriage are not relevant to your divorce application."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback: Divorce page\"), applied 13 Dec."}</ReviewNote>
          </section>

          {/* ── Under one roof ── */}
          <section id="oneroof" data-screen-label="Under one roof" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Can we apply for a divorce if we are separated but still living together?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Yes. Australian family law recognises that couples may separate while continuing to live in the same home. This is known as separation under one roof and may occur for financial reasons, parenting considerations or other practical circumstances."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If you have lived under the same roof for any part of the required 12-month separation period, additional evidence is required to demonstrate that your marital relationship has ended."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"This evidence is provided by way of an affidavit and may address matters such as:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"Changes to sleeping arrangements."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Changes to your financial arrangements."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Changes to household responsibilities and domestic arrangements."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"A reduction in shared social activities."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Whether family, friends or relevant government agencies have been informed of your separation."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"The reasons you have continued living in the same home following separation."}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"For a joint divorce application, each party should provide an affidavit addressing the circumstances of the separation. For a sole application, an affidavit from an independent person who has knowledge of your circumstances should also be provided where possible."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Our experienced family lawyers can assist you in preparing your divorce application and supporting affidavits, ensuring that the circumstances of your separation are clearly explained to the Court."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"You can apply for a divorce even if you have continued living together following separation. Additional affidavit evidence is required to demonstrate that your marital relationship has ended and establish the period of separation."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback: Divorce page\"), applied 13 Dec."}</ReviewNote>
          </section>

          {/* ── Married under two years ── */}
          <section id="short" data-screen-label="Married under two years" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Can I apply for a divorce if I have been married for less than two years?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Yes. Changes to the Family Law Act 1975, which came into effect on 10 June 2025, removed the requirement for couples married for less than two years to attend counselling before applying for a divorce or obtain the Court's permission to proceed without counselling."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The same divorce eligibility requirements now apply regardless of the length of your marriage. You must have been separated for at least 12 months and one day, with no reasonable likelihood of reconciliation, and satisfy the relevant Australian citizenship, domicile or residency requirements."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Our family lawyers can advise you on your eligibility and assist you in preparing your divorce application, regardless of the length of your marriage."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Since 10 June 2025 there is no counselling certificate for marriages under two years. The usual requirements still apply."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback: Divorce page\"), applied 13 Dec. Tash gave no \"In short\" here; the existing one is kept."}</ReviewNote>
          </section>

          {/* ── Applying together or alone ── */}
          <section id="apply" data-screen-label="Applying together or alone" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Should we apply for a divorce together, or can I apply on my own?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"You can apply for a divorce either individually or jointly with your spouse. The appropriate approach will depend on your circumstances and your ability to cooperate with one another."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Joint divorce application"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"A joint application is made by both parties and is generally a more straightforward option where you agree to proceed with a divorce and are able to cooperate in preparing the application. As both parties are applicants, there is no requirement to formally serve the divorce documents."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"Sole divorce application"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"You do not need your spouse's consent to apply for a divorce. If you make a sole application, you must arrange for the divorce documents to be formally served on your spouse at least 28 days before the hearing if they are in Australia, or at least 42 days before the hearing if they are overseas."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If your spouse cannot be located or is avoiding service, an application can be made to the Court seeking permission to serve the documents by an alternative method or, in appropriate circumstances, dispense with the requirement for service."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Whether you make a sole or joint application, the relevant documentation must be properly completed and executed, and a Court filing fee is payable. A reduced filing fee may be available in certain circumstances."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"What if I have been served with a divorce application?"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If your spouse has applied for a divorce, you are not required to consent to the application for the divorce to proceed. If you disagree with information contained in the application or wish to oppose the divorce, you may file a Response to Divorce."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"There are limited grounds upon which a divorce application can be opposed, including where the required separation period has not been satisfied or the Court does not have jurisdiction."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Disagreements concerning property settlement, spousal maintenance or parenting arrangements do not, in themselves, prevent a divorce from being granted. These matters are dealt with separately."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Our experienced family lawyers can advise you on the most appropriate approach, prepare your divorce application, assist with service requirements and guide you through any complexities that may arise."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"You can apply for a divorce individually or jointly with your spouse. A joint application does not require formal service. For a sole application, your spouse must generally be served at least 28 days before the hearing if they are in Australia, or 42 days if they are overseas."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback: Divorce page\"), applied 13 Dec."}</ReviewNote>
          </section>

          {/* ── Mid-page prompt ── */}
          <MidPrompt office="sydney" img={images.tashSmall} objectPosition="50% 12%" eyebrow="Every situation is different" text="A first conversation can show you what to do first, and in what order." cta="Talk to us" phonePrefix="or call " topic="divorce" />
          <ReviewNote>{"TEMPLATE · Mid-page prompt (D-31), as on the prenup page. One per page, after the application section. Links carry data-cta-position=\"mid\" and set the form topic to Divorce."}</ReviewNote>

          {/* ── Children ── */}
          <section id="children" data-screen-label="Children" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What does the court need to know about our children?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If there are children of the marriage under the age of 18, the Court must generally be satisfied that proper arrangements have been made for their care, welfare and development before granting a divorce."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Your divorce application will require information about the arrangements for your children, including:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"Their living and care arrangements."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"The time they spend with each parent."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Their education and health."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Arrangements for their financial support."}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"The definition of a child of the marriage extends beyond children born during the marriage and may include adopted children, stepchildren and other children who were treated as members of the family."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"When determining a divorce application, the Court is not making parenting orders or resolving parenting disputes. Rather, it is considering whether proper arrangements have been made for the children."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"You do not need to have formal parenting orders or a parenting plan in place before applying for a divorce. If you and your former partner have not reached agreement about parenting arrangements, this does not necessarily prevent your divorce from being granted."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Our experienced family lawyers can assist you with both your divorce application and the separate process of negotiating and formalising parenting arrangements that are in your children's best interests."}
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
                {"For children under 18, the court checks that proper arrangements are in place. It does not make parenting orders as part of a divorce."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback: Divorce page\"), applied 13 Dec. Tash gave no \"In short\" here; the existing one is kept."}</ReviewNote>
          </section>

          {/* ── The hearing and the order ── */}
          <section id="hearing" data-screen-label="The hearing and the order" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Do I have to attend Court, and when will my divorce become final?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"In most circumstances, you will not need to attend a divorce hearing. Divorce applications are generally determined by a Judicial Registrar of the Federal Circuit and Family Court of Australia, with hearings ordinarily conducted electronically."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Attendance may be required in certain circumstances, including where your divorce application is opposed, there are difficulties serving your spouse, or the Court requires further information."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Since 10 June 2025, a sole applicant is no longer required to attend a divorce hearing solely because there are children of the marriage under the age of 18."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If you have been separated under one roof or there are other complexities associated with your application, we can advise you on whether attendance is appropriate."}
            </p>
            <h3 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "36px 0 16px", textWrap: "pretty" }}>
              {"When does a divorce become final?"}
            </h3>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Once the Court grants your divorce, the divorce order generally takes effect one month and one day later, unless the Court determines otherwise. Your final divorce order can then be accessed electronically through the Commonwealth Courts Portal."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"You cannot legally remarry until your divorce order has taken effect."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"It is also important to remember that the 12-month limitation period for commencing property settlement or spousal maintenance proceedings generally begins on the date your divorce becomes final."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Our experienced family lawyers can guide you through the application and hearing process, advise you on any attendance requirements and assist you in understanding the broader legal implications of your divorce."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Most divorces are granted without anyone attending. The order takes effect one month and one day after it is made."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback: Divorce page\"), applied 13 Dec. Tash gave no \"In short\" here; the existing one is kept."}</ReviewNote>
          </section>

          {/* ── The deadline that follows ── */}
          <section id="clock" data-screen-label="The deadline that follows" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"What time limits apply once my divorce is final?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Once your divorce order takes effect, a statutory time limit of 12 months generally applies to commencing Court proceedings for property settlement or spousal maintenance."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If this time limit expires, you will generally need to obtain the Court's permission to commence proceedings out of time. Permission is not automatically granted and will depend on your individual circumstances."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"You do not need to wait until you are divorced to resolve your financial matters. In many circumstances, it may be preferable to negotiate and formalise your property settlement before applying for a divorce or while your divorce application is progressing."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Obtaining legal advice early can help protect your financial interests, preserve your legal rights and ensure you are aware of any applicable time limits."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Our experienced family lawyers can advise you on the appropriate timing of your divorce and property settlement, taking into account your individual circumstances."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              <a href={url("sydneyHub", "timelimits")} style={{ fontWeight: "600" }}>
                {"Learn more about the time limits that apply following separation"}
              </a>
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"Once your divorce takes effect, you generally have 12 months to apply for property or maintenance orders."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback: Divorce page\"), applied 13 Dec. Tash gave no \"In short\" here; the existing one is kept. The anchor #timelimits matches the Sydney hub's section id."}</ReviewNote>
          </section>

          {/* ── Do I need a lawyer? ── */}
          <section id="lawyer" data-screen-label="Do I need a lawyer?" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"Do I need a lawyer for a divorce?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"You are not required to engage a lawyer to apply for a divorce in Australia. Where your circumstances are straightforward, you satisfy the eligibility requirements and your financial and parenting arrangements have already been resolved, you may feel comfortable preparing and filing your own divorce application through the Commonwealth Courts Portal."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"However, obtaining legal advice can be particularly beneficial where your circumstances are more complex, including where:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"You have been separated under one roof."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Your spouse cannot be located or there are difficulties with service."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"You were married overseas or there are international jurisdictional considerations."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"There is a dispute regarding the date of separation or your eligibility to apply for a divorce."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Your property settlement, spousal maintenance or parenting arrangements remain unresolved."}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"While obtaining a divorce may be relatively straightforward, the broader legal and financial implications of ending a marriage can be significant. Seeking legal advice before applying for a divorce can help you understand your entitlements, protect your interests and ensure you are aware of any applicable statutory time limits."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we provide practical and considered advice tailored to your individual circumstances. We can assist with your divorce application or provide advice on the broader family law matters arising from your separation."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"If you are considering engaging a family lawyer, our article on "}
              <a href={url("article:11-questions-to-ask-your-divorce-lawyer-at-your-first-meeting")} style={{ fontWeight: "600" }}>
                {"11 questions to ask your divorce lawyer at your first meeting"}
              </a>
              {" provides guidance on choosing a lawyer whose experience and approach align with your needs."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"You do not need a lawyer to apply for a divorce. However, legal advice can be particularly valuable where there are complexities surrounding your separation, unresolved financial or parenting matters, or statutory time limits that may affect your entitlements."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback: Divorce page\"), applied 13 Dec."}</ReviewNote>
          </section>

          {/* ── How we help ── */}
          <section id="how" data-screen-label="How we help" data-toc-section="true" style={{ padding: "72px 0" }}>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0 0 24px", maxWidth: "26ch", textWrap: "pretty" }}>
              {"How can we help you through divorce?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, we understand that divorce is often one part of a broader separation process. Whether you require assistance with a divorce application or advice on the more complex legal and financial issues arising from your separation, we tailor our services to your individual circumstances."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We can assist you with:"}
            </p>
            <ul data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", paddingLeft: "1.3em", textWrap: "pretty" }}>
              <li style={{ margin: "0 0 8px" }}>
                {"Preparing and filing sole or joint divorce applications."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Arranging service of divorce documents, including where your spouse cannot be located or there are difficulties with service."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Preparing supporting affidavits, including in circumstances involving separation under one roof."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Representing you at your divorce hearing, where required."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Negotiating and formalising property settlements, including the division of superannuation."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Resolving and formalising parenting arrangements."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Advising on spousal maintenance and child support matters."}
              </li>
              <li style={{ margin: "0 0 8px" }}>
                {"Resolving family law disputes through negotiation, mediation or collaborative family law."}
              </li>
            </ul>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"We can also help you identify other important considerations arising from separation and divorce, including the need to review your estate planning arrangements, superannuation beneficiary nominations and existing financial structures."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"Our approach is to achieve practical and lasting resolutions through negotiation and agreement wherever possible, while providing strong and strategic representation where Court proceedings are necessary."}
            </p>
            <p data-reveal="true" style={{ fontSize: "18px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0 0 18px", textWrap: "pretty" }}>
              {"From your initial consultation, we provide clear advice about your options, our recommended approach and anticipated legal costs, enabling you to make informed decisions about your future."}
            </p>
            <div data-reveal="true" style={{ marginTop: "32px", padding: "24px 26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", maxWidth: "64ch" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "17px", lineHeight: "1.65", color: "#2C3E50", margin: "0", textWrap: "pretty" }}>
                {"We assist with every aspect of separation and divorce, from preparing your divorce application to resolving financial and parenting matters. Our focus is on achieving practical resolutions through negotiation and agreement wherever possible, while protecting your interests throughout the process."}
              </p>
            </div>
            <ReviewNote>{"CHANGED · Copy from Tash's email of 11 Dec 2026 (\"Website feedback: Divorce page\"), applied 13 Dec."}</ReviewNote>
          </section>
        </div>
      </div>
    </div>

    {/* ── Related reading ── */}
    <section data-screen-label="Related reading" data-section="true" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "96px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "32px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"Related reading"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(28px, 3.4vw, 38px)", lineHeight: "1.2", color: "#1A2E40", margin: "0", maxWidth: "24ch", textWrap: "pretty" }}>
            {"More on divorce and separation in Sydney"}
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "24px" }}>
          <a href={url("article:the-divorce-process-explained")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"The divorce process explained"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Each step, from application to order"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("article:your-essential-checklist-when-getting-a-divorce")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"Your essential checklist when getting a divorce"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Documents, accounts and arrangements to sort"}
            </span>
            <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "#3A6D8C" }}>
              {"→"}
            </span>
          </a>
          {" "}
          <a href={url("article:11-questions-to-ask-your-divorce-lawyer-at-your-first-meeting")} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "10px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "30px", color: "#1A2E40", textDecoration: "none" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "21px", lineHeight: "1.3" }}>
              {"11 questions to ask your divorce lawyer"}
            </span>
            <span style={{ fontSize: "15.5px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Get the most from a first meeting"}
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
        <ReviewNote>{"CHECK · Ben: the related reading heading and the six card sub-lines are new copy; the draft gave titles only. Card titles are short labels: check them against each article's H1 after import. The three articles keep their URLs (D-23) and each gets a link back here with the anchor \"divorce lawyers in Sydney\" (D-12 pattern). No location toggle: there is no Melbourne divorce page. The old checklist PDF 301s to the checklist article (Q-10, D-58)."}</ReviewNote>
        <AllGuidesLink topic="separation" />
      </div>
    </section>

    {/* ── Rooms image ── */}
    <section data-screen-label="Rooms image" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0" }}>
        <div data-clip="true" style={{ overflow: "hidden", aspectRatio: "2 / 1", maxHeight: "520px", background: "#E8E4DC" }}>
          <img src="/images/meeting-rooms-at-25-bligh-street-sydney-where-we-c1e5d7b5.webp" width={1300} height={650} alt={`Meeting rooms at ${offices.sydney.streetShort}, Sydney, where clients meet with us about divorce and separation`} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} decoding="async" />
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
            {"Divorce questions, answered plainly"}
          </h2>
        </div>
        <div style={{ maxWidth: "860px", borderTop: "1px solid #E8E4DC" }}>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"How long does a divorce take in NSW?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Once you are eligible, it usually takes a few months. You choose a hearing date from those available when you file, a sole application must be served at least 28 days before it, and the order takes effect one month and one day after it is made. Delays usually come from service or missing evidence."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Can I get a divorce if my spouse doesn't want one?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Yes. A sole application does not need your spouse's agreement. They can oppose it only on limited grounds, such as that you have not been separated for 12 months, and disagreement about property or children is not one of them."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Do I have to be divorced before we settle property?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. You can settle property and superannuation at any time after separating, and many couples do so before the divorce. Once a divorce takes effect, you generally have 12 months to apply to the court."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Does a divorce decide who the children live with?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. The court only checks that proper arrangements are in place for children under 18. Parenting arrangements are agreed or decided separately, through a parenting plan, consent orders or parenting orders."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"We married overseas. Can we get divorced in Sydney?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Yes, if one of you is an Australian citizen, regards Australia as home, or has lived here for the 12 months before applying. You will need your marriage certificate, with a translation if it is not in English."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Is there a different divorce law in NSW?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"No. Divorce is governed by the federal Family Law Act 1975, so the rules are the same in every state. Applications are filed online with the Federal Circuit and Family Court of Australia."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"We've been married less than two years. Do we need counselling first?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Not since 10 June 2025. The requirement to file a counselling certificate, or get the court's permission, was repealed. You still need 12 months of separation."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"What if I can't find my spouse to serve them?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"You can ask the court for permission to serve them another way, such as by email, through a relative or on social media, or to excuse service altogether. You will need to show the court what you have already tried."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Will I have to attend a court hearing?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Usually not. Most divorces are decided without anyone attending, by a registrar, and hearings are held by phone or video. You must attend if your spouse opposes the application, if you asked to attend, or in a few other situations."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"When can I remarry?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Once your divorce order has taken effect, one month and one day after it is made. Until then you are still legally married, and a new marriage would not be valid."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Does divorce affect my will in NSW?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"Yes, in part. Under the Succession Act 2006 (NSW), divorce generally cancels gifts to a former spouse in your will and their appointment as executor, unless the will shows otherwise. Separation alone does not, so review your will when you separate."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"What does a divorce cost?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0 0 24px", maxWidth: "62ch" }}>
              {"The court charges a filing fee, which can be reduced in cases of financial hardship. Our own fees depend on what you need, from the application alone to a full property settlement, and we confirm them in writing before we start. "}
              <a href="#book" data-pick-topic="fees" style={{ fontWeight: "600" }}>
                {"Talk to us about costs."}
              </a>
            </p>
          </details>
        </div>
        <ReviewNote>{"LEGAL REVIEW · Tash: every answer, especially timing (\"a few months\", no figure given, unlike draft 16051), the limited grounds for opposing, overseas marriages, the repeal date, substituted service methods, attendance, remarriage, and Succession Act section 13. No dollar figures (D-02). SEO · All 12 questions are in FAQPage schema in the head, worded exactly as here. CHECK · Ben: the heading \"Divorce questions, answered plainly\" follows the prenup page."}</ReviewNote>
      </div>
    </section>

    {/* ── Consultation CTA ── */}
    <CtaBand
      office="sydney"
      heading={"End the marriage well, and leave nothing unfinished."}
      lede={"Whether you are ready to apply, have just been served, or are not yet sure what comes first, a first conversation will show you where you stand. It is confidential, with no obligation."}
      promises={[
        "Run a conflict check before anything else",
        "Confirm whether you can apply now, and whether jointly or alone",
        "Check that property, parenting and the 12 month deadline are covered",
        "Tell you how our fees work, and put an estimate in writing",
      ]}
      topics={[
        ["divorce", "Applying for a divorce"],
        ["served", "I've been served with a divorce application"],
        ["property", "Property and money after separation"],
        ["children", "Arrangements for our children"],
        ["fees", "Fees and how this works"],
        ["other", "Something else"],
      ]}
      askStage
      stages={[
        ["separated12", "Separated 12 months or more"],
        ["recent", "Separated recently"],
        ["exploring", "Just exploring", true],
      ]}
      topic="divorce"
    />
    <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px" }}>
      <ReviewNote>{"CHECK · Ben: form topic and stage options are new for this page, replacing the prenup ones. Topic is pre-selected to \"Applying for a divorce\" (value divorce). The hero button, the \"I'd rather talk it through\" card and the mid-page prompt set it via pickDivorce; \"Talk to us about costs\" sets fees. \"Just exploring\" stays as the default stage. Delivers to the Sydney team."}</ReviewNote>
    </div>
    </>
  );
}
