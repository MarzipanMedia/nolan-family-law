# Melbourne property settlement page: copy draft v1, laid out against the Melbourne service page template

**3 December 2026 · First draft for Ben's approval · Legal review by Tash before launch**

Template: DESIGN.md §8 inner-page template, forked from `prenuptial-agreements-melbourne.html` (approved 22 Nov, D-55). `child-custody-melbourne.html` had not been exported on 3 Dec, so the prenup page is the fork. Header with the Melbourne phone strip and Melbourne service links, "Also in Sydney" as the city switch (D-30, D-49). Accreditations, Anastasia lead card, mid-page prompt (`MidPrompt`), consultation band (`CtaBand`) and form as on the Melbourne prenup page. Three components borrowed from `property-settlement-sydney.html` with new words: the comparison table (`#consent-vs-bfa`), the numbered step list (in `#court`) and the rooms image slot (now Bourke Street). No new components.

| Item | Value |
|---|---|
| URL | `/melbourne/property-settlement/` (routes file, `melbourneProperty`). 301 from `/melbourne-family-law/property-settlement-melbourne/` (WP 15915), already in `REDIRECT-MAP.csv` option B; safety-net row for the prototype path unchanged |
| Canonical | `https://www.nolanlawyers.com.au/melbourne/property-settlement/` (self-referential) |
| Title tag | `Property Settlement Lawyers Melbourne \| Consent Orders \| Nolan` (62 characters, Ben 3 Dec) |
| Meta description | `Separated and unsure what happens to the house, super and debts? Time limits run, and informal deals don't bind. Our Melbourne team helps you settle it.` (PAS, 152 characters) |
| H1 | `Property settlement lawyers in Melbourne` |
| Author / reviewer | Anastasia Simes, Partner (author) · Tash Nolan, Principal (`reviewedBy`) (Ben, 3 Dec) |
| Hub change | The hub's "Dividing property and assets" routing card text becomes "Property settlement lawyers in Melbourne" (was "Property settlement, superannuation and debts in Victoria"). The inline link in the hub's `#property` section ("Melbourne property settlement") is unchanged (Ben, 3 Dec) |
| Sydney twin | Reached only through the header city switch (D-49). No body link |

**Section map (`data-screen-label` → anchor id):** Navigation (Melbourne, "Also in Sydney") · Hero · Breadcrumb and byline · Quick answer (`#quick-answer`) · Accreditations · Where are you starting from (`#help`) · Guide wrapper with sticky "On this page" · What it covers (`#what`) · Time limits (`#timelimits`) · How it is decided (`#divide`) · Making it final (`#consent-vs-bfa`) · Superannuation (`#super`) · The home and Victorian land (`#home`) · Mid-page prompt · Family violence (`#safety`) · De facto couples (`#defacto`) · Wills and nominations (`#wills`) · Before court (`#before-court`) · Court in Melbourne (`#court`) · Property in two states (`#two-states`) · How we help (`#how`) · Your Melbourne lawyer · Bourke Street image · Related reading · FAQ (`#faq`) · Consultation CTA (`#book`) · Trust ribbon · Footer.

`#consent-vs-bfa` is kept as an anchor to match the Sydney page (a possible redirect target under Q-3).

Yellow review notes (`showReviewNotes`) carry every LEGAL REVIEW and CHECK below, as on the prenup page.

---

## [Navigation]

As `prenuptial-agreements-melbourne.html`: phone strip leads with Melbourne (03) 9088 8889, Sydney second. Melbourne service links in the header and mobile menu, "Dividing property and assets" marked current. City switch "Also in Sydney" goes to `/sydney/property-settlement/`. No quick exit (D-07).

## [Hero]

**Eyebrow:** Melbourne · Property and finances

**H1:** Property settlement lawyers in Melbourne

**Sub-heading:** Clear advice on dividing a home, super and debts after separating in Victoria.

**Lede (PAS):**
Once a relationship ends, the money questions rarely wait their turn. Can I stay in the house? What happens to my super, or to the mortgage in both our names? Is the inheritance from my mother still mine?

Leaving those questions open carries its own risk. Deadlines keep running from the day a divorce takes effect or a de facto relationship ends, and an arrangement made over the kitchen table binds neither of you, however fair it felt at the time.

