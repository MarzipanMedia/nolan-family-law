/**
 * Page sections for "about", converted from export/about-us.html
 * by tools/convert-prototype.mjs and then maintained by hand. The copy is the approved copy:
 * change wording only with Ben's sign-off. URLs come from the routes file and office details
 * from the office config, never from this file.
 */
import { url } from '@/config/routes';
import { offices } from '@/config/offices';
import { PhoneLink } from '@/components/PhoneLink';
import { ReviewNote } from '@/components/ReviewNote';
import { CtaBand } from '@/components/CtaBand';
import { DoylesCrests } from '@/components/DoylesCrests';

export function Content() {
  return (
    <>

    {/* ── Hero ── */}
    <section data-screen-label="Hero" style={{ background: "#F8F6F2" }}>
      <div data-hero-grid="true" style={{ maxWidth: "1240px", margin: "0 auto", padding: "88px 24px 72px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "64px", alignItems: "start" }}>
        <div style={{ minWidth: "0" }}>
          <div data-reveal="true" style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "26px" }}>
            {"About Nolan Family Law & Mediation"}
          </div>
          <h1 data-reveal="true" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(40px, 5.4vw, 72px)", lineHeight: "1.06", letterSpacing: "-0.015em", color: "#1A2E40", margin: "0 0 26px", maxWidth: "16ch", textWrap: "pretty" }}>
            {"A family law firm in Sydney and Melbourne"}
          </h1>
          <p data-reveal="true" style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", maxWidth: "52ch", margin: "0 0 20px", textWrap: "pretty" }}>
            {"Separation is one of the hardest things a family goes through. Our work is to make the legal side of it clearer, calmer and fairer."}
          </p>
          <div data-reveal="true" style={{ display: "flex", flexDirection: "column", gap: "14px", margin: "0 0 38px", maxWidth: "56ch" }}>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"We give plain advice and realistic expectations, and we look for agreement before court wherever it is safe to do so. When a matter does need a judge, we are ready to stand up for you."}
            </p>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#4A5A66", margin: "0", textWrap: "pretty" }}>
              {"The firm is led by Principal Tash Nolan, with offices on Bligh Street in Sydney and Bourke Street in Melbourne. Our lawyers have been recognised in Doyle's Guide every year since 2023."}
            </p>
          </div>
          <div data-reveal="true" style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <a href="#book" data-press="true" data-cta-position="hero" style={{ background: "#B4552F", color: "#FFFFFF", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", textDecoration: "none" }}>
              {"Book a confidential consultation"}
            </a>
            {" "}
            <a href={url("team")} data-press="true" style={{ border: "1px solid #BFC8D2", color: "#1A2E40", fontSize: "16px", fontWeight: "600", letterSpacing: "0.02em", padding: "18px 34px", borderRadius: "2px", background: "rgba(248,246,242,0.6)", textDecoration: "none" }}>
              {"Meet our people"}
            </a>
          </div>
          <ReviewNote>{"SEO · Last 12 months: /about-us/ is Google's page for \"family law firm sydney\" (1,162 impressions, position 6.6, 0 clicks), and lands brand searches (\"nolan lawyers\" 365 at 2.3, \"nolan family lawyers\" 103 at 2.7). The homepage keeps \"family lawyers sydney\", so this page leads with \"family law firm\". Title: Family Law Firm in Sydney & Melbourne | About Nolan (52 characters). Meta, PAS (153): Choosing a family law firm on a hard day is daunting. Meet a Doyle's Guide recognised firm in Sydney and Melbourne that gives calm, plain advice."}</ReviewNote>
        </div>
        <div style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div data-clip="true" style={{ position: "relative", overflow: "hidden", borderRadius: "3px", aspectRatio: "4 / 4.2", maxHeight: "560px", background: "#E8E4DC" }}>
            <img data-hero-img="true" src="/images/a-quiet-lounge-at-our-sydney-office-on-bligh-str-822ed162.webp" width={1300} height={650} alt="A quiet lounge at our Sydney office on Bligh Street, where clients wait before meetings" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }} fetchPriority="high" decoding="async" />
            <div style={{ position: "absolute", left: "18px", bottom: "18px", background: "rgba(254,253,251,0.94)", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "12px 16px" }}>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: "19px", color: "#1A2E40" }}>
                {offices.sydney.streetShort}
              </div>
              <div style={{ fontSize: "14px", color: "#4A5A66" }}>
                {"Our Sydney office"}
              </div>
            </div>
          </div>
          <div data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 100px), 1fr))", gap: "1px", background: "#E8E4DC", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden" }}>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Doyle's Guide"}
              </div>
              <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#4A5A66" }}>
                {"Every year since 2023"}
              </div>
            </div>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Two offices"}
              </div>
              <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#4A5A66" }}>
                {"Sydney and Melbourne"}
              </div>
            </div>
            <div style={{ background: "#FEFDFB", padding: "16px 18px" }}>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#1A2E40" }}>
                {"Accredited mediators"}
              </div>
              <div style={{ fontSize: "14px", lineHeight: "1.5", color: "#4A5A66" }}>
                {"Agreement before court"}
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
          <span aria-current="page" style={{ color: "#1A2E40" }}>
            {"About us"}
          </span>
        </nav>
        <aside aria-labelledby="quick-answer" data-reveal="true" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px 56px", padding: "40px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px" }}>
          <div>
            <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "14px" }}>
              {"Quick answer"}
            </div>
            <h2 id="quick-answer" style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "0", textWrap: "pretty" }}>
              {"Who are Nolan Family Law & Mediation?"}
            </h2>
          </div>
          <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", maxWidth: "62ch", textWrap: "pretty" }}>
            {"Nolan Family Law & Mediation is an Australian family law firm with offices at "}
            {offices.sydney.streetShort}
            {", Sydney, and "}
            {offices.melbourne.streetShort}
            {", Melbourne. Led by Principal Tash Nolan, the firm advises on separation and divorce, parenting arrangements, property settlement, binding financial agreements and family law mediation, and works towards agreement before court where it is safe. The firm and Tash Nolan have been recognised in Doyle's Guide every year since 2023."}
          </p>
        </aside>
        <ReviewNote>{"AI SEARCH · Written to be quoted whole: the firm's full name, both street addresses, the Principal, the services and the recognition, in that order. Mirrors the Organization and two LegalService nodes in the schema."}</ReviewNote>
      </div>
    </section>

    {/* ── How we work ── */}
    <section id="how-we-work" data-screen-label="How we work" data-section="true" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "48px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"How we work"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0", maxWidth: "24ch", textWrap: "pretty" }}>
            {"Calm, honest advice, and a plan that fits your family"}
          </h2>
          <p style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", margin: "22px 0 0", maxWidth: "56ch", textWrap: "pretty" }}>
            {"Our aim is to guide you through family law with plain language, realistic expectations and empathy, and to keep the focus on a good outcome for you and the people who depend on you."}
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "24px" }}>
          <div data-reveal="true" style={{ background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "18px", color: "#3A6D8C", marginBottom: "18px" }}>
              {"01"}
            </div>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 12px" }}>
              {"Agreement first"}
            </h3>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0" }}>
              {"We work towards an outcome both sides can live with, and we try to keep you out of court. When court is the right path, we are ready for it."}
            </p>
          </div>
          <div data-reveal="true" style={{ background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "18px", color: "#3A6D8C", marginBottom: "18px" }}>
              {"02"}
            </div>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 12px" }}>
              {"Straight answers"}
            </h3>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0" }}>
              {"Plain language, realistic expectations and practical advice, so you always know where you stand and what your options are."}
            </p>
          </div>
          <div data-reveal="true" style={{ background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "18px", color: "#3A6D8C", marginBottom: "18px" }}>
              {"03"}
            </div>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 12px" }}>
              {"A plan for your family"}
            </h3>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0" }}>
              {"No two separations are the same. You get a strategy shaped around your circumstances, and a clear sense of what comes next."}
            </p>
          </div>
          <div data-reveal="true" style={{ background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "18px", color: "#3A6D8C", marginBottom: "18px" }}>
              {"04"}
            </div>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 12px" }}>
              {"You will hear from us"}
            </h3>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0" }}>
              {"Regular, consistent updates on your matter, and a team who answer your questions rather than leaving you to wonder."}
            </p>
          </div>
          <div data-reveal="true" style={{ background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "18px", color: "#3A6D8C", marginBottom: "18px" }}>
              {"05"}
            </div>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 12px" }}>
              {"Care alongside strength"}
            </h3>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0" }}>
              {"You get focused attention from people who genuinely care about you and your children, while still standing firm on your rights."}
            </p>
          </div>
          <div data-reveal="true" style={{ background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "18px", color: "#3A6D8C", marginBottom: "18px" }}>
              {"06"}
            </div>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 12px" }}>
              {"Recognised by our peers"}
            </h3>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0" }}>
              {"Barristers, judges and other lawyers have named our firm and our Principal in Doyle's Guide every year since 2023."}
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* ── Our view ── */}
    <section data-screen-label="Our view" data-section="true" style={{ background: "#F8F6F2", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))", gap: "48px 80px", alignItems: "start" }}>
        <div data-reveal="true" style={{ minWidth: "0" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"Our view"}
          </div>
          <p style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(28px, 3.6vw, 40px)", lineHeight: "1.25", color: "#1A2E40", margin: "0", maxWidth: "20ch", textWrap: "pretty" }}>
            {"The idea of a bulldog lawyer fighting for you is outdated."}
          </p>
        </div>
        <div data-reveal="true" style={{ minWidth: "0", display: "flex", flexDirection: "column", gap: "18px" }}>
          <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", maxWidth: "62ch", textWrap: "pretty" }}>
            {"An aggressive, combative approach tends to make a matter longer and more expensive, and it can damage everyone involved, especially children. In long, drawn out court battles, the people who come out ahead are rarely the family."}
          </p>
          <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", maxWidth: "62ch", textWrap: "pretty" }}>
            {"So we are open, communicative and steady. We look for agreements both sides can accept before a matter reaches court, because that is usually the faster, fairer and kinder path."}
          </p>
          <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", maxWidth: "62ch", textWrap: "pretty" }}>
            {"That is not the same as being soft. When agreement is not possible, or not safe, we stand up confidently for your rights and your children's wellbeing, in negotiation and in court."}
          </p>
        </div>
      </div>
    </section>

    {/* ── Recognition ── */}
    <section id="recognition" data-screen-label="Recognition" data-section="true" data-deep="true" style={{ background: "#1C2F40" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))", gap: "48px 80px", alignItems: "start" }}>
        <div data-reveal="true" style={{ minWidth: "0" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#A9C9DB", marginBottom: "18px" }}>
            {"Recognition"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#FFFFFF", margin: "0 0 22px", maxWidth: "18ch", textWrap: "pretty" }}>
            {"Recognised in Doyle's Guide every year since 2023"}
          </h2>
          <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#E3E9EE", margin: "0 0 18px", maxWidth: "46ch" }}>
            {"Doyle's Guide rankings come from the profession itself: barristers, judges and other lawyers name the people they rate. No firm can pay to be listed."}
          </p>
          <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#E3E9EE", margin: "0 0 30px", maxWidth: "46ch" }}>
            {"We are proud of that recognition. What matters most to us, though, is the trust of the people we help through some of the hardest moments of their lives."}
          </p>
          <div style={{ margin: "0 0 34px" }}>
            <DoylesCrests tone="deep" size={76} align="start" />
          </div>
          <a href={url("doyles")} style={{ fontSize: "16px", fontWeight: "600", color: "#FFFFFF", textDecoration: "none", borderBottom: "1px solid #A9C9DB", paddingBottom: "3px" }}>
            {"What Doyle's recognition means for you →"}
          </a>
        </div>
        <ol data-reveal="true" aria-label="Doyle's Guide recognition by year" style={{ listStyle: "none", margin: "0", padding: "0", minWidth: "0", borderBottom: "1px solid rgba(195,208,220,0.22)" }}>
          <li style={{ display: "grid", gridTemplateColumns: "88px minmax(0,1fr)", gap: "24px", padding: "24px 0", borderTop: "1px solid rgba(195,208,220,0.22)" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "30px", color: "#FFFFFF", lineHeight: "1" }}>
              {"2027"}
            </span>
            <div>
              <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#C3D0DC", marginBottom: "8px" }}>
                {"Tash Nolan"}
              </div>
              <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#E3E9EE" }}>
                <span style={{ color: "#A9C9DB", fontWeight: "600" }}>
                  {"Leading"}
                </span>
                {" · Family & Divorce Lawyers, Sydney"}
              </div>
              <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#E3E9EE" }}>
                <span style={{ color: "#A9C9DB", fontWeight: "600" }}>
                  {"Recommended"}
                </span>
                {" · Parenting & Children's Matters Lawyers, NSW"}
              </div>
              <div style={{ marginTop: "10px", fontSize: "15px", color: "#C3D0DC" }}>
                {"The firm · "}
                <span style={{ color: "#E3E9EE" }}>
                  {"Recommended Family & Divorce Law Firm, Sydney"}
                </span>
              </div>
            </div>
          </li>
          <li style={{ display: "grid", gridTemplateColumns: "88px minmax(0,1fr)", gap: "24px", padding: "24px 0", borderTop: "1px solid rgba(195,208,220,0.22)" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "30px", color: "#FFFFFF", lineHeight: "1" }}>
              {"2026"}
            </span>
            <div>
              <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#C3D0DC", marginBottom: "8px" }}>
                {"Tash Nolan"}
              </div>
              <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#E3E9EE" }}>
                <span style={{ color: "#A9C9DB", fontWeight: "600" }}>
                  {"Recommended"}
                </span>
                {" · Family & Divorce Lawyers, Sydney"}
              </div>
              <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#E3E9EE" }}>
                <span style={{ color: "#A9C9DB", fontWeight: "600" }}>
                  {"Leading"}
                </span>
                {" · Parenting & Children's Matters Lawyers, NSW"}
              </div>
              <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#E3E9EE" }}>
                <span style={{ color: "#A9C9DB", fontWeight: "600" }}>
                  {"Recommended"}
                </span>
                {" · High-Value & Complex Property Matters Lawyers, NSW"}
              </div>
              <div style={{ marginTop: "10px", fontSize: "15px", color: "#C3D0DC" }}>
                {"The firm · "}
                <span style={{ color: "#E3E9EE" }}>
                  {"Recommended Family & Divorce Law Firm, Sydney"}
                </span>
              </div>
            </div>
          </li>
          <li style={{ display: "grid", gridTemplateColumns: "88px minmax(0,1fr)", gap: "24px", padding: "24px 0", borderTop: "1px solid rgba(195,208,220,0.22)" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "30px", color: "#FFFFFF", lineHeight: "1" }}>
              {"2025"}
            </span>
            <div>
              <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#C3D0DC", marginBottom: "8px" }}>
                {"Tash Nolan"}
              </div>
              <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#E3E9EE" }}>
                <span style={{ color: "#A9C9DB", fontWeight: "600" }}>
                  {"Leading"}
                </span>
                {" · Family & Divorce Lawyers, Sydney"}
              </div>
              <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#E3E9EE" }}>
                <span style={{ color: "#A9C9DB", fontWeight: "600" }}>
                  {"Leading"}
                </span>
                {" · Parenting & Children's Matters Lawyers, NSW"}
              </div>
              <div style={{ marginTop: "10px", fontSize: "15px", color: "#C3D0DC" }}>
                {"The firm · "}
                <span style={{ color: "#E3E9EE" }}>
                  {"Recommended Family & Divorce Law Firm, Sydney"}
                </span>
              </div>
            </div>
          </li>
          <li style={{ display: "grid", gridTemplateColumns: "88px minmax(0,1fr)", gap: "24px", padding: "24px 0", borderTop: "1px solid rgba(195,208,220,0.22)" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "30px", color: "#FFFFFF", lineHeight: "1" }}>
              {"2024"}
            </span>
            <div>
              <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#C3D0DC", marginBottom: "8px" }}>
                {"Tash Nolan"}
              </div>
              <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#E3E9EE" }}>
                <span style={{ color: "#A9C9DB", fontWeight: "600" }}>
                  {"Recommended"}
                </span>
                {" · Family & Divorce Lawyers, Sydney"}
              </div>
              <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#E3E9EE" }}>
                <span style={{ color: "#A9C9DB", fontWeight: "600" }}>
                  {"Recommended"}
                </span>
                {" · Parenting & Children's Matters Lawyers, NSW"}
              </div>
              <div style={{ marginTop: "10px", fontSize: "15px", color: "#C3D0DC" }}>
                {"The firm · "}
                <span style={{ color: "#E3E9EE" }}>
                  {"Recommended Family & Divorce Law Firm, Sydney"}
                </span>
              </div>
            </div>
          </li>
          <li style={{ display: "grid", gridTemplateColumns: "88px minmax(0,1fr)", gap: "24px", padding: "24px 0", borderTop: "1px solid rgba(195,208,220,0.22)" }}>
            <span style={{ fontFamily: "var(--font-serif)", fontSize: "30px", color: "#FFFFFF", lineHeight: "1" }}>
              {"2023"}
            </span>
            <div>
              <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#C3D0DC", marginBottom: "8px" }}>
                {"Tash Nolan"}
              </div>
              <div style={{ fontSize: "15px", lineHeight: "1.55", color: "#E3E9EE" }}>
                <span style={{ color: "#A9C9DB", fontWeight: "600" }}>
                  {"Recommended"}
                </span>
                {" · Family & Divorce Lawyers, Sydney"}
              </div>
            </div>
          </li>
        </ol>
      </div>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px 64px" }}>
        <ReviewNote>{"TEMPLATE · DESIGN.md §5 puts Recognition on deep navy; the page's other deep section is the consultation band, several sections further down. Rankings are Tash's list of 13 Dec, as on the homepage, with en dashes in category names written as commas."}</ReviewNote>
      </div>
    </section>

    {/* ── Led by Tash Nolan ── */}
    <section id="people" data-screen-label="Led by Tash Nolan" data-section="true" style={{ background: "#F8F6F2", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "48px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"The people you would work with"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0", maxWidth: "24ch", textWrap: "pretty" }}>
            {"Led by Tash Nolan, Principal"}
          </h2>
        </div>
        <div data-person="true" data-reveal="true" style={{ display: "grid", gridTemplateColumns: "148px minmax(0,1fr)", gap: "32px", alignItems: "start", maxWidth: "860px", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "34px" }}>
          <img src="/images/tash-nolan-principal-of-nolan-family-law-and-med-3796f8af.webp" width={450} height={450} alt="Tash Nolan, Principal of Nolan Family Law and Mediation" loading="lazy" style={{ display: "block", width: "148px", height: "148px", borderRadius: "3px", objectFit: "cover", objectPosition: "50% 15%", background: "#DCE9F0" }} decoding="async" />
          <div style={{ minWidth: "0" }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "28px", lineHeight: "1.25", color: "#1A2E40", margin: "0 0 6px" }}>
              {"Tash Nolan"}
            </h3>
            <div style={{ fontSize: "15px", fontWeight: "600", color: "#3A6D8C", marginBottom: "18px" }}>
              {"Principal & Director · Sydney"}
            </div>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", textWrap: "pretty", margin: "0", marginBottom: "14px" }}>
              {"Tash leads the firm on a simple belief: people going through separation deserve clear advice, honest expectations and someone genuinely in their corner. She holds a Master of Applied Law (Family Law), is a Nationally Accredited Mediator, and acts in parenting matters, property settlements and complex financial cases."}
            </p>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "0", maxWidth: "62ch", textWrap: "pretty" }}>
              {"She has been recognised in Doyle's Guide every year since 2023, and in 2027 as a Leading Family & Divorce Lawyer in Sydney. "}
              <a href={url("profile:tash-nolan")} style={{ fontWeight: "600" }}>
                {"Read Tash's profile"}
              </a>
              {"."}
            </p>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: "20px", marginTop: "20px" }}>
          <div data-reveal="true" style={{ display: "grid", gridTemplateColumns: "72px minmax(0,1fr)", gap: "22px", alignItems: "start", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "24px" }}>
            <img src="/images/jessica-swain-partner-508fd792.webp" width={160} height={160} alt="Jessica Swain, Partner" loading="lazy" style={{ display: "block", width: "72px", height: "72px", borderRadius: "3px", objectFit: "cover", objectPosition: "50% 15%", background: "#DCE9F0" }} decoding="async" />
            <div style={{ minWidth: "0" }}>
              <a href={url("profile:jessica-swain")} style={{ fontFamily: "var(--font-serif)", fontSize: "21px", color: "#1A2E40", textDecoration: "none" }}>
                {"Jessica Swain"}
              </a>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#3A6D8C", margin: "4px 0 10px" }}>
                {"Partner · Sydney"}
              </div>
              <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#2C3E50", margin: "0" }}>
                {"A family lawyer with a background in psychology, acting in complex property and parenting matters."}
              </p>
            </div>
          </div>
          <div data-reveal="true" style={{ display: "grid", gridTemplateColumns: "72px minmax(0,1fr)", gap: "22px", alignItems: "start", background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "24px" }}>
            <img src="/images/anastasia-simes-partner-4810220a.webp" width={450} height={450} alt="Anastasia Simes, Partner" loading="lazy" style={{ display: "block", width: "72px", height: "72px", borderRadius: "3px", objectFit: "cover", objectPosition: "50% 15%", background: "#DCE9F0" }} decoding="async" />
            <div style={{ minWidth: "0" }}>
              <a href={url("profile:anastasia-simes")} style={{ fontFamily: "var(--font-serif)", fontSize: "21px", color: "#1A2E40", textDecoration: "none" }}>
                {"Anastasia Simes"}
              </a>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#3A6D8C", margin: "4px 0 10px" }}>
                {"Partner · Melbourne"}
              </div>
              <p style={{ fontSize: "15px", lineHeight: "1.6", color: "#2C3E50", margin: "0" }}>
                {"Leads our Melbourne office on Bourke Street, advising Victorian families on parenting, property and financial agreements."}
              </p>
            </div>
          </div>
        </div>
        <p data-reveal="true" style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", margin: "32px 0 0" }}>
          <a href={url("team")} style={{ fontWeight: "600" }}>
            {"Meet everyone at the firm →"}
          </a>
        </p>
        <ReviewNote>{"TASH · Please check two lines: \"Tash leads the firm on a simple belief\" (founding the firm left out until confirmed) and Anastasia's summary, which is new. Degree, accreditation and Jessica's summary are as on the Sydney hub. House rules D-02 and D-05 checked."}</ReviewNote>
      </div>
    </section>

    {/* ── Our offices ── */}
    <section id="offices" data-screen-label="Our offices" data-section="true" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "48px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"Where to find us"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0", maxWidth: "24ch", textWrap: "pretty" }}>
            {"Two offices, one way of working"}
          </h2>
          <p style={{ fontSize: "19px", lineHeight: "1.65", color: "#3F5060", margin: "22px 0 0", maxWidth: "56ch", textWrap: "pretty" }}>
            {"Meet us in person in the Sydney or Melbourne CBD, or by phone or video wherever you are. Families in both states get the same calm, plain advice."}
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "24px" }}>
          <div data-reveal="true" style={{ background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden" }}>
            <div data-clip="true" style={{ aspectRatio: "16 / 9", overflow: "hidden", background: "#E8E4DC" }}>
              <img src="/images/the-entrance-to-25-bligh-street-sydney-home-of-o-97f4b628.webp" width={768} height={512} alt={`The entrance to ${offices.sydney.streetShort}, Sydney, home of our Sydney office`} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} decoding="async" />
            </div>
            <div style={{ padding: "30px 34px 34px" }}>
              <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "10px" }}>
                {"Sydney"}
              </div>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: "26px", color: "#1A2E40", marginBottom: "10px" }}>
                {offices.sydney.phoneDisplay}
              </div>
              <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2C3E50", margin: "0 0 18px" }}>
                {offices.sydney.addressDisplay}
                <br />
                {"In person, by phone or by video"}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                <PhoneLink office="sydney" location="body" position="body" style={{ fontWeight: "600", fontSize: "15px" }}>
                  {"Call Sydney"}
                </PhoneLink>
                <a href={offices.sydney.mapUrl} style={{ fontWeight: "600", fontSize: "15px" }}>
                  {"Get directions →"}
                </a>
              </div>
            </div>
          </div>
          <div data-reveal="true" style={{ background: "#F8F6F2", border: "1px solid #E8E4DC", borderRadius: "3px", overflow: "hidden" }}>
            <div data-clip="true" style={{ aspectRatio: "16 / 9", overflow: "hidden", background: "#E8E4DC" }}>
              <img src="/images/the-entrance-to-385-bourke-street-melbourne-home-b280be96.webp" width={640} height={427} alt={`The entrance to ${offices.melbourne.streetShort}, Melbourne, home of our Melbourne office`} loading="lazy" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} decoding="async" />
            </div>
            <div style={{ padding: "30px 34px 34px" }}>
              <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "10px" }}>
                {"Melbourne"}
              </div>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: "26px", color: "#1A2E40", marginBottom: "10px" }}>
                {offices.melbourne.phoneDisplay}
              </div>
              <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2C3E50", margin: "0 0 18px" }}>
                {offices.melbourne.addressDisplay}
                <br />
                {"In person, by phone or by video"}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                <PhoneLink office="melbourne" location="body" position="body" style={{ fontWeight: "600", fontSize: "15px" }}>
                  {"Call Melbourne"}
                </PhoneLink>
                <a href={offices.melbourne.mapUrl} style={{ fontWeight: "600", fontSize: "15px" }}>
                  {"Get directions →"}
                </a>
              </div>
            </div>
          </div>
        </div>
        <ReviewNote>{"BUILD · Addresses, phones and map links come from offices.ts only. The Melbourne level stays off until Q-4 is settled against the Google Business Profile. \"Get directions\" uses each office's mapUrl."}</ReviewNote>
      </div>
    </section>

    {/* ── Accreditations ── */}
    <section data-screen-label="Accreditations" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC", borderBottom: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "56px 24px" }}>
        <div data-reveal="true" style={{ textAlign: "center", fontSize: "13px", fontWeight: "600", letterSpacing: "0.14em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "32px" }}>
          {"Recognised and accredited"}
        </div>
        <div data-badge-grid="true" style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0,1fr))", alignItems: "center", gap: "32px 32px", maxWidth: "1100px", margin: "0 auto" }}>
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
        <div style={{ textAlign: "center" }}>
          <ReviewNote>{"TEMPLATE · The same six badges as the Sydney hub. Law Institute of Victoria joins only once Chad confirms membership (Q-16)."}</ReviewNote>
        </div>
      </div>
    </section>

    {/* ── How we can help ── */}
    <section id="help" data-screen-label="How we can help" data-section="true" style={{ background: "#F8F6F2", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "48px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"How we can help"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0", maxWidth: "24ch", textWrap: "pretty" }}>
            {"What we help families with"}
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: "20px" }}>
          <div data-reveal="true" style={{ background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "28px" }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 12px" }}>
              {"Parenting & children"}
            </h3>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0 0 18px" }}>
              {"Arrangements that put your children's wellbeing and stability first."}
            </p>
            <a href={url("sydneyChildCustody")} style={{ fontSize: "15px", fontWeight: "600" }}>
              {"Sydney"}
            </a>
            {" · "}
            <a href={url("melbourneChildCustody")} style={{ fontSize: "15px", fontWeight: "600" }}>
              {"Melbourne"}
            </a>
          </div>
          <div data-reveal="true" style={{ background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "28px" }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 12px" }}>
              {"Property & finances"}
            </h3>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0 0 18px" }}>
              {"Dividing property, superannuation and complex financial interests fairly."}
            </p>
            <a href={url("sydneyProperty")} style={{ fontSize: "15px", fontWeight: "600" }}>
              {"Sydney"}
            </a>
            {" · "}
            <a href={url("melbourneProperty")} style={{ fontSize: "15px", fontWeight: "600" }}>
              {"Melbourne"}
            </a>
          </div>
          <div data-reveal="true" style={{ background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "28px" }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 12px" }}>
              {"Separation & divorce"}
            </h3>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0 0 18px" }}>
              {"Clear guidance on your rights, the divorce process and what comes next."}
            </p>
            <a href={url("sydneyHub")} style={{ fontSize: "15px", fontWeight: "600" }}>
              {"Sydney"}
            </a>
            {" · "}
            <a href={url("melbourneHub")} style={{ fontSize: "15px", fontWeight: "600" }}>
              {"Melbourne"}
            </a>
          </div>
          <div data-reveal="true" style={{ background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "28px" }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 12px" }}>
              {"Financial agreements"}
            </h3>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0 0 18px" }}>
              {"Prenuptial and binding financial agreements that protect what matters."}
            </p>
            <a href={url("sydneyPrenups")} style={{ fontSize: "15px", fontWeight: "600" }}>
              {"Sydney"}
            </a>
            {" · "}
            <a href={url("melbournePrenups")} style={{ fontSize: "15px", fontWeight: "600" }}>
              {"Melbourne"}
            </a>
          </div>
          <div data-reveal="true" style={{ background: "#FEFDFB", border: "1px solid #E8E4DC", borderRadius: "3px", padding: "28px" }}>
            <h3 style={{ fontFamily: "var(--font-serif)", fontWeight: "500", fontSize: "24px", lineHeight: "1.3", color: "#1A2E40", margin: "0 0 12px" }}>
              {"Mediation"}
            </h3>
            <p style={{ fontSize: "16px", lineHeight: "1.65", color: "#2C3E50", margin: "0 0 18px" }}>
              {"Reaching agreement with the help of accredited family law mediators."}
            </p>
            <a href={url("sydneyMediation")} style={{ fontSize: "15px", fontWeight: "600" }}>
              {"Sydney"}
            </a>
          </div>
        </div>
        <ReviewNote>{"BUILD · Links from routes.ts (url()). Mediation has no Melbourne link while Melbourne mediation is paused (Tash, 13 Dec). Cards are Paper-on-Bone here; swap the section to Paper if two Bone sections end up adjacent after the accreditation strip."}</ReviewNote>
      </div>
    </section>

    {/* ── FAQ ── */}
    <section id="faq" data-screen-label="FAQ" data-section="true" style={{ background: "#FEFDFB", borderTop: "1px solid #E8E4DC" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "120px 24px" }}>
        <div data-reveal="true" style={{ marginBottom: "48px", maxWidth: "760px" }}>
          <div style={{ fontSize: "13px", fontWeight: "600", letterSpacing: "0.16em", textTransform: "uppercase", color: "#3A6D8C", marginBottom: "18px" }}>
            {"Questions people ask us"}
          </div>
          <h2 style={{ fontFamily: "var(--font-serif)", fontWeight: "400", fontSize: "clamp(30px, 4vw, 44px)", lineHeight: "1.18", color: "#1A2E40", margin: "0", maxWidth: "24ch", textWrap: "pretty" }}>
            {"Getting to know us"}
          </h2>
        </div>
        <div style={{ maxWidth: "860px", borderTop: "1px solid #E8E4DC" }}>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Where are your offices?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", textWrap: "pretty", margin: "0 0 24px" }}>
              {`Our Sydney office is at ${offices.sydney.addressDisplay}, and our Melbourne office is at ${offices.melbourne.addressDisplay}. We also meet clients by phone and video, so you do not need to live in either city to work with us.`}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Will my matter end up in court?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", textWrap: "pretty", margin: "0 0 24px" }}>
              {"Not necessarily. Many family law matters are resolved through negotiation or mediation, and we work towards agreement first wherever it is safe. If court is needed, we will explain what is involved and represent you through it."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"Who will look after my matter?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", textWrap: "pretty", margin: "0 0 24px" }}>
              {"You will work with one of our family lawyers, supported by the wider team, and you will know who to call with questions. Our Principal, Tash Nolan, oversees the firm's work in both offices."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"How much will it cost?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", textWrap: "pretty", margin: "0 0 24px" }}>
              {"It depends on what your matter needs, so we do not publish a price list. From your first consultation we explain how our fees are calculated and, once we understand the scope of your matter, provide a written estimate. "}
              <a href={url("fees")} style={{ fontWeight: "600" }}>
                {"Read about our fees"}
              </a>
              {"."}
            </p>
          </details>
          <details data-reveal="true" style={{ borderBottom: "1px solid #E8E4DC" }}>
            <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", padding: "24px 0", fontSize: "18px", fontWeight: "600", color: "#1A2E40" }}>
              {"What does Doyle's Guide recognition mean?"}
              <span data-faq-plus="true" aria-hidden="true" style={{ flex: "none", fontSize: "22px", color: "#3A6D8C", transition: "transform 200ms cubic-bezier(0.23,1,0.32,1)" }}>
                {"+"}
              </span>
            </summary>
            <p style={{ fontSize: "17px", lineHeight: "1.7", color: "#2C3E50", maxWidth: "62ch", textWrap: "pretty", margin: "0 0 24px" }}>
              {"Doyle's Guide is an independent ranking of Australian lawyers based on peer recommendations from barristers, judges and other lawyers. Firms cannot pay to be included. Our firm and our Principal have been recognised every year since 2023."}
            </p>
          </details>
        </div>
        <ReviewNote>{"The costs answer uses Tash's Fees page wording (13 Dec). FAQPage schema from these five questions."}</ReviewNote>
      </div>
    </section>
    <CtaBand office="sydney" bothOffices heading="Start with a confidential conversation." lede="You do not need to have everything worked out before you call. Tell us a little about your situation and we will explain your options, in New South Wales or Victoria, and what each would involve." />
    </>
  );
}
