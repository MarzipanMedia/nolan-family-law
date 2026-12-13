/**
 * Melbourne hub: /melbourne/family-law/ (D-23, D-32). The first city hub, and the most
 * valuable page that moves at launch. Prototype: export/melbourne-family-law.html.
 * Notes: BUILD-NOTES "Melbourne hub". The copy is the approved copy: change wording only
 * with Ben's sign-off. Copy amends from Tash, 13 Dec 2026 (Gmail "Website feedback: Family
 * Lawyers & Mediation in Melbourne"), applied with Ben's go-ahead.
 */
import type { ReactNode } from 'react';
import { offices } from '@/config/offices';
import { badges, images } from '@/site/images';
import { L, LL, CostsLink } from '@/site/templates/CityHubTemplate';
import type { CityHubConfig } from './types';

const mel = offices.melbourne;
const syd = offices.sydney;

/**
 * The template wraps the quick answer, and each guide body entry, in one <p>, which cannot hold
 * a <p> or <ul>. These keep the HTML valid until the template takes paragraphs and lists itself.
 */
const Para = ({ first, children }: { first?: boolean; children: ReactNode }) => (
  <span style={{ display: 'block', marginTop: first ? '0' : '14px' }}>{children}</span>
);
const Bullets = ({ items }: { items: string[] }) => (
  <span role="list" style={{ display: 'block', margin: '10px 0 0', paddingLeft: '1.3em' }}>
    {items.map((item) => <span key={item} role="listitem" style={{ display: 'list-item', listStyleType: 'disc', marginTop: '6px' }}>{item}</span>)}
  </span>
);

