/**
 * Page sections for "sydney-child-custody", converted from export/child-custody-sydney.html
 * by tools/convert-prototype.mjs and then maintained by hand. The copy is the approved copy:
 * change wording only with Ben's sign-off. URLs come from the routes file and office details
 * from the office config, never from this file.
 */
import { url } from '@/config/routes';
import { offices } from '@/config/offices';
import { PhoneLink } from '@/components/PhoneLink';
import { EnquiryForm } from '@/components/EnquiryForm';
import { Reviews } from '@/components/Reviews';
import { ReviewNote } from '@/components/ReviewNote';
import { Picture } from '@/components/Picture';
import { images } from '@/site/images';
import { faqItems } from './faq';
import { RelatedGuides } from '@/components/RelatedGuides';

/** "How can we help you?" cards (Tash, 13 Dec). href "call" keeps the safety card as a call to the Sydney office. */
const ROUTES: Array<{ title: string; body: string; href: string }> = [
  { title: "We've reached an agreement and want to formalise it", body: "Understand how parenting plans and consent orders can provide greater certainty for your family.", href: "#options" },
  { title: "We're having difficulty agreeing on parenting arrangements", body: "Explore your options for negotiation, mediation and collaborative family law.", href: "#process" },
  { title: "I'm concerned about my safety or my children's safety", body: "Understand the legal protections and options available to you and your children. In an emergency, call 000.", href: "call" },
  { title: "One of us is considering relocating", body: "Understand your rights and obligations when considering a move within NSW, interstate or overseas.", href: "#faq-relocation" },
  { title: "Our circumstances have changed since parenting orders were made", body: "Understand when existing parenting orders may be reviewed or varied.", href: "#faq-changing-orders" },
  { title: "I'm involved in parenting proceedings", body: "Experienced legal advice and strategic representation throughout the Court process.", href: "#process" },
];