Our Melbourne office helps Victorians work out what is in the pool, reach a fair division, and record it in a form that lasts: consent orders or a financial agreement, with court kept for the cases that truly need it.

**Buttons:** [Talk to us] (primary, to `#book` with topic Property, `data-cta-position="hero"`) · [(03) 9088 8889] (PhoneLink, `click_location=body`, `data-cta-position="hero"`)

**Image:** Anastasia's portrait with name card, as on the hub, the prenup page and the child custody draft (`melbourne-assets/anastasia-simes-hub-live.png`, the same file, not a copy) (Ben, 3 Dec, following D-65).

**Fact strip (three cells):** Married and de facto couples · Agreement first, court if needed · Bourke Street or by video

## [Breadcrumb and byline]

Home / Melbourne / Property settlement
Written with Anastasia Simes, Partner · Reviewed by Tash Nolan, Principal · Updated December 2026

## [Quick answer] `#quick-answer`

**Quick answer:** Separating couples in Victoria divide their property under the federal Family Law Act 1975, whether they were married or in a de facto relationship that ended on or after 1 March 2009. Everything either of you owns or owes goes into the picture, including superannuation. There is no automatic 50/50 split: since 10 June 2025 the Act sets out what the court weighs, including contributions, each person's future circumstances, the economic effect of family violence and any wasted assets. Married couples generally have 12 months from when a divorce order takes effect to apply to the court, and de facto couples two years from separation. Most settle by agreement and make it binding with consent orders or a financial agreement.

> LEGAL REVIEW (Tash): the whole box, especially the 1 March 2009 date, the 10 June 2025 summary and both time limits.

## [Accreditations]

The Melbourne hub's four badges: Doyle's, Law Council of Australia, Family Law Section, AACP. The Law Institute of Victoria logo stays off until Q-16 is answered (D-53).

## [Where are you starting from?] `#help`

**H2:** Where are you starting from?

**Intro:** Choose the situation closest to yours. Each card opens the part of the guide written for it.

Six routing cards, same component as the prenup page:

1. **We have agreed, and want it settled properly** · Consent orders or a financial agreement. → `#consent-vs-bfa`
2. **I am not sure what I am entitled to** · What goes in the pool, and how it is weighed. → `#divide`
3. **I am worried about a deadline** · The 12 month and two year limits. → `#timelimits`
4. **The house is the big question** · Staying, selling or transferring a Victorian title. → `#home`
5. **There has been violence or control** · How it bears on property, and where to find support. If you are in danger now, call 000. → `#safety`
6. **We were never married** · De facto property rights in Victoria. → `#defacto`

> CHECK (Ben): card 5 names 000 only, matching the child custody card. Support services sit in `#safety`.

---

## [Guide, with sticky "On this page"]

**On this page:** What it covers · Time limits · How it is decided · Making it final · Superannuation · The home · Family violence · De facto couples · Wills · Before court · Court in Melbourne · Two states · How we help · Questions

### What does a property settlement cover in Victoria? `#what`

A property settlement is the formal division of what a separating couple owns and owes. In Victoria it happens under the same federal law as in every other state, so a Melbourne couple and a Brisbane couple start from the same rules. What differs is the Victorian machinery around it: the land titles office, the State Revenue Office, the Magistrates' Court and the Victorian services that support people leaving unsafe relationships. This page covers both.

The pool is wide. It takes in the home and any other real estate, savings, shares, businesses, interests in trusts, cars, superannuation and the debts against all of them, whoever's name they sit in and whenever they were acquired. Something owned before the relationship, or received as a gift or inheritance, is still part of the picture, although how much weight it carries depends on the facts.

Separation and divorce are separate processes. You can settle your property months before a divorce, or without ever divorcing, and a divorce on its own divides nothing. Our page on [family law in Melbourne] explains separation and divorce in Victoria, and this page goes further into the money.

**In short:** Property settlement in Victoria follows the federal Family Law Act. The pool includes everything either of you owns or owes, super included, and it is a separate process from divorce.

> LEGAL REVIEW (Tash): "whenever they were acquired", and the treatment of pre-relationship assets, gifts and inheritances in summary form.