export const melbourne: CityHubConfig = {
  route: 'melbourneHub',
  office: 'melbourne',
  title: 'Family Lawyers & Mediation Melbourne | Nolan Family Law',
  description: 'Separating in Victoria and unsure where to start? Time limits run from separation and divorce. Our Melbourne family lawyers and mediators can help you.',
  dateModified: '2026-12-13',
  cta: 'Talk to our Melbourne team',

  reviewer: 'anastasia',
  employees: ['anastasia'],
  leadPerson: { key: 'anastasia' },
  offers: [
    { name: 'Child custody and parenting arrangements', to: 'melbourneChildCustody' },
    { name: 'Property settlement', to: 'melbourneProperty' },
    { name: 'Family law mediation', to: 'melbourneMediation' },
    { name: 'Prenuptial and binding financial agreements', to: 'melbournePrenups' },
    { name: 'Separation and divorce', to: 'melbourneHub', hash: 'divorce' },
    // The article is planned (D-28): listed once its page exists.
    { name: 'Spousal maintenance', to: 'articleSpousalMaintenanceMelbourne', liveOnly: true },
  ],

  hero: {
    eyebrow: 'Melbourne · Family law and mediation',
    h1: 'Family lawyers and mediation in Melbourne',
    lede: 'When a relationship ends, the questions arrive all at once: the children, the home, the money, and what happens next.',
    paragraphs: [
      'Separation brings significant changes to your life, often accompanied by uncertainty about your children, your financial security and your future. Having the right legal guidance can make a meaningful difference to how you navigate these changes.',
      'At Nolan Family Law & Mediation, our Melbourne family lawyers provide clear, practical and personalised advice across all aspects of family law, including parenting arrangements, property settlements, complex financial matters, divorce and mediation.',
      <>{'Located at '}{mel.streetShort}{' in the Melbourne CBD and led by Partner Anastasia Simes, our Melbourne practice is committed to providing Victorian clients with the expertise, accessibility and personal service of a boutique family law firm.'}</>,
      'We take the time to understand your circumstances, explain your options and develop a considered legal strategy that reflects your priorities. Our focus is on achieving practical and lasting resolutions through negotiation and mediation wherever possible, while providing strong and strategic representation when Court proceedings are necessary.',
      'Whatever stage of separation you are navigating, our Melbourne team is here to help you move forward with clarity and confidence.',
    ],
    portrait: { img: images.anastasia, alt: "Anastasia Simes, Partner, who leads Nolan Family Law and Mediation's Melbourne office", width: '88%', maxWidth: '470px' },
    nameCard: { name: 'Anastasia Simes', role: 'Partner · Melbourne' },
    facts: [
      { title: mel.streetShort, text: 'Melbourne CBD, or by video' },
      { title: 'Mediation in Melbourne', text: 'Agreement before court' },
      { title: "Doyle's Guide", text: 'Recognised every year since 2023' },
    ],
  },
  byline: { prefix: 'Reviewed by', person: 'profile:anastasia-simes', name: 'Anastasia Simes', role: 'Partner', updated: 'December 2026' },
  subheading: 'Family law in Victoria, explained plainly, with a Melbourne team beside you.',
  quickAnswer: {
    question: 'How does family law work in Melbourne?',
    // Tash's copy, 13 Dec: five paragraphs inside the template's one <p> (see Para above).
    answer: (
      <>
        <Para first>Family law in Victoria is primarily governed by the Family Law Act 1975, which addresses divorce, parenting arrangements, property settlements and maintenance for married and eligible de facto couples.</Para>
        <Para>While family law operates under federal legislation, certain matters, including family violence intervention orders, are governed by Victorian law.</Para>
        <Para>Resolving your family law matter does not necessarily mean going to Court. Agreements can often be reached through negotiation, mediation or collaborative family law and formalised to provide legal certainty. Where Court proceedings are necessary, family law matters are generally determined by the Federal Circuit and Family Court of Australia.</Para>
        <Para>It is important to understand your legal rights and obligations early in the separation process, particularly as statutory time limits may apply to financial matters.</Para>
        <Para>{'Our Melbourne family lawyers, based at '}{mel.streetShort}{' in the Melbourne CBD, provide personalised advice and representation to help you navigate separation, protect your interests and work towards a practical resolution that reflects your individual circumstances.'}</Para>
      </>
    ),
  },

  // The NSW-only logos are left off (BUILD-NOTES, Melbourne hub).
  badges: [badges.doyles, badges.lawCouncil, badges.familyLawSection, badges.aacp],
  badgeRowWidth: '860px',

  // Lede and card wording by Tash, 13 Dec (her screenshot), replacing Ben's 3 Dec card text (D-67)
  // and the D-54 prenup card text. Destinations unchanged.
  helpLede: 'Our Melbourne family lawyers are here to help you understand your options, protect what matters to you and navigate the next steps with confidence.',
  routingCards: [
    { title: 'Making arrangements for my children', text: "Considered advice on parenting arrangements that support your children's wellbeing and future.", to: 'melbourneChildCustody' },
    { title: 'Resolving my financial matters', text: 'Understand your financial entitlements and options for property settlement and superannuation division.', to: 'melbourneProperty' },
    { title: 'Reaching an agreement without going to Court', text: 'Explore how negotiation and family law mediation can help you achieve a practical resolution.', to: 'melbourneMediation' },
    { title: 'Navigating separation and divorce', text: 'Clear guidance on the separation and divorce process, your legal rights and the steps ahead.', to: '#separation' },
    { title: 'Protecting my financial interests', text: 'Tailored Binding Financial Agreements to help protect your assets and plan for your future.', to: 'melbournePrenups' },
    { title: "I'm not sure where to start", text: 'Speak confidentially with our Melbourne family lawyers about your circumstances and the options available to you.', to: '#book' },
  ],

  sections: [
    {
      id: 'separation', toc: 'Separating', label: 'Separating',
      h2: 'What should I do first after separating in Victoria?',
      body: [
        'Separation happens when one of you decides the relationship is over and acts on it. There is no form to file and nobody to notify. The date still matters a great deal, because your eligibility for divorce and the time limits for property and maintenance all flow from it or from what follows it.',
        'You can be separated while still living under the same roof, and many Melbourne couples are, for financial reasons or for the children. What counts is whether the relationship has ended in substance: separate rooms, separate finances, telling family and friends. If that is your situation, write down the date and how things changed.',
        <>{'The first few weeks are when people make the decisions that are hardest to undo. Get advice before you move money, sign anything or agree to a care arrangement for the children, and start gathering bank, superannuation and mortgage statements. Our '}<L to="article:separation-checklist-melbourne">separation checklist for Melbourne</L>{' and our guide to '}<L to="article:prepare-financially-for-separation-in-melbourne">preparing financially for separation</L>{' go through it step by step.'}</>,
      ],
      inShort: 'Separation needs no paperwork, but its date starts important clocks. You can be separated under one roof. Get advice early, and gather your financial documents before agreeing to anything.',
    },
    {
      id: 'divorce', toc: 'Divorce', label: 'Divorce',
      h2: 'How does divorce work in Victoria?',
      body: [
        'Divorce is the legal process of formally ending a marriage. Australia has a no-fault divorce system, meaning the reasons for the breakdown of your marriage are not relevant to your divorce application.',
        'To apply for a divorce, you must have been separated for at least 12 months and one day, with no reasonable likelihood of reconciliation, and satisfy the relevant Australian citizenship or residency requirements.',
        'You can apply individually or jointly with your spouse through the Federal Circuit and Family Court of Australia. If you have children of the marriage under 18, the Court must generally be satisfied that proper arrangements have been made for their care, welfare and development.',
        'A divorce order generally becomes final one month and one day after it is made.',
        'Importantly, divorce does not resolve property settlements, superannuation division, spousal maintenance or parenting arrangements. These matters are dealt with separately, and you do not need to wait until you are divorced to resolve them.',
        'Once your divorce becomes final, a 12-month time limit generally applies to commencing Court proceedings for property settlement or spousal maintenance. We recommend obtaining legal advice early to understand your financial entitlements and protect your interests.',
        'Our Melbourne family lawyers can guide you through the divorce process and assist you with the broader legal and financial considerations arising from your separation.',
        // Plain words until the article is live (D-28), then a link.
        <>{'Learn more about '}<LL to="articleSeparationVsDivorceVictoria">separation and divorce in Victoria</LL>{'.'}</>,
      ],
      inShort: 'You can apply for divorce after 12 months and one day of separation. Financial and parenting matters are dealt with separately, with a 12-month time limit generally applying to financial claims once your divorce is final.',
    },
    {
      id: 'children', toc: 'Children', label: 'Children',
      h2: 'How are parenting arrangements decided in Victoria?',
      body: [
        "One of the most important considerations following separation is establishing parenting arrangements that support your children's wellbeing, stability and individual needs.",
        'Under Australian family law, the best interests of your children are the paramount consideration when the Court determines parenting arrangements. There is no presumption of equal shared parental responsibility or automatic entitlement to equal time with children.',
        <>
          {'When determining appropriate parenting arrangements, the Court considers factors including:'}
          <Bullets items={[
            'The safety of your children and those who care for them.',
            "Your children's views, where appropriate.",
            'Their developmental, psychological, emotional and cultural needs.',
            "Each parent's capacity to meet those needs.",
            'The benefit of maintaining relationships with both parents and other significant people in their lives, where it is safe to do so.',
          ]} />
        </>,
        'Parenting arrangements can often be agreed through negotiation or family dispute resolution (mediation), without the need for contested Court proceedings.',
        'Agreed arrangements can be recorded in a parenting plan or formalised through legally enforceable consent orders. Where agreement cannot be reached, parents are generally required to attempt family dispute resolution before applying to the Court, unless an exception applies, such as family violence, a risk of child abuse or urgency.',
        "Our Melbourne family lawyers understand the importance of establishing practical parenting arrangements that provide stability for your children and greater certainty for your family. We work with you to develop an approach that reflects your family's individual circumstances.",
        <L to="melbourneChildCustody">Learn more about parenting arrangements in Melbourne</L>,
      ],
      inShort: "Parenting arrangements are determined by your children's best interests, with no presumption of equal shared parental responsibility. Agreements can be recorded in parenting plans or formalised through consent orders, with mediation generally required before contested Court proceedings.",
    },
    {
      id: 'property', toc: 'Property', label: 'Property',
      h2: 'How is property divided after separation in Victoria?',
      body: [
        'Understanding your financial entitlements and what separation means for your financial future is an important part of moving forward.',
        'A property settlement takes into account the assets, liabilities and financial circumstances of both parties. This may include the family home, investment properties, savings, superannuation, business interests, shares and debts, regardless of whose name they are held in.',
        <>
          {'There is no automatic entitlement to a 50/50 division of property. An appropriate property settlement will depend on your individual circumstances, including:'}
          <Bullets items={[
            'Financial and non-financial contributions made before, during and after the relationship.',
            'Contributions made as a homemaker or parent.',
            "Each person's current and future circumstances, including their age, health, earning capacity and responsibilities for caring for children.",
            'Whether the overall division of property is just and equitable.',
          ]} />
        </>,
        'Changes to Australian family law that came into effect on 10 June 2025 also expressly recognise the economic impact of family violence, including financial abuse, and the intentional or reckless wastage of assets.',
        'Property settlements can often be resolved through negotiation or mediation and formalised through consent orders or a Binding Financial Agreement, without the need for contested Court proceedings.',
        'It is important to be aware of the time limits that apply to financial matters. Married couples generally have 12 months from the date their divorce becomes final to commence proceedings for property settlement or spousal maintenance, while de facto couples generally have two years from separation.',
        'Our Melbourne family lawyers provide considered, strategic advice to help you understand your financial position, protect your interests and achieve a practical resolution that supports your future financial security.',
        <L to="melbourneProperty">Learn more about property settlements in Melbourne</L>,
        <>{'You can also read our guide to '}<LL to="articleSpousalMaintenanceMelbourne">spousal maintenance in Melbourne</LL>{' for further information about financial support following separation.'}</>,
      ],
      inShort: "Property settlements take into account both parties' assets, liabilities, contributions and future needs. There is no automatic equal division. Agreements can be formalised through Consent Orders or a Binding Financial Agreement, and time limits apply.",
    },
    {
      id: 'defacto', toc: 'De facto couples', label: 'De facto couples',
      h2: 'Do de facto couples in Victoria have the same rights as married couples?',
      body: [
        'If you have separated from your de facto partner, you may have similar financial rights and entitlements to those of married couples, including in relation to property settlement, superannuation division and partner maintenance.',
        <>
          {'Australian family law recognises both same-sex and opposite-sex de facto relationships. To be eligible to seek financial orders following separation, at least one of the following requirements must generally be satisfied:'}
          <Bullets items={[
            'Your relationship lasted for at least two years in total.',
            'You have a child of the relationship.',
            'You made substantial contributions to the relationship and would otherwise suffer serious injustice if an order were not made.',
            "Your relationship was registered under a prescribed State or Territory law, including Victoria's Relationships Act 2008.",
          ]} />
        </>,
        'Additional geographical requirements also apply.',
        'Unlike married couples, de facto couples do not need to obtain a divorce. However, a two-year time limit generally applies from the breakdown of the relationship to commence Court proceedings for property settlement or partner maintenance.',
        'Our Melbourne family lawyers can help you understand your legal rights, financial entitlements and obligations, whether you are seeking a financial settlement or responding to a claim from your former partner.',
        // Plain words until the article is live (D-28), then a link.
        <>{'Learn more about '}<LL to="articleDeFactoVictoria">de facto property rights in Victoria</LL>{'.'}</>,
      ],
      inShort: 'De facto couples in Victoria who separated after 1 March 2009 have broadly the same property and maintenance rights as married couples, under federal law. Eligibility rules apply, and the deadline is two years from separation.',
    },
    {
      id: 'mediation', toc: 'Mediation', label: 'Mediation',
      h2: 'Can we resolve this without going to Court?',
      body: [
        'Yes. Separation does not necessarily mean becoming involved in contested Court proceedings. Negotiation and mediation can provide an effective and constructive way to resolve parenting and financial matters while allowing you to retain greater control over the outcome.',
        'Mediation involves an independent and impartial mediator who assists both parties in identifying the issues, exploring their options and working towards an agreement. It can offer a more flexible, cost-effective and less adversarial alternative to litigation.',
        'Our Melbourne practice offers family law mediation for parenting and property matters, with sessions available in person at our Bourke Street office or by video conference.',
        'We recognise that mediation may not be appropriate in every situation, particularly where there are concerns about family violence, safety or an imbalance of power between the parties. We can help you determine the most appropriate approach for your circumstances.',
        'For parenting matters, there is generally a requirement to attempt family dispute resolution with an accredited Family Dispute Resolution Practitioner before applying to the Court for parenting orders, unless an exception applies.',
        'At Nolan Family Law & Mediation, our focus is on helping you achieve practical and lasting resolutions through agreement wherever possible, while providing strong representation when Court proceedings are necessary.',
        <L to="melbourneMediation">Learn more about family law mediation in Melbourne</L>,
      ],
      inShort: 'Our Melbourne family lawyers can assist you in preparing for and navigating mediation, providing strategic legal advice and representation to help you resolve parenting and financial matters without contested Court proceedings wherever possible.',
    },
    {
      id: 'court', toc: 'Going to court', label: 'Going to court',
      h2: 'What happens if your matter goes to Court in Melbourne?',
      body: [
        'While our focus is on resolving family law matters through negotiation and agreement wherever possible, Court proceedings may be necessary to protect your interests or resolve issues where agreement cannot be reached.',
        'Family law proceedings in Victoria are generally heard by the Federal Circuit and Family Court of Australia, which has registries in Melbourne and Dandenong.',
        'Commencing Court proceedings does not necessarily mean your matter will proceed to a final hearing. Opportunities to reach agreement continue throughout the Court process, including through negotiation, conferences and dispute resolution.',
        "Where there are urgent concerns about your children's safety or the protection of your financial interests, we can advise you on the options available and seek urgent Court orders where appropriate.",
        'Our Melbourne family lawyers provide experienced and strategic representation throughout the Court process. We ensure you understand each stage, what is required of you and the options available, so that you can make informed decisions throughout your matter.',
        // Tash's bold subheading. A bold lead line for now: the template's body entries are <p>,
        // so a real H3 needs the template change listed in melbourne-hub.md.
        <strong>Family violence intervention orders</strong>,
        "In Victoria, family violence intervention orders are dealt with separately by the Magistrates' Court of Victoria under state legislation. These orders can have important implications for parenting arrangements, financial matters and the conduct of family law proceedings.",
        'If you are experiencing family violence, have concerns about your safety or are responding to an intervention order, our Melbourne team can provide confidential legal advice and guidance tailored to your circumstances.',
        // Plain words until the article is live (D-28), then a link.
        <>{'Learn more about '}<LL to="articleFamilyViolencePropertyVictoria">family violence and property settlements in Victoria</LL>{'.'}</>,
      ],
      inShort: "Victorian family law cases go to the Federal Circuit and Family Court in William Street, Melbourne, and most still settle before a final hearing. Family violence intervention orders are made separately by the Magistrates' Court.",
    },
    {
      id: 'costs', toc: 'What it costs', label: 'What it costs',
      h2: 'What does a family lawyer in Melbourne cost?',
      body: [
        'We understand that managing legal costs is an important consideration when navigating separation.',
        'The cost of engaging a family lawyer will depend on your individual circumstances, the complexity of your matter and the extent of legal work required. Factors that may influence your legal costs include the complexity of your financial arrangements, the issues in dispute, the extent of negotiations required and whether mediation, expert valuations or Court proceedings are necessary.',
        'At Nolan Family Law & Mediation, we are committed to transparency when it comes to legal costs. Our Melbourne family lawyers explain our fee structure from the outset, provide a Costs Agreement outlining anticipated legal costs relevant to your circumstances and keep you informed of any material changes as your matter progresses.',
        // "Talk to us about costs" kept from the previous copy (opens the form on the fees topic).
        <>{'Our focus is on resolving your matter as efficiently and cost-effectively as possible, without compromising the quality of our advice or the protection of your interests. We will guide you towards the most appropriate pathway for your circumstances, whether through negotiation, mediation or Court proceedings. '}<CostsLink />{'.'}</>,
      ],
      inShort: 'There are no fixed fees. We explain how fees work at the start, give you a written estimate and keep you updated.',
    },
  ],
  midAfter: 'defacto',
  mid: {
    text: 'The general rules only go so far. A short conversation with our Melbourne team will tell you where you stand, what your options are and what to do first. It is confidential, and it commits you to nothing.',
    img: images.anastasia,
    objectPosition: '50% 12%',
  },

  lawyer: {
    h2: 'Your family lawyer in Melbourne',
    lead: {
      img: images.anastasia,
      alt: 'Anastasia Simes, Partner at Nolan Family Law and Mediation in Melbourne',
      name: 'Anastasia Simes',
      role: 'Partner · Melbourne office',
      body: [
        <>{'Anastasia leads our Melbourne office at '}{mel.streetShort}{'. She has more than a decade of experience in family law, acting in complex financial matters, parenting disputes and divorce, and she takes a practical, meticulous approach to every matter.'}</>,
        "She works to resolve matters through negotiation and dispute resolution wherever she can, and she has extensive court experience for when that is not possible. Behind her is the whole Nolan team, recognised by Doyle's Guide every year since 2023.",
        <><L to="profile:anastasia-simes">{"Read Anastasia's full profile"}</L>{', or see '}<L to="team">everyone at the firm</L>{'.'}</>,
      ],
    },
  },
  reviewsHeading: 'What clients say about working with us',

  toggle: {
    to: 'sydneyHub',
    eyebrow: 'In New South Wales instead?',
    title: <>{'Our Sydney family lawyers are at '}{syd.streetShort}</>,
    text: 'The same firm and the same approach, with a Sydney team and Sydney registries',
  },
  guides: {
    label: 'Sydney toggle and Melbourne guides',
    eyebrow: 'Melbourne guides',
    h2: 'Reading for families in Victoria',
    cards: [
      { title: 'Separation checklist for Melbourne', text: 'What to do, and in what order', to: 'article:separation-checklist-melbourne' },
      { title: 'Preparing financially for separation', text: 'Documents, accounts and the early decisions', to: 'article:prepare-financially-for-separation-in-melbourne' },
      // The four new Melbourne articles (D-28) appear once each is imported.
      { title: 'Separation and divorce in Victoria', text: 'Two processes, two sets of time limits', to: 'articleSeparationVsDivorceVictoria', liveOnly: true },
      { title: 'De facto property rights in Victoria', text: 'Eligibility, the two year rule and its exceptions', to: 'articleDeFactoVictoria', liveOnly: true },
      { title: 'Spousal maintenance in Melbourne', text: 'Who qualifies, and how long it lasts', to: 'articleSpousalMaintenanceMelbourne', liveOnly: true },
      { title: 'Family violence and property in Victoria', text: 'How safety and settlement interact', to: 'articleFamilyViolencePropertyVictoria', liveOnly: true },
    ],
  },

  faqHeading: 'Family law in Melbourne, answered plainly',
  faq: [
    { q: 'How much does a family lawyer cost in Melbourne?', a: <>{'It depends on what your matter needs, so we do not publish a price list. Cost is shaped by whether you and your former partner can agree, how complex your finances are, and whether valuations, mediation or court are involved. We explain how our fees work at the first meeting and put an estimate in writing. '}<CostsLink />{'.'}</> },
    { q: 'How soon after separating can I apply for divorce in Victoria?', a: 'You need to have been separated for at least 12 months. Since 10 June 2025, there is no extra step for marriages of less than two years. Applications are made online to the Federal Circuit and Family Court of Australia, and an order takes effect one month and one day after it is made.', note: 'LEGAL REVIEW · Tash (D-59, 27 Nov): the second sentence replaced "If you have been married for less than two years, you generally also need to have considered reconciliation with a family counsellor." The counselling certificate rule was repealed from 10 June 2025 (Family Law Amendment Act 2024).' },
    { q: 'Do I have to go to court to get divorced?', a: 'Often not. Since 10 June 2025, you usually do not need to attend, whether you apply jointly or on your own, and whether or not there are children under 18. You will need to attend if your spouse opposes the divorce or if you asked to, and hearings are often held by video.', note: 'LEGAL REVIEW · Tash (D-59, 27 Nov): answer rewritten. It said "If you apply on your own and there are children under 18, you will generally need to attend the hearing", the section 98A rule amended from 10 June 2025 (Family Law Amendment Act 2024). The new list of when you must attend is shortened from the Sydney divorce page (#hearing); check it against rule 15.15. New wording, so Ben to approve.' },
    { q: 'Where is the Family Court in Melbourne?', a: 'Family law cases are heard by the Federal Circuit and Family Court of Australia. Its Melbourne registry is in the Owen Dixon Commonwealth Law Courts Building at 305 William Street, beside Flagstaff Station. There is also a family law registry in Dandenong.' },
    { q: 'Is mediation compulsory before going to court in Victoria?', a: 'For parenting matters, you generally need to attempt family dispute resolution and obtain a certificate before applying to the court, unless there is family violence, a risk of abuse or urgency. For property matters, the court expects you to make genuine attempts to resolve things first, and mediation is the usual way to do that.' },
    { q: 'Do de facto couples have the same property rights as married couples in Victoria?', a: 'Broadly, yes. For couples who separated on or after 1 March 2009, de facto property and maintenance claims are dealt with under the Family Law Act in the same court and on the same principles. You generally need a relationship of at least two years, a child together, substantial contributions, or a registered relationship, and you must apply within two years of separating.' },
    { q: 'How long do I have to sort out property after separating?', a: "Married couples generally have 12 months from when a divorce order takes effect to apply to the court for property orders. De facto couples have two years from separation. After that you need the court's permission, which is not guaranteed, so it is best to act well before either deadline." },
    { q: 'Is property always split 50/50 in Victoria?', a: 'No. There is no presumption of an equal split. The court looks at what each of you contributed, financially and otherwise, and at your current and future circumstances, and the result has to be just and equitable in your situation. Some settlements end up close to equal and many do not.' },
    { q: 'Can we be separated but still live together?', a: 'Yes. Separation under one roof is recognised, and many couples live together for a while after separating. What matters is that the relationship has ended in substance. Keep a note of the date and how your living arrangements changed, in case it is questioned later.' },
    { q: 'What is the difference between a parenting plan and consent orders?', a: 'A parenting plan is a written, signed agreement between parents. It is flexible but not legally enforceable. Consent orders are approved by the Federal Circuit and Family Court and are binding, so they suit families who want certainty.' },
    { q: 'Does your Melbourne office offer mediation?', a: <>{'Yes. Our Melbourne office offers family law mediation for property and parenting matters, in person at '}{mel.streetShort}{' or by video. Mediation is not appropriate in every case, particularly where there has been family violence, and we will talk that through with you first.'}</> },
    { q: 'Who will I work with at your Melbourne office, and can we meet by video?', a: <>{'Our Melbourne office is led by Anastasia Simes, Partner, with the support of the wider Nolan team. You can meet us at '}{mel.streetShort}{', or by phone or video if that is easier, including from regional Victoria.'}</> },
  ],

  contact: {
    lede: 'You do not need to have everything worked out before you call. Tell us a little about your situation and we will explain your options in Victoria, and what each would involve.',
    address: mel.addressDisplay,
  },
};