export function Content() {
  return (
    <>

    {/* ── Hero ── */}
    <section data-screen-label="Hero" style={{ background: "#F8F6F2" }}>
      <div data-hero-grid="true" style={{ maxWidth: "1240px", margin: "0px auto", padding: "88px 24px 72px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "64px", alignItems: "start" }}>
        <div style={{ minWidth: "0px" }}>
          <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "26px" }}>
            {"Sydney · Parenting and children"}
          </div>
          <h1 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(40px, 5.4vw, 72px)", lineHeight: "1.06", letterSpacing: "-0.015em", color: "#1A2E40", margin: "0px 0px 26px", maxWidth: "16ch", textWrap: "pretty" }}>
            {"Child custody and parenting lawyers in Sydney"}
          </h1>
          <p data-reveal="true" style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", maxWidth: "52ch", margin: "0px 0px 20px", textWrap: "pretty" }}>
            {"Considered advice for the decisions that matter most to your family."}
          </p>
          <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "14px", margin: "0px 0px 38px", maxWidth: "56ch" }}>
            {[
              "Following separation, decisions about your children can be among the most important and emotionally challenging decisions you face. You may be concerned about where your children will live, how much time they will spend with each parent, how important decisions will be made and how to maintain stability in their lives.",
              "At Nolan Family Law & Mediation, we understand that every family is different. We take the time to understand your circumstances, your concerns and your children's individual needs, providing clear and personalised legal advice to help you navigate the decisions ahead.",
              "Our Sydney family lawyers have experience across all aspects of parenting matters, from negotiating and formalising agreed parenting arrangements to resolving complex parenting disputes, including relocation, family violence and matters involving concerns about children's safety and wellbeing.",
              "Our focus is on achieving practical and sustainable parenting arrangements through negotiation, mediation and collaborative family law wherever appropriate, while providing strong and strategic representation when Court proceedings are necessary.",
              `Led by Principal Tash Nolan and based at ${offices.sydney.streetShort} in the Sydney CBD, our team combines extensive family law experience with the understanding, accessibility and personalised service of a boutique practice.`,
              "Throughout the process, your children's best interests remain at the forefront of our advice.",
            ].map((t) => (
              <p key={t} style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0px", textWrap: "pretty" }}>
                {t}
              </p>
            ))}
          </div>
          <div data-reveal="true" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a href="#book" data-press="true" style={{ background: "var(--cta)", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px" }}>
              {"Book a consultation"}
            </a>
            {" "}
            <PhoneLink office="sydney" location="body" position="hero" data-press="true" style={{ border: "1px solid #BFC8D2", color: "#1A2E40", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", background: "rgba(248, 246, 242, 0.6)" }}>
              {"Call "}
              {offices.sydney.phoneDisplay}
            </PhoneLink>
          </div>
        </div>
        <div style={{ minWidth: "0px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div data-clip="true" style={{ position: "relative", overflow: "hidden", borderRadius: "3px", aspectRatio: "4 / 4.4", maxHeight: "600px", background: "linear-gradient(180deg, #DCE9F0 0%, #E8E4DC 100%)" }}>
            <Picture img={images.tashHero} alt="Tash Nolan, Principal, who leads Nolan Family Law and Mediation's Sydney office" priority data-hero-img="true" sizes="(max-width: 900px) 92vw, 500px" style={{ position: "absolute", left: "50%", bottom: "0", transformOrigin: "50% 100%", width: "92%", maxWidth: "500px", height: "auto", translate: "-50% 0", mixBlendMode: "multiply" }} />
          </div>
          <div data-reveal="true" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px 24px", padding: "18px 20px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", minWidth: "0px" }}>
              <img src="/images/tash-nolan-principal-d4d3b561.webp" width={400} height={400} alt="Tash Nolan, Principal" style={{ display: "block", width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", flex: "0 0 auto" }} fetchPriority="high" decoding="async" />
              <div style={{ minWidth: "0px" }}>
                <div style={{ fontSize: "15px", fontWeight: "600", color: "#1A2E40" }}>
                  {"Tash Nolan, Principal"}
                </div>
                <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#4A5A66" }}>
                  {"Recognised by Doyle's Guide every year since 2023"}
                </div>
              </div>
            </div>
            <img src="/images/doyle-s-guide-to-the-australian-legal-profession-58751f82.webp" width={716} height={156} alt="Doyle's Guide" style={{ display: "block", height: "28px", width: "auto", mixBlendMode: "multiply" }} fetchPriority="high" decoding="async" />
          </div>
        </div>
      </div>
      <div style={{ maxWidth: "1240px", margin: "0px auto", padding: "0px 24px 72px" }}>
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
            {"Child custody lawyer"}
          </span>
        </nav>
        <aside aria-labelledby="quick-answer" data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px 56px", padding: "40px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
          <div>
            <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "14px" }}>
              {"Quick answer"}
            </div>
            <h2 id="quick-answer" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "0px", textWrap: "pretty" }}>
              {"What does a child custody lawyer do in NSW?"}
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", minWidth: "0px" }}>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0px", maxWidth: "62ch", textWrap: "pretty" }}>
              {"A child custody lawyer, also referred to as a parenting lawyer, provides legal advice and representation to help you navigate decisions concerning your children following separation."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0px", maxWidth: "62ch", textWrap: "pretty" }}>
              {"This may include establishing where your children live, the time they spend with each parent and how important decisions about their upbringing are made."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0px", maxWidth: "62ch", textWrap: "pretty" }}>
              {"Our Sydney family lawyers can assist you with:"}
            </p>
            <ul style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0px", maxWidth: "62ch", paddingLeft: "24px", display: "flex", flexDirection: "column", gap: "6px" }}>
              {[
                "Negotiating and formalising parenting arrangements through parenting plans or consent orders",
                "Preparing for and representing your interests throughout mediation",
                "Resolving disputes concerning parental responsibility and decision-making",
                "Advising on relocation, family violence and concerns about children's safety and wellbeing",
                "Reviewing or varying existing parenting orders",
                "Providing strategic representation in Court proceedings",
              ].map((t) => <li key={t} style={{ textWrap: "pretty" }}>{t}</li>)}
            </ul>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0px", maxWidth: "62ch", textWrap: "pretty" }}>
              {"Before applying to the Court for parenting orders, parents are generally required to participate in family dispute resolution, unless an exception applies."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0px", maxWidth: "62ch", textWrap: "pretty" }}>
              {"At Nolan Family Law & Mediation, our focus is on achieving practical and sustainable parenting arrangements that reflect your children's best interests, through agreement wherever possible and strong representation when necessary."}
            </p>
          </div>
        </aside>
        <ReviewNote>{"CHECK · Ben: Quick answer is Tash's copy (13 Dec), with her heading \"What does a child custody lawyer do in NSW?\" (the old one said Sydney). The H1 is now hers too, \"Child custody and parenting lawyers in Sydney\" (Ben, 14 Dec)."}</ReviewNote>
      </div>
    </section>

    {/* ── Accreditations ── */}
    <section data-screen-label="Accreditations" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC", borderBottom: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0px auto", padding: "56px 24px" }}>
        <div data-reveal="true" style={{ textAlign: "center", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "32px" }}>
          {"Recognised and accredited"}
        </div>
        <div data-badge-grid="true" style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0px, 1fr))", alignItems: "center", gap: "32px 40px" }}>
          <div data-reveal="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80px", minWidth: "0px" }}>
            <img src="/images/doyle-s-guide-to-the-australian-legal-profession-58751f82.webp" width={716} height={156} alt="Doyle's Guide to the Australian Legal Profession" loading="lazy" style={{ display: "block", height: "34px", width: "auto", maxWidth: "100%", objectFit: "contain", mixBlendMode: "multiply" }} decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80px", minWidth: "0px" }}>
            <img src="/images/member-of-the-law-society-of-new-south-wales-bfd9c30a.webp" width={300} height={128} alt="Member of the Law Society of New South Wales" loading="lazy" style={{ display: "block", height: "56px", width: "auto", maxWidth: "100%", objectFit: "contain", mixBlendMode: "multiply" }} decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80px", minWidth: "0px" }}>
            <img src="/images/law-council-of-australia-85fce8e6.webp" width={200} height={200} alt="Law Council of Australia" loading="lazy" style={{ display: "block", height: "72px", width: "auto", maxWidth: "100%", objectFit: "contain", mixBlendMode: "multiply" }} decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80px", minWidth: "0px" }}>
            <img src="/images/family-law-section-law-council-of-australia-325d03d2.webp" width={300} height={111} alt="Family Law Section, Law Council of Australia" loading="lazy" style={{ display: "block", height: "48px", width: "auto", maxWidth: "100%", objectFit: "contain", mixBlendMode: "multiply" }} decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80px", minWidth: "0px" }}>
            <img src="/images/australian-association-of-collaborative-professi-1aeae6fe.webp" width={216} height={70} alt="Australian Association of Collaborative Professionals" loading="lazy" style={{ display: "block", height: "44px", width: "auto", maxWidth: "100%", objectFit: "contain", mixBlendMode: "multiply" }} decoding="async" />
          </div>
          <div data-reveal="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "80px", minWidth: "0px" }}>
            <img src="/images/collaborative-professionals-nsw-act-inc-f740a8a4.webp" width={408} height={156} alt="Collaborative Professionals (NSW & ACT) Inc" loading="lazy" style={{ display: "block", height: "56px", width: "auto", maxWidth: "100%", objectFit: "contain", mixBlendMode: "multiply" }} decoding="async" />
          </div>
        </div>
      </div>
    </section>

    {/* ── How can we help you ── */}
    <section id="help" data-screen-label="How can we help you" data-section="true" style={{ background: "#F8F6F2" }}>
      <div style={{ maxWidth: "1240px", margin: "0px auto", padding: "120px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "48px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "18px" }}>
            {"How can we help you?"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0px 0px 20px", maxWidth: "24ch", textWrap: "pretty" }}>
            {"Whatever brought you here, start with what matters most."}
          </h2>
          <p style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", maxWidth: "52ch", margin: "0px", textWrap: "pretty" }}>
            {"Every family is different. Our Sydney family lawyers can help you understand your options and establish parenting arrangements that reflect your children's individual needs and best interests."}
          </p>
        </div>
        <div data-route-cards="6" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "24px" }}>
          {ROUTES.map((r) => {
            const inner = (
              <>
                <span style={{ fontFamily: "var(--font-serif)", fontSize: "22px", lineHeight: "1.3", color: "#1A2E40" }}>
                  {r.title}
                </span>
                {" "}
                <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
                  {r.body}
                </span>
                {" "}
                <span data-arrow="true" aria-hidden="true" style={{ marginTop: "auto", paddingTop: "8px", fontSize: "18px", color: "var(--accent)" }}>
                  {"→"}
                </span>
              </>
            );
            return r.href === "call" ? (
              <PhoneLink key={r.title} office="sydney" location="body" position="body" data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40" }}>
                {inner}
              </PhoneLink>
            ) : (
              <a key={r.title} href={r.href} data-card="true" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "12px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px", color: "#1A2E40" }}>
                {inner}
              </a>
            );
          })}
        </div>
        <ReviewNote>{"CHECK · Ben: cards as Tash wrote them (13 Dec). The grandparents card is gone (its FAQ is gone too). The safety card still calls the office, as before; the relocation and changed-orders cards open their FAQs."}</ReviewNote>
      </div>
    </section>

    {/* ── Guide ── */}
    <div data-screen-label="Guide" style={{ background: "#FEFDFB", borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)" }}>
      <div data-article-grid="true" style={{ maxWidth: "1240px", margin: "0px auto", padding: "48px 24px 72px", display: "grid", gap: "64px", alignItems: "start" }}>
        <aside data-toc-aside="true" aria-label="On this page" style={{ position: "sticky", top: "112px", flexDirection: "column", gap: "18px", paddingTop: "72px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)" }}>
            {"On this page"}
          </div>
          <nav style={{ display: "flex", flexDirection: "column" }}>
            <a href="#understanding" data-toc-link="understanding" style={{ padding: "7px 0px 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Understanding custody in NSW"}
            </a>
            {" "}
            <a href="#options" data-toc-link="options" style={{ padding: "7px 0px 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Your agreement options"}
            </a>
            {" "}
            <a href="#arrangements" data-toc-link="arrangements" style={{ padding: "7px 0px 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Common arrangements"}
            </a>
            {" "}
            <a href="#process" data-toc-link="process" style={{ padding: "7px 0px 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"The process, step by step"}
            </a>
            {" "}
            <a href="#courts" data-toc-link="courts" style={{ padding: "7px 0px 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"What courts consider"}
            </a>
            {" "}
            <a href="#rights" data-toc-link="rights" style={{ padding: "7px 0px 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Children at the centre"}
            </a>
            {" "}
            <a href="#why" data-toc-link="why" style={{ padding: "7px 0px 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Why families choose us"}
            </a>
            {" "}
            <a href="#choosing" data-toc-link="choosing" style={{ padding: "7px 0px 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Choosing a lawyer"}
            </a>
            {" "}
            <a href="#costs" data-toc-link="costs" style={{ padding: "7px 0px 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Costs"}
            </a>
            {" "}
            <a href="#faq" data-toc-link="faq" style={{ padding: "7px 0px 7px 14px", fontSize: "14.5px", lineHeight: "1.4", color: "#4A5A66" }}>
              {"Common questions"}
            </a>
          </nav>
          <a href="#book" style={{ fontSize: "15px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "8px", paddingTop: "6px" }}>
            {"Talk to a lawyer "}
            <span data-arrow="true">
              {"→"}
            </span>
          </a>
        </aside>
        <article style={{ minWidth: "0px" }}>
          <details data-toc-inline="true" style={{ marginTop: "24px", border: "1px solid #E8E4DC", borderRadius: "3px", background: "#F8F6F2" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px", minHeight: "56px", padding: "0px 20px", fontSize: "15px", fontWeight: "600", color: "#1A2E40" }}>
              {"On this page "}
              <span data-faq-plus="true" aria-hidden="true" style={{ fontSize: "22px", fontWeight: "400", color: "var(--accent)", transition: "transform 220ms cubic-bezier(0.23, 1, 0.32, 1)" }}>
                {"+"}
              </span>
            </summary>
            <div style={{ padding: "0px 20px 16px", display: "flex", flexDirection: "column" }}>
              <a href="#understanding" style={{ padding: "10px 0px", fontSize: "15px", borderTop: "1px solid #E8E4DC" }}>
                {"Understanding custody in NSW"}
              </a>
              {" "}
              <a href="#options" style={{ padding: "10px 0px", fontSize: "15px", borderTop: "1px solid #E8E4DC" }}>
                {"Your agreement options"}
              </a>
              {" "}
              <a href="#arrangements" style={{ padding: "10px 0px", fontSize: "15px", borderTop: "1px solid #E8E4DC" }}>
                {"Common arrangements"}
              </a>
              {" "}
              <a href="#process" style={{ padding: "10px 0px", fontSize: "15px", borderTop: "1px solid #E8E4DC" }}>
                {"The process, step by step"}
              </a>
              {" "}
              <a href="#courts" style={{ padding: "10px 0px", fontSize: "15px", borderTop: "1px solid #E8E4DC" }}>
                {"What courts consider"}
              </a>
              {" "}
              <a href="#rights" style={{ padding: "10px 0px", fontSize: "15px", borderTop: "1px solid #E8E4DC" }}>
                {"Children at the centre"}
              </a>
              {" "}
              <a href="#why" style={{ padding: "10px 0px", fontSize: "15px", borderTop: "1px solid #E8E4DC" }}>
                {"Why families choose us"}
              </a>
              {" "}
              <a href="#choosing" style={{ padding: "10px 0px", fontSize: "15px", borderTop: "1px solid #E8E4DC" }}>
                {"Choosing a lawyer"}
              </a>
              {" "}
              <a href="#costs" style={{ padding: "10px 0px", fontSize: "15px", borderTop: "1px solid #E8E4DC" }}>
                {"Costs"}
              </a>
              {" "}
              <a href="#faq" style={{ padding: "10px 0px", fontSize: "15px", borderTop: "1px solid #E8E4DC" }}>
                {"Common questions"}
              </a>
            </div>
          </details>

          {/* ── Understanding custody ── */}
          <section id="understanding" data-screen-label="Understanding custody" data-toc-section="true" style={{ padding: "72px 0px" }}>
            <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "18px" }}>
              {"01 · Understanding child custody in NSW"}
            </div>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0px 0px 24px", maxWidth: "24ch", textWrap: "pretty" }}>
              {"What does \"child custody\" actually mean?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px 0px 32px", textWrap: "pretty" }}>
              {"Australian law no longer uses the word \"custody\". The Family Law Act talks about parenting arrangements and parental responsibility instead. Most people still search for child custody, so here is what it covers."}
            </p>
            <dl data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "0px 40px", margin: "0px 0px 32px", borderTop: "1px solid #E8E4DC" }}>
              <div style={{ padding: "22px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <dt style={{ fontFamily: "var(--font-serif)", fontSize: "20px", color: "#1A2E40", marginBottom: "6px" }}>
                  {"Parental responsibility"}
                </dt>
                <dd style={{ margin: "0px", fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
                  {"Who makes major long-term decisions about education, health, religion and culture."}
                </dd>
              </div>
              <div style={{ padding: "22px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <dt style={{ fontFamily: "var(--font-serif)", fontSize: "20px", color: "#1A2E40", marginBottom: "6px" }}>
                  {"Lives with"}
                </dt>
                <dd style={{ margin: "0px", fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
                  {"Where your child mainly lives."}
                </dd>
              </div>
              <div style={{ padding: "22px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <dt style={{ fontFamily: "var(--font-serif)", fontSize: "20px", color: "#1A2E40", marginBottom: "6px" }}>
                  {"Spends time with"}
                </dt>
                <dd style={{ margin: "0px", fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
                  {"How much time your child spends with each parent."}
                </dd>
              </div>
              <div style={{ padding: "22px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <dt style={{ fontFamily: "var(--font-serif)", fontSize: "20px", color: "#1A2E40", marginBottom: "6px" }}>
                  {"Communication"}
                </dt>
                <dd style={{ margin: "0px", fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
                  {"How your child stays in touch with both parents and extended family."}
                </dd>
              </div>
            </dl>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px 0px 32px", textWrap: "pretty" }}>
              {"Since May 2024, the law no longer starts from a presumption of equal shared parental responsibility. Parents who can work together are still encouraged to make major decisions jointly, and the court can order joint or sole decision-making depending on what suits the child. Shared decision-making has never meant equal time."}
            </p>
            <div data-reveal="true" style={{ maxWidth: "720px", padding: "28px 30px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0px", textWrap: "pretty" }}>
                {"Under the Family Law Act 1975, parental responsibility means all the duties, powers and authority parents have for their children. Since May 2024 there is no presumption of equal shared parental responsibility. Courts decide who makes major long-term decisions based on the child's best interests, with particular regard to safety and any history of family violence or abuse."}
              </p>
            </div>
          </section>

          {/* ── Agreement options ── */}
          <section id="options" data-screen-label="Agreement options" data-toc-section="true" style={{ padding: "72px 0px", borderTop: "1px solid #E8E4DC" }}>
            <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "18px" }}>
              {"02 · Parenting agreements in Sydney"}
            </div>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0px 0px 24px", maxWidth: "24ch", textWrap: "pretty" }}>
              {"Your options for putting arrangements in place."}
            </h2>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px 0px 36px", textWrap: "pretty" }}>
              {"After separation there are four ways to settle parenting arrangements in NSW. They differ mainly in how formal they are and whether they can be enforced."}
            </p>
            <div role="list" aria-label="Comparing parenting arrangement options" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: "16px", marginBottom: "36px" }}>
              <div role="listitem" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "26px 24px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
                <div style={{ fontSize: "13px", fontWeight: "600", color: "#4A5A66" }}>
                  {"01"}
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.25", color: "#1A2E40", margin: "0px" }}>
                  {"Informal arrangements"}
                </h3>
                <dl style={{ margin: "0px", display: "flex", flexDirection: "column", gap: "12px", fontSize: "15px", lineHeight: "1.5" }}>
                  <div>
                    <dt style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5A66" }}>
                      {"Legally enforceable"}
                    </dt>
                    <dd style={{ margin: "2px 0px 0px", color: "#1A2E40" }}>
                      {"No"}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5A66" }}>
                      {"Court involvement"}
                    </dt>
                    <dd style={{ margin: "2px 0px 0px", color: "#1A2E40" }}>
                      {"No"}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5A66" }}>
                      {"May be appropriate for parents who"}
                    </dt>
                    <dd style={{ margin: "2px 0px 0px", color: "#1A2E40" }}>
                      {"Prefer flexibility and are able to manage parenting arrangements cooperatively."}
                    </dd>
                  </div>
                </dl>
              </div>
              <div role="listitem" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "26px 24px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
                <div style={{ fontSize: "13px", fontWeight: "600", color: "#4A5A66" }}>
                  {"02"}
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.25", color: "#1A2E40", margin: "0px" }}>
                  {"Parenting plans"}
                </h3>
                <dl style={{ margin: "0px", display: "flex", flexDirection: "column", gap: "12px", fontSize: "15px", lineHeight: "1.5" }}>
                  <div>
                    <dt style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5A66" }}>
                      {"Legally enforceable"}
                    </dt>
                    <dd style={{ margin: "2px 0px 0px", color: "#1A2E40" }}>
                      {"No"}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5A66" }}>
                      {"Court involvement"}
                    </dt>
                    <dd style={{ margin: "2px 0px 0px", color: "#1A2E40" }}>
                      {"No"}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5A66" }}>
                      {"May be appropriate for parents who"}
                    </dt>
                    <dd style={{ margin: "2px 0px 0px", color: "#1A2E40" }}>
                      {"Want to document their agreed parenting arrangements while retaining flexibility."}
                    </dd>
                  </div>
                </dl>
              </div>
              <div role="listitem" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "26px 24px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
                <div style={{ fontSize: "13px", fontWeight: "600", color: "#4A5A66" }}>
                  {"03"}
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.25", color: "#1A2E40", margin: "0px" }}>
                  {"Consent orders"}
                </h3>
                <dl style={{ margin: "0px", display: "flex", flexDirection: "column", gap: "12px", fontSize: "15px", lineHeight: "1.5" }}>
                  <div>
                    <dt style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5A66" }}>
                      {"Legally enforceable"}
                    </dt>
                    <dd style={{ margin: "2px 0px 0px", color: "#1A2E40" }}>
                      {"Yes"}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5A66" }}>
                      {"Court involvement"}
                    </dt>
                    <dd style={{ margin: "2px 0px 0px", color: "#1A2E40" }}>
                      {"Court approval required. Attendance is generally unnecessary."}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5A66" }}>
                      {"May be appropriate for parents who"}
                    </dt>
                    <dd style={{ margin: "2px 0px 0px", color: "#1A2E40" }}>
                      {"Have reached agreement and want legally enforceable parenting arrangements."}
                    </dd>
                  </div>
                </dl>
              </div>
              <div role="listitem" data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "26px 24px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
                <div style={{ fontSize: "13px", fontWeight: "600", color: "#4A5A66" }}>
                  {"04"}
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "22px", lineHeight: "1.25", color: "#1A2E40", margin: "0px" }}>
                  {"Contested parenting orders"}
                </h3>
                <dl style={{ margin: "0px", display: "flex", flexDirection: "column", gap: "12px", fontSize: "15px", lineHeight: "1.5" }}>
                  <div>
                    <dt style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5A66" }}>
                      {"Legally enforceable"}
                    </dt>
                    <dd style={{ margin: "2px 0px 0px", color: "#1A2E40" }}>
                      {"Yes"}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5A66" }}>
                      {"Court involvement"}
                    </dt>
                    <dd style={{ margin: "2px 0px 0px", color: "#1A2E40" }}>
                      {"Determined by the Court."}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5A66" }}>
                      {"May be appropriate for parents who"}
                    </dt>
                    <dd style={{ margin: "2px 0px 0px", color: "#1A2E40" }}>
                      {"Require a Court determination where agreement cannot be reached or legal intervention is necessary."}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
            <div data-reveal="true" style={{ maxWidth: "760px", marginBottom: "36px", borderBottom: "1px solid #E8E4DC" }}>
              <details style={{ borderTop: "1px solid #E8E4DC" }}>
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "20px 0px", fontFamily: "var(--font-serif)", fontSize: "19px", color: "#1A2E40" }}>
                  {"More about informal arrangements"}
                  <span data-faq-plus="true" aria-hidden="true" style={{ flex: "0 0 auto", fontFamily: "var(--font-sans)", fontSize: "24px", color: "var(--accent)", transition: "transform 220ms cubic-bezier(0.23, 1, 0.32, 1)" }}>
                    {"+"}
                  </span>
                </summary>
                <p style={{ fontSize: "16px", lineHeight: "1.7", color: "#4A5A66", margin: "0px 0px 22px", maxWidth: "62ch" }}>
                  {"Some parents manage arrangements verbally or in a written note without legal documentation. This offers flexibility, but it is not legally enforceable and can cause problems if circumstances change or disagreements arise."}
                </p>
              </details>
              <details style={{ borderTop: "1px solid #E8E4DC" }}>
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "20px 0px", fontFamily: "var(--font-serif)", fontSize: "19px", color: "#1A2E40" }}>
                  {"More about parenting plans"}
                  <span data-faq-plus="true" aria-hidden="true" style={{ flex: "0 0 auto", fontFamily: "var(--font-sans)", fontSize: "24px", color: "var(--accent)", transition: "transform 220ms cubic-bezier(0.23, 1, 0.32, 1)" }}>
                    {"+"}
                  </span>
                </summary>
                <p style={{ fontSize: "16px", lineHeight: "1.7", color: "#4A5A66", margin: "0px 0px 14px", maxWidth: "62ch" }}>
                  {"A parenting plan is a written agreement between parents about how they will care for and make decisions about their children. It must be in writing, dated and signed by both parents, and it can cover living arrangements, time with each parent, communication, schooling, health and how you will resolve future disagreements."}
                </p>
                <p style={{ fontSize: "16px", lineHeight: "1.7", color: "#4A5A66", margin: "0px 0px 22px", maxWidth: "62ch" }}>
                  {"Plans can be changed by mutual agreement, which makes them useful for cooperative parents. If one parent stops following the plan, though, the court cannot enforce it. You would then need to apply for consent orders or parenting orders."}
                </p>
              </details>
              <details style={{ borderTop: "1px solid #E8E4DC" }}>
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "20px 0px", fontFamily: "var(--font-serif)", fontSize: "19px", color: "#1A2E40" }}>
                  {"More about consent orders"}
                  <span data-faq-plus="true" aria-hidden="true" style={{ flex: "0 0 auto", fontFamily: "var(--font-sans)", fontSize: "24px", color: "var(--accent)", transition: "transform 220ms cubic-bezier(0.23, 1, 0.32, 1)" }}>
                    {"+"}
                  </span>
                </summary>
                <p style={{ fontSize: "16px", lineHeight: "1.7", color: "#4A5A66", margin: "0px 0px 14px", maxWidth: "62ch" }}>
                  {"Consent orders are parenting agreements approved by the Federal Circuit and Family Court of Australia. Once approved they are legally binding, and a breach can have consequences. They can only be changed by a new agreement filed with the court or by a further application."}
                </p>
                <p style={{ fontSize: "16px", lineHeight: "1.7", color: "#4A5A66", margin: "0px 0px 22px", maxWidth: "62ch" }}>
                  {"We usually recommend consent orders when you have reached agreement but want certainty. They give you peace of mind that arrangements will be followed, without the cost and stress of a contested hearing."}
                </p>
              </details>
              <details style={{ borderTop: "1px solid #E8E4DC" }}>
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "20px 0px", fontFamily: "var(--font-serif)", fontSize: "19px", color: "#1A2E40" }}>
                  {"More about parenting orders through court"}
                  <span data-faq-plus="true" aria-hidden="true" style={{ flex: "0 0 auto", fontFamily: "var(--font-sans)", fontSize: "24px", color: "var(--accent)", transition: "transform 220ms cubic-bezier(0.23, 1, 0.32, 1)" }}>
                    {"+"}
                  </span>
                </summary>
                <p style={{ fontSize: "16px", lineHeight: "1.7", color: "#4A5A66", margin: "0px 0px 22px", maxWidth: "62ch" }}>
                  {"When parents cannot agree, the court can make parenting orders after hearing evidence from both sides. This is usually the last resort once mediation and negotiation have been tried. Court proceedings are costly, slow and emotionally draining, so we always pursue a negotiated solution first."}
                </p>
              </details>
            </div>
            <div data-reveal="true" style={{ maxWidth: "720px", padding: "28px 30px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0px", textWrap: "pretty" }}>
                {"Parenting arrangements can be recorded in a parenting plan or formalised through legally enforceable consent orders. Where agreement cannot be reached, the Court can determine parenting arrangements, with your children's best interests as the paramount consideration."}
              </p>
            </div>
          </section>

          {/* ── Common arrangements ── */}
          <section id="arrangements" data-screen-label="Common arrangements" data-toc-section="true" style={{ padding: "72px 0px", borderTop: "1px solid #E8E4DC" }}>
            <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "18px" }}>
              {"03 · Common parenting arrangements"}
            </div>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0px 0px 24px", maxWidth: "24ch", textWrap: "pretty" }}>
              {"What a fortnight can look like."}
            </h2>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px 0px 24px", textWrap: "pretty" }}>
              {"Every family is different, but most arrangements we help put in place start from one of these patterns. Each square is one night."}
            </p>
            <div data-reveal="true" style={{ display: "flex", flexWrap: "wrap", gap: "10px 28px", marginBottom: "28px", fontSize: "14px", color: "#4A5A66" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                <span style={{ width: "14px", height: "14px", borderRadius: "2px", background: "#1A2E40" }} />
                {"With one parent"}
              </span>
              {" "}
              <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                <span style={{ width: "14px", height: "14px", borderRadius: "2px", background: "#A9C9DB" }} />
                {"With the other parent"}
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "24px", marginBottom: "32px" }}>
              <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "30px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", minWidth: "0px" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.25", color: "#1A2E40", margin: "0px" }}>
                  {"Equal shared care"}
                </h3>
                <div style={{ fontSize: "14px", fontWeight: "500", color: "#4A5A66" }}>
                  {"Week about, seven nights each"}
                </div>
                <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(14, minmax(0px, 1fr))", gap: "3px", fontSize: "11px", color: "#4A5A66", textAlign: "center", marginTop: "6px" }}>
                  <span>
                    {"M"}
                  </span>
                  <span>
                    {"T"}
                  </span>
                  <span>
                    {"W"}
                  </span>
                  <span>
                    {"T"}
                  </span>
                  <span>
                    {"F"}
                  </span>
                  <span>
                    {"S"}
                  </span>
                  <span>
                    {"S"}
                  </span>
                  <span>
                    {"M"}
                  </span>
                  <span>
                    {"T"}
                  </span>
                  <span>
                    {"W"}
                  </span>
                  <span>
                    {"T"}
                  </span>
                  <span>
                    {"F"}
                  </span>
                  <span>
                    {"S"}
                  </span>
                  <span>
                    {"S"}
                  </span>
                </div>
                <div role="img" aria-label="Seven nights with one parent, then seven nights with the other" style={{ display: "grid", gridTemplateColumns: "repeat(14, minmax(0px, 1fr))", gap: "3px" }}>
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  {" "}
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                </div>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "6px 0px 0px", textWrap: "pretty" }}>
                  {"Tends to work when you live reasonably close to each other, are both closely involved, can communicate about the children, and the handovers do not disrupt school or routine."}
                </p>
              </div>
              <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "30px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", minWidth: "0px" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.25", color: "#1A2E40", margin: "0px" }}>
                  {"One main home, with regular time"}
                </h3>
                <div style={{ fontSize: "14px", fontWeight: "500", color: "#4A5A66" }}>
                  {"Alternate weekends and a midweek overnight, about five nights a fortnight"}
                </div>
                <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(14, minmax(0px, 1fr))", gap: "3px", fontSize: "11px", color: "#4A5A66", textAlign: "center", marginTop: "6px" }}>
                  <span>
                    {"M"}
                  </span>
                  <span>
                    {"T"}
                  </span>
                  <span>
                    {"W"}
                  </span>
                  <span>
                    {"T"}
                  </span>
                  <span>
                    {"F"}
                  </span>
                  <span>
                    {"S"}
                  </span>
                  <span>
                    {"S"}
                  </span>
                  <span>
                    {"M"}
                  </span>
                  <span>
                    {"T"}
                  </span>
                  <span>
                    {"W"}
                  </span>
                  <span>
                    {"T"}
                  </span>
                  <span>
                    {"F"}
                  </span>
                  <span>
                    {"S"}
                  </span>
                  <span>
                    {"S"}
                  </span>
                </div>
                <div role="img" aria-label="Nine nights in the main home and five with the other parent across a fortnight" style={{ display: "grid", gridTemplateColumns: "repeat(14, minmax(0px, 1fr))", gap: "3px" }}>
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  {" "}
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                </div>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "6px 0px 0px", textWrap: "pretty" }}>
                  {"Often suits families where one parent has been the primary carer, you live further apart in Sydney or NSW, work makes equal time impractical, or younger children need the stability of one home."}
                </p>
              </div>
              <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "30px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", minWidth: "0px" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.25", color: "#1A2E40", margin: "0px" }}>
                  {"A customised schedule"}
                </h3>
                <div style={{ fontSize: "14px", fontWeight: "500", color: "#4A5A66" }}>
                  {"For example 2-2-5-5, equal time with shorter gaps"}
                </div>
                <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(14, minmax(0px, 1fr))", gap: "3px", fontSize: "11px", color: "#4A5A66", textAlign: "center", marginTop: "6px" }}>
                  <span>
                    {"M"}
                  </span>
                  <span>
                    {"T"}
                  </span>
                  <span>
                    {"W"}
                  </span>
                  <span>
                    {"T"}
                  </span>
                  <span>
                    {"F"}
                  </span>
                  <span>
                    {"S"}
                  </span>
                  <span>
                    {"S"}
                  </span>
                  <span>
                    {"M"}
                  </span>
                  <span>
                    {"T"}
                  </span>
                  <span>
                    {"W"}
                  </span>
                  <span>
                    {"T"}
                  </span>
                  <span>
                    {"F"}
                  </span>
                  <span>
                    {"S"}
                  </span>
                  <span>
                    {"S"}
                  </span>
                </div>
                <div role="img" aria-label="Two nights, two nights, then five nights with each parent in turn" style={{ display: "grid", gridTemplateColumns: "repeat(14, minmax(0px, 1fr))", gap: "3px" }}>
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  {" "}
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#1A2E40" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                  <span style={{ aspectRatio: "1 / 1", borderRadius: "2px", background: "#A9C9DB" }} />
                </div>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "6px 0px 0px", textWrap: "pretty" }}>
                  {"Many families build a schedule around their own lives: alternating weeks in term with different holiday arrangements, or term time with one parent and school holidays with the other."}
                </p>
              </div>
            </div>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px", textWrap: "pretty" }}>
              {"The right arrangement depends on your children's ages, where they go to school, both parents' work commitments and what is practical day to day. We can help you design one that works, and that your children can settle into."}
            </p>
          </section>

          {/* ── Process ── */}
          <section id="process" data-screen-label="Process" data-toc-section="true" style={{ padding: "72px 0px", borderTop: "1px solid #E8E4DC" }}>
            <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "18px" }}>
              {"04 · The child custody process in Sydney"}
            </div>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0px 0px 24px", maxWidth: "24ch", textWrap: "pretty" }}>
              {"What happens, step by step."}
            </h2>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px 0px 40px", textWrap: "pretty" }}>
              {"Most families never reach step five. Knowing the whole path in advance tends to make each stage feel more manageable."}
            </p>
            <ol style={{ listStyle: "none", margin: "0px 0px 40px", padding: "0px", maxWidth: "760px" }}>
              <li data-reveal="true" style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr)", gap: "22px" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "50%", border: "1px solid #1A2E40", fontFamily: "var(--font-serif)", fontSize: "19px", color: "#1A2E40", flex: "0 0 auto" }}>
                    {"1"}
                  </span>
                  <span style={{ flex: "1 1 0%", width: "1px", background: "#E8E4DC", margin: "8px 0px" }} />
                </div>
                <div style={{ padding: "8px 0px 36px" }}>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.25", color: "#1A2E40", margin: "0px 0px 10px" }}>
                    {"Your first consultation"}
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0px", maxWidth: "62ch" }}>
                    {"We start by understanding your family, your concerns and what you are hoping for. You leave knowing your options, what outcomes are realistic, how we would charge, and a plan with timeframes for what happens next."}
                  </p>
                </div>
              </li>
              <li data-reveal="true" style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr)", gap: "22px" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "50%", border: "1px solid #1A2E40", fontFamily: "var(--font-serif)", fontSize: "19px", color: "#1A2E40", flex: "0 0 auto" }}>
                    {"2"}
                  </span>
                  <span style={{ flex: "1 1 0%", width: "1px", background: "#E8E4DC", margin: "8px 0px" }} />
                </div>
                <div style={{ padding: "8px 0px 36px" }}>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.25", color: "#1A2E40", margin: "0px 0px 10px" }}>
                    {"Family Dispute Resolution (mediation)"}
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0px 0px 12px", maxWidth: "62ch" }}>
                    {"Before applying to court for parenting orders, you must genuinely attempt Family Dispute Resolution with an accredited practitioner. A trained mediator helps you and your former partner work through arrangements in a structured, neutral setting."}
                  </p>
                  <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0px 0px 20px", maxWidth: "62ch" }}>
                    {"You may not need to attend if there has been family violence or child abuse, if the matter is urgent, if one of you is unable to take part effectively, or if the application concerns a serious breach of orders made in the last 12 months."}
                  </p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "12px", marginBottom: "18px" }}>
                    <div style={{ padding: "18px 20px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
                      <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40", marginBottom: "4px" }}>
                        {"If mediation succeeds"}
                      </div>
                      <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#4A5A66" }}>
                        {"We formalise your agreement as a parenting plan or consent orders."}
                      </div>
                    </div>
                    <div style={{ padding: "18px 20px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
                      <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40", marginBottom: "4px" }}>
                        {"If it does not"}
                      </div>
                      <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#4A5A66" }}>
                        {"The practitioner issues a section 60I certificate, which you need to apply for parenting orders."}
                      </div>
                    </div>
                  </div>
                  <a href={url("sydneyMediation")} style={{ fontSize: "15px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "8px" }}>
                    {"See whether our mediation service suits you "}
                    <span data-arrow="true">
                      {"→"}
                    </span>
                  </a>
                </div>
              </li>
              <li data-reveal="true" style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr)", gap: "22px" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "50%", border: "1px solid #1A2E40", fontFamily: "var(--font-serif)", fontSize: "19px", color: "#1A2E40", flex: "0 0 auto" }}>
                    {"3"}
                  </span>
                  <span style={{ flex: "1 1 0%", width: "1px", background: "#E8E4DC", margin: "8px 0px" }} />
                </div>
                <div style={{ padding: "8px 0px 36px" }}>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.25", color: "#1A2E40", margin: "0px 0px 10px" }}>
                    {"Negotiating through solicitors"}
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0px", maxWidth: "62ch" }}>
                    {"If mediation is not suitable or has not worked, we can negotiate directly with your former partner's lawyer. Many matters settle this way. It saves time and money, reduces the strain on your family, and leaves room for arrangements a court would be unlikely to design."}
                  </p>
                </div>
              </li>
              <li data-reveal="true" style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr)", gap: "22px" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "50%", border: "1px solid #1A2E40", fontFamily: "var(--font-serif)", fontSize: "19px", color: "#1A2E40", flex: "0 0 auto" }}>
                    {"4"}
                  </span>
                  <span style={{ flex: "1 1 0%", width: "1px", background: "#E8E4DC", margin: "8px 0px" }} />
                </div>
                <div style={{ padding: "8px 0px 36px" }}>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.25", color: "#1A2E40", margin: "0px 0px 10px" }}>
                    {"Formalising your agreement"}
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0px", maxWidth: "62ch" }}>
                    {"However you reach agreement, we put it in writing as a parenting plan for flexibility or consent orders for enforceable certainty. We prepare the documents, liaise with the court and make sure nothing important is left vague."}
                  </p>
                </div>
              </li>
              <li data-reveal="true" style={{ display: "grid", gridTemplateColumns: "44px minmax(0px, 1fr)", gap: "22px" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", borderRadius: "50%", background: "#1A2E40", fontFamily: "var(--font-serif)", fontSize: "19px", color: "#FFFFFF", flex: "0 0 auto" }}>
                    {"5"}
                  </span>
                </div>
                <div style={{ padding: "8px 0px 0px" }}>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.25", color: "#1A2E40", margin: "0px 0px 10px" }}>
                    {"Court proceedings, if needed"}
                  </h3>
                  <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0px 0px 12px", maxWidth: "62ch" }}>
                    {"If agreement is not possible, we guide you through an application to the Federal Circuit and Family Court of Australia: your affidavit and evidence, interim hearings, family reports, preparation for a final hearing, and representation in court."}
                  </p>
                  <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0px", maxWidth: "62ch" }}>
                    {"We are experienced in court, and we prepare every matter as though a judge will read it. Court is still the last resort, for when a child's safety is at risk or agreement is genuinely out of reach."}
                  </p>
                </div>
              </li>
            </ol>
            <div data-reveal="true" style={{ maxWidth: "720px", padding: "28px 30px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0px", textWrap: "pretty" }}>
                {"Family dispute resolution is generally required before applying for parenting orders, unless an exception applies. Agreements can be recorded in a parenting plan or formalised through legally enforceable consent orders. Where agreement cannot be reached, our Sydney family lawyers can advise you on the next steps, including Court proceedings."}
              </p>
            </div>
          </section>

          {/* ── What courts consider ── */}
          <section id="courts" data-screen-label="What courts consider" data-toc-section="true" style={{ padding: "72px 0px", borderTop: "1px solid #E8E4DC" }}>
            <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "18px" }}>
              {"05 · How courts decide"}
            </div>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0px 0px 24px", maxWidth: "24ch", textWrap: "pretty" }}>
              {"What do courts consider in child custody cases?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px 0px 32px", textWrap: "pretty" }}>
              {"When a court makes parenting orders, the child's best interests are the paramount consideration. Section 60CC of the Family Law Act sets out what the court must weigh."}
            </p>
            <div data-reveal="true" style={{ maxWidth: "760px", margin: "0px 0px 32px", borderTop: "1px solid #E8E4DC" }}>
              <div style={{ display: "grid", gridTemplateColumns: "32px minmax(0px, 1fr)", gap: "16px", padding: "18px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <span style={{ fontFamily: "var(--font-serif)", fontSize: "19px", color: "var(--accent)" }}>
                  {"a"}
                </span>
                <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#2C3E50" }}>
                  {"The safety of the child and of each person who cares for them, including any history of family violence, abuse or neglect, and any family violence orders."}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "32px minmax(0px, 1fr)", gap: "16px", padding: "18px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <span style={{ fontFamily: "var(--font-serif)", fontSize: "19px", color: "var(--accent)" }}>
                  {"b"}
                </span>
                <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#2C3E50" }}>
                  {"Any views the child has expressed, given weight according to their age and maturity."}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "32px minmax(0px, 1fr)", gap: "16px", padding: "18px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <span style={{ fontFamily: "var(--font-serif)", fontSize: "19px", color: "var(--accent)" }}>
                  {"c"}
                </span>
                <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#2C3E50" }}>
                  {"The child's developmental, psychological, emotional and cultural needs."}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "32px minmax(0px, 1fr)", gap: "16px", padding: "18px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <span style={{ fontFamily: "var(--font-serif)", fontSize: "19px", color: "var(--accent)" }}>
                  {"d"}
                </span>
                <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#2C3E50" }}>
                  {"Each person's capacity to meet those needs."}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "32px minmax(0px, 1fr)", gap: "16px", padding: "18px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <span style={{ fontFamily: "var(--font-serif)", fontSize: "19px", color: "var(--accent)" }}>
                  {"e"}
                </span>
                <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#2C3E50" }}>
                  {"The benefit to the child of a relationship with each parent and other significant people, where it is safe."}
                </span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "32px minmax(0px, 1fr)", gap: "16px", padding: "18px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <span style={{ fontFamily: "var(--font-serif)", fontSize: "19px", color: "var(--accent)" }}>
                  {"f"}
                </span>
                <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#2C3E50" }}>
                  {"Anything else relevant to the child's circumstances, such as practical travel between homes."}
                </span>
              </div>
            </div>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px 0px 32px", textWrap: "pretty" }}>
              {"For Aboriginal and Torres Strait Islander children, the Court must also consider their right to enjoy their culture and maintain connections with their family, community, culture and Country."}
            </p>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px 0px 32px", textWrap: "pretty" }}>
              {"Australian family law does not favour either parent on the basis of gender, and there is no presumption of equal time. Parenting arrangements are determined by reference to each child's individual needs and circumstances."}
            </p>
            <div data-reveal="true" style={{ maxWidth: "720px", padding: "28px 30px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0px", textWrap: "pretty" }}>
                {"Your children's best interests are the paramount consideration when determining parenting arrangements. There is no presumption in favour of either parent or automatic entitlement to equal time. The focus is on your children's safety, wellbeing and individual needs."}
              </p>
            </div>
          </section>

          {/* ── Children at the centre ── (rewritten 8 Dec 2026, D-66: the old section rested on the section 60B(2) principles repealed on 6 May 2024) */}
          <section id="rights" data-screen-label="Children at the centre" data-toc-section="true" style={{ padding: "72px 0px", borderTop: "1px solid #E8E4DC" }}>
            <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "18px" }}>
              {"06 · Children at the centre"}
            </div>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0px 0px 24px", maxWidth: "24ch", textWrap: "pretty" }}>
              {"How does family law keep children at the centre?"}
            </h2>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px 0px 20px", textWrap: "pretty" }}>
              {"Australian family law places children's best interests at the centre of parenting decisions, recognising the importance of their safety, wellbeing and individual needs."}
            </p>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px 0px 20px", textWrap: "pretty" }}>
              {"The family law reforms introduced on 6 May 2024 reinforce this approach, with the objectives of protecting children's best interests, including ensuring their safety, and giving effect to the United Nations Convention on the Rights of the Child."}
            </p>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px 0px 36px", textWrap: "pretty" }}>
              {"The focus is on understanding each child's circumstances, recognising their individual needs and supporting meaningful relationships with the important people in their lives, where it is safe to do so."}
            </p>
            <ReviewNote>{"CHECK · Tash: heading, intro and In short are your copy (13 Dec). The five cards below are unchanged; the third still says an Independent Children's Lawyer will generally meet a child aged five or over. Keep, edit or remove?"}</ReviewNote>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "16px", marginBottom: "36px" }}>
              <div data-reveal="true" style={{ padding: "26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px 0px 8px" }}>
                  {"Safety comes first"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"The first thing the court weighs is what will best keep the child, and each person who cares for them, safe."}
                </p>
              </div>
              <div data-reveal="true" style={{ padding: "26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px 0px 8px" }}>
                  {"Relationships that matter, where safe"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"The court considers the benefit to a child of a relationship with each parent and with other important people, such as grandparents, where that is safe."}
                </p>
              </div>
              <div data-reveal="true" style={{ padding: "26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px 0px 8px" }}>
                  {"A voice, not a choice"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"Children's views are considered according to their age and maturity, but they are never asked to pick a parent. In some cases an Independent Children's Lawyer is appointed, and will generally meet with a child aged five or over, unless the child does not want to or there are exceptional circumstances."}
                </p>
              </div>
              <div data-reveal="true" style={{ padding: "26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px 0px 8px" }}>
                  {"Their needs, not a formula"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"Each child's developmental, psychological, emotional and cultural needs are weighed, along with each parent's capacity to meet them."}
                </p>
              </div>
              <div data-reveal="true" style={{ padding: "26px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px 0px 8px" }}>
                  {"Culture and Country"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"For Aboriginal and Torres Strait Islander children, the court must consider their right to enjoy their culture, including staying connected with family, community and Country."}
                </p>
              </div>
            </div>
            <div data-reveal="true" style={{ maxWidth: "720px", padding: "28px 30px", background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
              <div style={{ fontSize: "12px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#1A2E40", marginBottom: "10px" }}>
                {"In short"}
              </div>
              <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0px", textWrap: "pretty" }}>
                {"Children's best interests, safety and wellbeing are central to parenting decisions. In appropriate circumstances, an Independent Children's Lawyer may be appointed to independently represent their best interests and provide an opportunity for their views to be heard."}
              </p>
            </div>
          </section>

          {/* ── Why choose Nolan ── */}
          <section id="why" data-screen-label="Why choose Nolan" data-toc-section="true" style={{ padding: "72px 0px", borderTop: "1px solid #E8E4DC" }}>
            <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "18px" }}>
              {"07 · Why families choose Nolan"}
            </div>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0px 0px 24px", maxWidth: "24ch", textWrap: "pretty" }}>
              {"This is about your children's future, not just legal procedure."}
            </h2>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px 0px 36px", textWrap: "pretty" }}>
              {"You need experienced family lawyers who understand what is at stake for your family. Here is what that looks like in practice."}
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "0px 40px", borderTop: "1px solid #E8E4DC" }}>
              <div data-reveal="true" style={{ padding: "24px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px 0px 8px" }}>
                  {"Recognised by our peers"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"Doyle's Guide has recognised the firm every year since 2024. "}
                  <a href={url("about")} style={{ fontWeight: "600" }}>
                    {"About the firm"}
                  </a>
                </p>
              </div>
              <div data-reveal="true" style={{ padding: "24px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px 0px 8px" }}>
                  {"Agreement before argument"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"We look for a workable agreement first, and are ready for court when it is genuinely needed."}
                </p>
              </div>
              <div data-reveal="true" style={{ padding: "24px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px 0px 8px" }}>
                  {"Clear, honest advice"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"What to expect and what is realistic, without sugar-coating or false promises."}
                </p>
              </div>
              <div data-reveal="true" style={{ padding: "24px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px 0px 8px" }}>
                  {"You always know where things stand"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"Regular updates and prompt replies, so you never feel like a file number."}
                </p>
              </div>
              <div data-reveal="true" style={{ padding: "24px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px 0px 8px" }}>
                  {"A plan built for your family"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"Tailored to your children's needs and your circumstances, not a template."}
                </p>
              </div>
              <div data-reveal="true" style={{ padding: "24px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px 0px 8px" }}>
                  {"In the Sydney CBD, or by video"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {offices.sydney.streetShort}
                  {", close to public transport, with phone and video meetings when easier."}
                </p>
              </div>
            </div>
          </section>

          {/* ── Choosing a lawyer ── */}
          <section id="choosing" data-screen-label="Choosing a lawyer" data-toc-section="true" style={{ padding: "72px 0px 0px", borderTop: "1px solid #E8E4DC" }}>
            <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "18px" }}>
              {"08 · Choosing the right lawyer"}
            </div>
            <h2 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0px 0px 24px", maxWidth: "24ch", textWrap: "pretty" }}>
              {"What to look for in a child custody lawyer."}
            </h2>
            <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", margin: "0px 0px 32px", textWrap: "pretty" }}>
              {"Whoever you choose, these are the questions worth asking in a first meeting."}
            </p>
            <div data-reveal="true" style={{ maxWidth: "760px", borderTop: "1px solid #E8E4DC" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "6px 32px", padding: "20px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px" }}>
                  {"Experience in NSW family law"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"Procedures and court practice matter. Look for deep experience with the Federal Circuit and Family Court in Sydney."}
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "6px 32px", padding: "20px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px" }}>
                  {"Negotiation before litigation"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"The best outcomes usually happen outside court. Choose someone who treats court as the last resort."}
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "6px 32px", padding: "20px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px" }}>
                  {"Openness about costs"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"You should get a clear estimate up front and understand how billing works for each approach."}
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "6px 32px", padding: "20px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px" }}>
                  {"Availability"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"This is one of the hardest times of your life. Calls and emails should be answered promptly."}
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "6px 32px", padding: "20px 0px", borderBottom: "1px solid #E8E4DC" }}>
                <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "20px", lineHeight: "1.3", color: "#1A2E40", margin: "0px" }}>
                  {"Compassionate but realistic"}
                </h3>
                <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#4A5A66", margin: "0px" }}>
                  {"Empathy matters, and so does honesty about likely outcomes and the best path for your family."}
                </p>
              </div>
            </div>
          </section>
        </article>
      </div>
    </div>

    {/* ── Google reviews ── loaded live from the Google Business Profile; never written (D-37) */}
    <Reviews office="sydney" heading="In the words of parents we have helped." background="#F8F6F2" />

    {/* ── Costs ── */}
    <section id="costs" data-screen-label="Costs" data-section="true" data-toc-section="true" style={{ background: "#FEFDFB", borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)" }}>
      <div style={{ maxWidth: "1240px", margin: "0px auto", padding: "104px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "56px", alignItems: "center" }}>
        <div data-reveal="true">
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "18px" }}>
            {"Costs"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.16", color: "#1A2E40", margin: "0px 0px 22px", textWrap: "pretty" }}>
            {"Clear costs from day one."}
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "1.7", color: "#3A4A56", maxWidth: "52ch", margin: "0px 0px 18px", textWrap: "pretty" }}>
            {"We understand that managing legal costs is an important consideration, particularly when navigating decisions about your children."}
          </p>
          <p style={{ fontSize: "18px", lineHeight: "1.7", color: "#3A4A56", maxWidth: "52ch", margin: "0px 0px 18px", textWrap: "pretty" }}>
            {"From your initial consultation, we explain how our fees are calculated, provide a written estimate of anticipated legal costs once the scope of your matter is understood, and keep you informed as your matter progresses."}
          </p>
          <p style={{ fontSize: "18px", lineHeight: "1.7", color: "#3A4A56", maxWidth: "52ch", margin: "0px 0px 30px", textWrap: "pretty" }}>
            {"Our focus is on achieving practical and sustainable parenting arrangements while ensuring that legal costs remain proportionate to the issues involved."}
          </p>
          <a href="#book" data-pick-topic="costs" style={{ fontSize: "16px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "8px" }}>
            {"Talk to us about costs "}
            <span data-arrow="true">
              {"→"}
            </span>
          </a>
        </div>
        <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <div data-fee-row="true" style={{ background: "#F8F6F2", padding: "26px 28px", borderLeft: "2px solid var(--soft)", transition: "transform 220ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 220ms cubic-bezier(0.23, 1, 0.32, 1)" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "21px", color: "#1A2E40", marginBottom: "6px" }}>
              {"Costs discussed up front"}
            </div>
            <div style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"You know how we charge before any work begins."}
            </div>
          </div>
          <div data-fee-row="true" style={{ background: "#F8F6F2", padding: "26px 28px", borderLeft: "2px solid var(--soft)", transition: "transform 220ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 220ms cubic-bezier(0.23, 1, 0.32, 1)" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "21px", color: "#1A2E40", marginBottom: "6px" }}>
              {"An estimate for each path"}
            </div>
            <div style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"Agreement through mediation costs far less than court. We show you both."}
            </div>
          </div>
          <div data-fee-row="true" style={{ background: "#F8F6F2", padding: "26px 28px", borderLeft: "2px solid var(--soft)", transition: "transform 220ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 220ms cubic-bezier(0.23, 1, 0.32, 1)" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "21px", color: "#1A2E40", marginBottom: "6px" }}>
              {"No surprise invoices"}
            </div>
            <div style={{ fontSize: "16px", lineHeight: "1.6", color: "#4A5A66" }}>
              {"We flag any change in scope before the work begins."}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ── Related reading (D-74): parenting guides from the article topics ── */}
    <RelatedGuides topic="parenting" heading="Guides for separated parents in NSW" picks={["negotiating-parenting-arrangements-without-going-to-court", "does-an-apprehended-domestic-violence-order-advo-prevent-me-from-seeing-my-children", "family-law-and-dads-understanding-your-rights"]} />

    {/* ── FAQ ── */}
    <section id="faq" data-screen-label="FAQ" data-section="true" data-toc-section="true" style={{ background: "#F8F6F2" }}>
      <div style={{ maxWidth: "900px", margin: "0px auto", padding: "112px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "40px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "18px" }}>
            {"Common questions"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 42px)", lineHeight: "1.18", color: "#1A2E40", margin: "0px", textWrap: "pretty" }}>
            {"Questions parents often ask us."}
          </h2>
        </div>
        <div data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
          {faqItems.map((f) => (
            <details key={f.q} id={f.id} style={{ borderTop: "1px solid #E8E4DC" }}>
              <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0px", fontFamily: "var(--font-serif)", fontSize: "21px", color: "#1A2E40" }}>
                {f.q}
                <span data-faq-plus="true" aria-hidden="true" style={{ flex: "0 0 auto", fontFamily: "var(--font-sans)", fontSize: "24px", color: "var(--accent)", transition: "transform 220ms cubic-bezier(0.23, 1, 0.32, 1)" }}>
                  {"+"}
                </span>
              </summary>
              <div style={{ margin: "0px 0px 26px" }}>
                {f.paras.map((t, i) => (
                  <p key={i} style={{ fontSize: "17px", lineHeight: "1.7", color: "#4A5A66", margin: i === f.paras.length - 1 && !f.costsLink ? "0px" : "0px 0px 14px", maxWidth: "62ch" }}>
                    {t}
                  </p>
                ))}
                {f.costsLink ? (
                  <a href="#book" data-pick-topic="costs" style={{ fontSize: "16px", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "8px" }}>
                    {"Talk to us about costs "}
                    <span data-arrow="true">
                      {"→"}
                    </span>
                  </a>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>

    {/* ── Consultation CTA ── */}
    <section id="book" data-screen-label="Consultation CTA" data-section="true" data-deep="true" style={{ background: "var(--deep)" }}>
      <div style={{ maxWidth: "1240px", margin: "0px auto", padding: "120px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))", gap: "56px 80px", alignItems: "start" }}>
        <div data-reveal="true" style={{ minWidth: "0px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--soft)", marginBottom: "18px" }}>
            {"Book a consultation"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(32px, 4.6vw, 48px)", lineHeight: "1.14", color: "#FFFFFF", margin: "0px 0px 22px", maxWidth: "18ch", textWrap: "pretty" }}>
            {"Book your child custody consultation in Sydney."}
          </h2>
          <p style={{ fontSize: "18px", lineHeight: "1.7", color: "#E3E9EE", maxWidth: "50ch", margin: "0px 0px 36px", textWrap: "pretty" }}>
            {"Working out parenting arrangements after separation is hard, but you do not have to do it alone. We will listen, explain your options clearly and give you a practical plan forward."}
          </p>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#C3D0DC", marginBottom: "14px" }}>
            {"You will leave your consultation with"}
          </div>
          <ul style={{ listStyle: "none", margin: "0px 0px 40px", padding: "0px", display: "flex", flexDirection: "column", borderTop: "1px solid rgba(195, 208, 220, 0.22)" }}>
            <li style={{ display: "flex", gap: "14px", padding: "14px 0px", borderBottom: "1px solid rgba(195, 208, 220, 0.22)", fontSize: "16px", lineHeight: "1.55", color: "#E3E9EE" }}>
              <span aria-hidden="true" style={{ color: "var(--soft)" }}>
                {"✓"}
              </span>
              {"Clear answers to questions about your family"}
            </li>
            <li style={{ display: "flex", gap: "14px", padding: "14px 0px", borderBottom: "1px solid rgba(195, 208, 220, 0.22)", fontSize: "16px", lineHeight: "1.55", color: "#E3E9EE" }}>
              <span aria-hidden="true" style={{ color: "var(--soft)" }}>
                {"✓"}
              </span>
              {"Realistic expectations about outcomes and timeframes"}
            </li>
            <li style={{ display: "flex", gap: "14px", padding: "14px 0px", borderBottom: "1px solid rgba(195, 208, 220, 0.22)", fontSize: "16px", lineHeight: "1.55", color: "#E3E9EE" }}>
              <span aria-hidden="true" style={{ color: "var(--soft)" }}>
                {"✓"}
              </span>
              {"A clear view of likely costs, so you can budget"}
            </li>
            <li style={{ display: "flex", gap: "14px", padding: "14px 0px", borderBottom: "1px solid rgba(195, 208, 220, 0.22)", fontSize: "16px", lineHeight: "1.55", color: "#E3E9EE" }}>
              <span aria-hidden="true" style={{ color: "var(--soft)" }}>
                {"✓"}
              </span>
              {"A written plan for your next steps"}
            </li>
          </ul>
          <PhoneLink office="sydney" location="body" position="contact" style={{ display: "inline-block", fontFamily: "var(--font-serif)", fontSize: "30px", color: "#FFFFFF", marginBottom: "10px" }}>
            {offices.sydney.phoneDisplay}
          </PhoneLink>
          <div style={{ fontSize: "15px", lineHeight: "1.65", color: "#C3D0DC" }}>
            {offices.sydney.addressDisplay}
            <br />
            {"Phone and video consultations available"}
          </div>
        </div>
        <div data-reveal="true" data-form-card="true" style={{ minWidth: "0px", background: "#FEFDFB", borderRadius: "3px", padding: "40px" }}>
          <EnquiryForm office="sydney" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40" }}>
              {"Send us a confidential enquiry"}
            </div>
            <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
              {"What should we call you? "}
              <input data-field="true" type="text" autoComplete="name" style={{ fontFamily: "var(--font-sans)", fontSize: "16px", fontWeight: "400", color: "#1A2E40", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "2px", padding: "14px 16px", minHeight: "22px" }} name="name" />
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: "20px" }}>
              <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600", color: "#1A2E40", minWidth: "0px" }}>
                {"Phone "}
                <input data-field="true" type="tel" autoComplete="tel" style={{ fontFamily: "var(--font-sans)", fontSize: "16px", fontWeight: "400", color: "#1A2E40", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "2px", padding: "14px 16px", minWidth: "0px" }} name="phone" />
              </label>
              {" "}
              <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600", color: "#1A2E40", minWidth: "0px" }}>
                {"Email "}
                <input data-field="true" type="email" autoComplete="email" style={{ fontFamily: "var(--font-sans)", fontSize: "16px", fontWeight: "400", color: "#1A2E40", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "2px", padding: "14px 16px", minWidth: "0px" }} name="email" />
              </label>
            </div>
            <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
              {"What would you like to talk about?"}
              <select data-field="true" style={{ fontFamily: "var(--font-sans)", fontSize: "16px", fontWeight: "400", color: "#1A2E40", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "2px", padding: "14px 16px", minHeight: "52px" }}>
                <option value="arrangements">
                  {"Parenting arrangements"}
                </option>
                <option value="consent">
                  {"Putting an agreement in writing"}
                </option>
                <option value="mediation">
                  {"Mediation"}
                </option>
                <option value="court">
                  {"Court proceedings"}
                </option>
                <option value="costs">
                  {"Costs and how we charge"}
                </option>
                <option value="other">
                  {"Something else"}
                </option>
              </select>
            </label>
            {" "}
            <label style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
              <span>
                {"Anything you would like us to know? "}
                <span style={{ fontWeight: "400", color: "#4A5A66" }}>
                  {"Optional. Share only what you are comfortable with."}
                </span>
              </span>
              <textarea data-field="true" rows={4} style={{ fontFamily: "var(--font-sans)", fontSize: "16px", fontWeight: "400", lineHeight: "1.55", color: "#1A2E40", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "2px", padding: "14px 16px", resize: "vertical" }} name="message" />
            </label>
            <fieldset style={{ borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", margin: "0px", padding: "0px", display: "flex", flexDirection: "column", gap: "10px" }}>
              <legend style={{ padding: "0px", marginBottom: "10px", fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Is it safe for us to leave a message?"}
              </legend>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px" }}>
                <label style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", fontSize: "15px", color: "#2C3E50", cursor: "pointer" }}>
                  <input type="radio" name="safe" value="yes" defaultChecked style={{ width: "18px", height: "18px", accentColor: "#1A2E40", margin: "0px" }} />
                  {"Yes"}
                </label>
                {" "}
                <label style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", fontSize: "15px", color: "#2C3E50", cursor: "pointer" }}>
                  <input type="radio" name="safe" value="no" style={{ width: "18px", height: "18px", accentColor: "#1A2E40", margin: "0px" }} />
                  {"No, please only speak to me"}
                </label>
              </div>
            </fieldset>
            <button type="submit" data-press="true" style={{ minHeight: "56px", padding: "18px 34px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", borderRadius: "2px", background: "var(--cta)", color: "#FFFFFF", fontFamily: "var(--font-sans)", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", cursor: "pointer" }}>
              {"Send confidentially"}
            </button>
            <p style={{ fontSize: "14px", lineHeight: "1.55", color: "#4A5A66", margin: "0px" }}>
              {"Your enquiry is confidential and goes only to our Sydney legal team. Sending it does not commit you to anything."}
            </p>
          </EnquiryForm>
        </div>
      </div>
    </section>
    </>
  );
}