### How long do I have to apply? `#timelimits`

Two clocks matter. If you were married, you generally have **12 months from the day your divorce order takes effect** to apply to the court for property orders or spousal maintenance. If you were in a de facto relationship, the limit is **two years from the day the relationship ended**.

Consent orders count as an application, so they need to be filed within the same window. A financial agreement is not caught by these limits in the same way, but it still needs to be signed properly, and leaving it late makes any dispute harder.

If a deadline passes, you need the court's permission to apply out of time. That is not a formality. The court generally needs to be satisfied that real hardship would follow if permission were refused, and nobody can promise it will be given. The safer course is to start well before either date.

The clocks also explain why the date you separated matters so much, especially for de facto couples. People can be separated while still living under one roof, and if the date is ever disputed, records such as changed bank arrangements, separate sleeping arrangements and what you told family become evidence.

**In short:** 12 months from a divorce order taking effect, or two years from the end of a de facto relationship. After that you need the court's permission, which is never guaranteed.

> LEGAL REVIEW (Tash): sections 44(3) and 44(5), leave out of time and the hardship test (section 44(4) and (6)), the statement that consent orders must be filed within time, and the sentence about financial agreements and the limits.

### How is property divided under the 2025 changes? `#divide`

There is no formula and no presumption of equal shares. Since 10 June 2025, the Family Law Act has set out the matters a court must consider in a single place (section 79 for married couples, section 90SM for de facto couples), replacing the older approach that many websites still describe.

In practice the court works out what the property and the debts are, then looks back at what each of you contributed and forward at your circumstances, and asks whether the result is just and equitable. Contributions are both financial and non-financial: wages and savings count, and so do caring for children and running the household. Looking forward, the court considers matters such as age, health, earning capacity and who will be providing a home for the children.

The 2025 changes made several things explicit that were previously argued case by case:

| What the Act now names | What it means in plain terms |
|---|---|
| The economic effect of family violence | Where violence or control made it harder for someone to contribute, or affects their future, the court can take that into account |
| Wastage | Money or property one person ran down deliberately or recklessly, for example through gambling, can be weighed against them |
| Liabilities | Debts are part of the assessment from the start, not an afterthought |
| Housing the children | The need to provide a home for children under 18 is a listed consideration |
| Companion animals | Pets are dealt with separately from other property. If you cannot agree, the court can decide who keeps a pet, considering matters such as who has cared for it |

The court does not have to follow a fixed sequence of steps, and the outcome rests on the particular facts. A long relationship where both people contributed in different ways often ends close to equal. A short one, or one where most of the wealth came from one side, often does not.

**In short:** No automatic 50/50. The court weighs what each of you contributed and your future circumstances. Since June 2025 it also expressly considers family violence, wasted assets, debts, housing the children and pets.

> LEGAL REVIEW (Tash): the restructured section 79 and section 90SM; the five rows of the table (section 79(5) and the companion animal provisions in section 79(6) and (7)); "no fixed sequence of steps"; and the last paragraph, which generalises about outcomes.

### How do we make an agreement final? `#consent-vs-bfa`

An agreement you reach between yourselves, by email or over a coffee, is not binding. Either of you can change your mind, and either of you can still make a claim within the time limits, including against property bought or received after you thought it was settled. There are two ways to make it final.

**Consent orders** turn your agreement into orders of the Federal Circuit and Family Court of Australia. You both sign an application and the proposed orders, and they are filed with the court. A registrar reads them to check the division is just and equitable, and that the paperwork works. Nobody has to attend a hearing. Once made, the orders bind you both and the court can enforce them.

**A financial agreement** is a private contract under the Family Law Act, made after separation: section 90C or 90D for married couples, depending on whether a divorce has happened, and section 90UD for de facto couples. It does not go to the court for approval, but it is only binding if strict requirements are met, including independent legal advice for each of you, certified by your lawyers.

| | Consent orders | Financial agreement after separation |
|---|---|---|
| What it is | Orders made by the court, based on your agreement | A private contract under the Family Law Act |
| Independent check of fairness | Yes, by a registrar | No. Each person must have independent legal advice instead |
| Who sees it | The court and the parties. Not published | Only the parties and their lawyers |
| When it takes effect | When the court makes the orders | When the last person signs, if the requirements are met |
| How it can be undone | Only on limited grounds, such as fraud, duress or a miscarriage of justice | On grounds set out in the Act, including fraud, non-disclosure and some technical defects |
| Often suits | Most separating couples who have agreed | Couples who want privacy, or terms orders cannot easily cover |

For most Melbourne couples, consent orders give certainty with an independent check built in. A financial agreement can suit some situations well, but it leaves less room for error. We explain both and help you choose; the decision is always yours.

If you are thinking about an agreement before or during a relationship rather than after it ends, our page on [prenups and binding financial agreements in Melbourne] covers that.

**In short:** Informal agreements are not binding. Consent orders are your agreement made into court orders without a hearing; a financial agreement is a private contract with strict rules. Both are final once properly done.

> LEGAL REVIEW (Tash): the section numbers (90C, 90D, 90UD); the registrar's role; "not published" for consent orders; when each takes effect; the setting-aside grounds in summary (section 79A and section 90K, and their de facto equivalents); and whether consent orders must be filed within the time limits.

### What happens to superannuation? `#super`

Super is property for these purposes, even though it is held in trust and usually cannot be touched until retirement. It can be divided in three main ways: by a splitting order or a splitting term in a financial agreement, which moves part of one person's balance into an account for the other; by leaving super where it is and adjusting the other assets instead; or, less often, by flagging it so the fund cannot pay it out until the split is settled.

There is no automatic discount for super because it is not available today. Whether a dollar in super is treated differently from a dollar in the bank depends on the circumstances, including your ages and when each of you can access it.

Defined benefit schemes, common among Victorian public servants, police, teachers and some health workers, are valued differently from ordinary accounts, and an actuary's valuation is often needed. The fund must be notified before a splitting order is made, so this step takes planning.

**In short:** Super can be split, left in place with other assets adjusted, or flagged. There is no automatic discount, and defined benefit schemes need special valuation.

> LEGAL REVIEW (Tash): Part VIIIB in summary, the three approaches, the "no automatic discount" statement, the procedural fairness notice to the trustee, and the list of occupations for defined benefit schemes.

### Can I keep the family home, and what happens to the title? `#home`

There is no rule that the home must be sold. Common outcomes are that one person buys out the other's share, the home is sold and the proceeds divided, or one person keeps it as part of a wider division. Which is possible usually turns on whether the person keeping it can refinance the mortgage in their own name.

Once the division is final, a Victorian title is changed by registering a transfer with **Land Use Victoria**. Where the transfer happens because of family law orders, the transfer usually refers to the order. Where there is a financial agreement, it is the supporting document instead.

Land transfer duty, often called stamp duty, may not be payable. The **State Revenue Office** has an exemption for transfers made solely because a marriage or domestic relationship has broken down, where the property passes from one or both of you to one or both of you, a dependent child, or a trustee for them, and nobody else gains an interest. It can cover an investment property or vacant land as well as the home. The State Revenue Office decides each case on the evidence, so the transfer and the supporting documents need to be prepared with that in mind.

Before final orders, who lives in the home is usually worked out by agreement. Where there has been violence, a family violence intervention order can include a condition excluding one person from the home for a time, which is covered in the next part of this guide.

**In short:** The home can be kept, sold or transferred. A Victorian title changes through Land Use Victoria, and the State Revenue Office exempts transfers made solely because of a relationship breakdown, if its conditions are met.

> LEGAL REVIEW (Tash): Duties Act 2000 (Vic) section 44 and its conditions as summarised; whether the exemption needs an order or financial agreement or can apply without one; the Land Use Victoria transfer wording; and "who lives in the home before final orders". No duty figure is given, deliberately (D-02).

## [Mid-page prompt] (`MidPrompt`, `data-cta-position="mid"`)

**Not sure where your situation fits?** A first conversation with our Melbourne team is confidential, and you do not need your figures in order before you call. [Talk to us] · (03) 9088 8889

### What if there has been family violence? `#safety`

If you are in danger now, call 000.

Family violence includes far more than physical harm. Under Victorian law and the Family Law Act it covers threats, coercion and control, and economic abuse: controlling the money, stopping someone from working, or putting debts in their name without real consent. Many people only recognise it for what it was some time after leaving.

It matters to a property settlement. Since June 2025 the Act expressly allows the court to consider the economic effect of family violence, both on what a person was able to contribute and on their circumstances now. Records can help later, such as messages, bank statements and anything showing how money was controlled, but your safety comes before any of it.

Separately, a **family violence intervention order** made by the Magistrates' Court of Victoria can protect you while the family law side is worked out. Police can apply for one, or you can apply yourself. An order can include a condition that excludes the other person from the home, which may decide who stays there in the short term. An intervention order does not divide property, and it sits alongside any family law case rather than replacing it.

The court's usual requirement to try to resolve a financial dispute before filing does not apply where there is family violence or a risk of it, and nobody should feel pressed into a meeting or a mediation that does not feel safe.

**The Orange Door** is a free Victorian service for people experiencing family violence, and you can contact it directly without a referral. If you want to talk to us, we will go at your pace and arrange contact in whatever way feels safe for you. Our guide to [family violence and property settlements in Victoria] goes into more detail.

**In short:** Family violence, including economic abuse, is now an express consideration in dividing property. An intervention order from the Magistrates' Court can protect you, and can affect who stays in the home for now. The Orange Door offers free support.

> LEGAL REVIEW (Tash): the Victorian and federal definitions in summary; the economic-effect consideration; the exclusion condition; the pre-action exemption for family violence (Family Law Rules 2021, rule 4.01 and Schedule 1); and whether to also name Safe Steps and 1800RESPECT. The article link is hidden until imported (D-28, `LiveLink`).
> CHECK (Ben): "we will go at your pace and arrange contact in whatever way feels safe" is a service promise. Confirm with Anastasia.

### Do de facto couples in Victoria have the same rights? `#defacto`

Largely, yes. Victoria referred its powers over de facto financial matters to the Commonwealth, so where a de facto relationship ended on or after 1 March 2009, property and maintenance claims go to the same federal court, under the same principles, as for married couples. Same sex couples are included.

There are extra hurdles. Before the court can make orders, it must be satisfied of at least one of these: the relationship lasted at least two years in total; there is a child of the relationship; one of you made substantial contributions and it would be seriously unjust not to make orders; or the relationship was registered. There is also a link to a participating state or territory, which Victoria and New South Wales both are, through where you lived during the relationship or when it ended.

Registering a relationship on the **Victorian Relationships Register**, kept by Births, Deaths and Marriages Victoria, meets the registration requirement and is strong evidence that the relationship existed. Registration is not required for a claim, and most de facto couples are never registered.

If the relationship ended before 1 March 2009, or does not meet the federal tests, Victorian law may apply instead, and advice is worth getting early. Our guide to [de facto property rights in Victoria] covers the detail.

**In short:** De facto couples who separated after 1 March 2009 are covered by the Family Law Act. One of four gateways must be met, a registered relationship being one, and the two year time limit applies.

> LEGAL REVIEW (Tash): the 1 March 2009 commencement, section 90SB gateways, section 90SK geographic requirement as summarised, the Relationships Act 2008 (Vic) and registration as meeting section 90SB(d), and the sentence on Victorian law for relationships outside the Act. The article link is hidden until imported (D-28).

### Does separating change my will? `#wills`

Not by itself. Under the Wills Act 1997 (Vic), separation has no automatic effect on a will, so a will leaving everything to your former partner still does exactly that until you change it. A divorce order generally revokes gifts to a former spouse and their appointment as executor, but the rest of the will stands, and a divorce can be a year or more away.

Superannuation is outside your will. Most funds pay a death benefit according to a nomination you have made, or at the trustee's discretion, and a separation does not change a binding nomination. That is why most people review their will, their super nominations and any powers of attorney soon after separating, rather than waiting for the settlement to finish.

If you are planning a new relationship, our page on [prenups and binding financial agreements in Melbourne] explains how an agreement and a will can work together.

**In short:** Separation does not change a Victorian will, and divorce changes only part of it. Super death benefits follow your nomination, so review both soon after separating.

> LEGAL REVIEW (Tash): Wills Act 1997 (Vic) sections 13 and 14 as summarised; whether the end of a domestic partnership has any statutory effect in Victoria; the superannuation nomination statement; and powers of attorney. CHECK (Ben): Anastasia happy for the page to mention wills (as on the prenup page).

### What do we need to try before going to court? `#before-court`

The court expects separating couples to make a genuine attempt to settle before filing. For property, that means following the pre-action procedures in the court's rules: inviting the other person to resolve things, exchanging financial information, and trying a form of dispute resolution such as mediation, unless an exemption applies. Each of you then files a certificate saying what you did.

Exemptions include family violence or a risk of it, urgency, such as where property is about to be sold or hidden, and cases where waiting would cause real unfairness. Unlike parenting cases, property cases do not need a section 60I certificate.

Disclosure runs through all of it. You each have a duty to give full and frank disclosure of your finances, from tax returns and bank statements to super and business records, and it continues until the matter is finished. Orders made on an incomplete picture can be set aside later.

Our Melbourne office offers [family law mediation in Melbourne] for property matters, in person at Bourke Street or by video.

**In short:** Before filing, you are expected to try to settle, exchange documents and usually mediate, unless there is family violence or urgency. Full disclosure is required throughout.

> LEGAL REVIEW (Tash): Family Law Rules 2021, rule 4.01 and Schedule 1 as summarised, the Genuine Steps Certificate, the exemptions, and "property cases do not need a section 60I certificate". No Melbourne mediator is named (Q-11), and no section 60I claim is made (D-13).

### What happens if we need the court in Melbourne? `#court`

Most property matters settle, many after proceedings have started. Where one does not, Victorian cases are heard by the Federal Circuit and Family Court of Australia, whose Melbourne registry is in the Owen Dixon Commonwealth Law Courts Building at 305 William Street. There is also a registry in Dandenong.

**What happens first** (the Sydney page's numbered step component, new words)

1. **Filing.** An application is filed with financial statements, the genuine steps certificate and an undertaking about disclosure.
2. **Early events.** A registrar or judge sets a timetable, and the court looks at whether the matter can settle.
3. **Dispute resolution.** Most cases go to a conference or mediation run by or through the court.
4. **Evidence and hearing.** Only if it still does not settle do the parties file evidence for a final hearing, where a judge decides.

Urgent applications can be heard quickly, for example to stop an asset being sold. Our hub's section on [going to court in Melbourne] covers the court in more general terms.

**In short:** Victorian cases go to the Federal Circuit and Family Court in William Street or Dandenong. Most settle along the way, and urgent orders are possible.

> LEGAL REVIEW (Tash): the four steps in summary (Central Practice Direction and the financial proceedings practice direction), the documents filed, and the Dandenong registry. Link: `/melbourne/family-law/#court`.

### What if we own property in both Victoria and New South Wales? `#two-states`

It is more common than people expect: a home in Melbourne and an investment unit in Sydney, or a family farm across the border. The good news is that the Family Law Act covers both states, so one settlement or one set of orders can deal with everything, wherever it is.

The practical work is where the states differ. Each title is transferred through its own state's land registry, and duty is assessed by each state's revenue office under its own rules, so a transfer that is exempt in Victoria needs separate attention in New South Wales. Valuations should be done by valuers who know each market.

Nolan has offices in both cities, so our Melbourne and Sydney lawyers can work on the same matter.

**In short:** One family law settlement can cover property in both states. Transfers and duty are handled separately in each.

> LEGAL REVIEW (Tash): "one set of orders can deal with everything"; separate duty regimes in each state. CHECK (Ben): the last sentence. The Sydney page is reached only through the header city switch (D-49), so there is no link here.

### How do we help Melbourne clients with property? `#how`

We start with where you stand: what is in the pool, what the law is likely to make of your situation, and what each route would involve. From there we gather and check disclosure, arrange valuations where they are needed, and negotiate directly or through mediation. When you reach agreement we draft the consent orders or financial agreement, and we see the settlement through, including transfers, refinancing and super splits.

We aim for agreement first, because it is usually quicker, cheaper and less painful for everyone, and we go to court when that is what it takes. Costs depend on how complex your matter is and how it unfolds, and we explain them clearly at the start. [Talk to us about costs].

**In short:** Advice on where you stand, disclosure and valuations, negotiation or mediation, then a binding agreement and help putting it into effect. Costs are discussed openly from the first conversation.

> CHECK (Ben and Chad): the costs sentence (D-02, no figures).

## [Your Melbourne lawyer] (hub's city lead card plus the slim Principal card)

**H2:** Your Melbourne lawyer

**Anastasia Simes, Partner, Melbourne.** Anastasia leads our Melbourne practice at 385 Bourke Street. She has practised family law for more than a decade and acts for Victorians in property settlements, from early negotiation and consent orders to matters that need the court. Clients value her careful, practical approach to the financial detail and her steadiness when the stakes feel high. [Read Anastasia's profile]

**Slim card:** Tash Nolan, Principal, who reviewed this page. Tash is recognised by Doyle's Guide in Sydney, including for high net-worth and complex financial matters, and Doyle's has recognised the firm every year since 2023.

> CHECK (Ben): Anastasia's property description and "Clients value...". Her live profile says 11 years; the page keeps "more than a decade" (Ben, 3 Dec). Tash's Doyle's listing is worded as Sydney so the page does not imply Melbourne carries it.

## [Bourke Street image] (the Sydney page's rooms image slot)

`public/images/entrance-to-385-bourke-street-melbourne-d25a221d.webp` (already used on the homepage). Alt text: "Entrance to 385 Bourke Street, Melbourne, where Nolan Family Law and Mediation's Melbourne office is located".

> CHECK (Ben): where the photograph came from and whether its licence covers this page. It shows identifiable passers-by. If the licence is unclear, leave the slot out, as on the prenup page.

## [Related reading]

**Related reading:** Family law in Melbourne (`/melbourne/family-law/`) · Family law mediation in Melbourne (`/melbourne/mediation/`) · Child custody and parenting in Melbourne (`/melbourne/child-custody-lawyer/`) · Prenups and binding financial agreements in Melbourne (`/melbourne/prenuptial-agreements/`) · Anastasia's profile. Hidden until imported and corrected (D-28, `liveOnly`): De facto property rights in Victoria · Family violence and property settlements in Victoria. Titles only.

## [FAQ] `#faq` (all 12 in FAQPage schema, read from the visible answers)

**Is property split 50/50 in Victoria?**
No. There is no starting presumption of equal shares. The court looks at what each of you contributed and at your circumstances now and in the future, and the result must be just and equitable. Some settlements end close to equal and many do not.

**How long do I have to apply for a property settlement in Victoria?**
Married couples generally have 12 months from when their divorce order takes effect, and de facto couples two years from separation. After that you need the court's permission, which depends on showing hardship and is not guaranteed.

**Do we need to be divorced before we divide our property?**
No. You can settle your property at any time after separating, and many people finish it well before a divorce. Once a divorce order takes effect, the 12 month time limit starts to run.

**Can we get consent orders in Melbourne without going to court?**
Yes. You file an application and proposed orders with the Federal Circuit and Family Court, and a registrar reviews them without a hearing. If the registrar is satisfied, the orders are made and bind you both.

**Will I pay stamp duty if the house is transferred to me after separating?**
Often not. The State Revenue Office exempts transfers made solely because a marriage or domestic relationship has broken down, if its conditions are met. It assesses each transfer on the documents lodged, so it is worth preparing them with the exemption in mind.

**Does a family violence intervention order affect our property settlement?**
It does not divide property, but it can affect who lives in the home in the short term and how the case is run. Separately, the court can now consider the economic effect of family violence when dividing property.

**Does separating cancel my will in Victoria?**
No. Separation has no automatic effect on a Victorian will. A divorce generally revokes gifts to a former spouse, but the rest of the will stands, so most people update their will and super nominations soon after separating.

**What if my former partner will not disclose their finances?**
Both of you have a continuing duty to disclose. If documents are missing, we can ask for them formally, seek them from banks and other institutions through the court, and ask the court to make orders. Hiding assets can lead to the court adjusting the division.

**Do de facto couples have to register their relationship to make a claim?**
No. Registration on the Victorian Relationships Register is one way to qualify, but a relationship of at least two years, a child together, or substantial contributions where serious injustice would result can also qualify.

**What happens to our pet when we separate?**
Since June 2025 the Family Law Act deals with pets as companion animals. If you cannot agree, the court can decide which of you keeps a pet, considering matters such as who has cared for it and any family violence.

**We own property in Victoria and New South Wales. Do we need two settlements?**
No. One family law settlement or set of orders can deal with property in both states. The transfers and any duty are then handled separately in each state.

**How do your fees work for a property settlement?**
It depends on how complex your matter is and how it unfolds. We discuss costs openly at the start and keep you informed as things progress. Talk to us about costs.

> LEGAL REVIEW (Tash): all 12 answers, especially consent orders, duty, intervention orders, wills, the de facto gateways and companion animals. CHECK (Ben and Chad): the fees answer (D-02).

## [Consultation CTA] `#book`

**H2:** Talk to our Melbourne team about your property.

A first conversation is confidential, and you do not need everything worked out before you call. Visit us at 385 Bourke Street, Melbourne, or meet by video from anywhere in Victoria.
[Book a consultation] · (03) 9088 8889

Same form as the hub and the prenup page. Topic pre-selected to Property. "Where are you up to?" is shown (unlike the prenup page), since its options are about separating. Delivers to the Melbourne team.

## [Trust ribbon] and [Footer]

As the prenup page, including the footer disclaimer: "general information about family law in Victoria".

---

## Schema (JSON-LD)

`WebPage` (author Anastasia `/our-team/anastasia-simes/#person`, `reviewedBy` Tash's existing `@id`, `dateModified`) · `BreadcrumbList` (Home > Melbourne > Property settlement) · `Service` "Property settlement" with `provider` `/melbourne/family-law/#office`, `areaServed` Victoria (`State`), `serviceType` "Family law property settlement", `alternateName` "Consent orders" · `Person` Anastasia by `@id` · `FAQPage` with the 12 questions read from the visible answers (D-47). No `LegalService` node repeated, no `priceRange`, no `alumniOf` (D-53). Office and URLs from the office config and routes file.

## Images

| Use | File | Alt text |
|---|---|---|
| Hero portrait | `melbourne-assets/anastasia-simes-hub-live.png` (the hub's `images.anastasia`) | "Anastasia Simes, Partner, who leads Nolan Family Law and Mediation's Melbourne office" |
| Mid-page prompt, lead card | `public/images/anastasia-simes-partner-who-leads-nolan-family-l-51ac1b30.webp` | "" (mid prompt) · "Anastasia Simes, Partner at Nolan Family Law and Mediation in Melbourne" |
| Principal card | `images.tashSmall` | "Tash Nolan, Principal" |
| Bourke Street (rooms slot) | `public/images/entrance-to-385-bourke-street-melbourne-d25a221d.webp` | As above. Licence to confirm |

No Bligh Street room, and no stock photographs.

## Dropped from the live page (15915) and why

"Hundreds of couples" (unverified); "recognised specialists" and "specialist valuation" (D-05); "$100,000+" and "$1 to 2 million" (D-02); fixed timeframes (4 to 10 weeks, 3 to 6 months, 12 to 24 months, 5 to 20%); the four-step process and section 75(2) (replaced from 10 June 2025); consent orders as a "public record"; "Our Recommendation" (reads as advice); the claim that consent orders are "generally less expensive"; "we are expanding our services to Melbourne". The live page's comparison table, process list and many bullet lists are rewritten as prose or new tables.

## Twin test

Draft v1 against `property-settlement-sydney.html` (main content, review notes excluded, city and state names neutralised, five-word shingles, Jaccard): **1.5%** Jaccard (3.5% of this draft's shingles appear on the Sydney page). Limit 30% (D-51). Rerun with `npm run test:twins` once built.

## Correction to the hand-off

The hand-off gave post-separation financial agreements as "section 90C or 90UC". For married couples it is section 90C (before a divorce) or 90D (after one); for de facto couples after the relationship ends it is section 90UD (90UC covers agreements during the relationship). The draft uses 90C, 90D and 90UD, with a LEGAL REVIEW note.
