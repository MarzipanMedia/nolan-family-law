/**
 * Sydney hub: /sydney/family-law/ (D-24). The second city hub, positioned on separation
 * (D-41): "family lawyers sydney" and the brand stay with the homepage. It takes over from
 * /family-lawyer/ and /family-law-services/ (single 301s, REDIRECT-MAP.csv).
 * Prototype: export/sydney-family-law.html. Notes: BUILD-NOTES "Sydney hub".
 *
 * Rules for this page (do not undo): Parramatta appears only as a court registry, in the
 * court section and one FAQ, never as an office or in schema (D-44); Tash is author and
 * reviewer (D-45); no fees (D-02), never "specialist" (D-05), no quick exit (D-07).
 * Copy from the hero to the FAQ is Tash's own (email of 13 Dec 2026), except the costs
 * section, the subheading, the mid-page prompt, the lawyer cards and the guides, which she left as they were.
 */
import type { ReactNode } from 'react';
import { offices } from '@/config/offices';
import { badges, images } from '@/site/images';
import { L, CostsLink } from '@/site/templates/CityHubTemplate';
import type { CityHubConfig } from './types';

const syd = offices.sydney;
const mel = offices.melbourne;

/**
 * The template wraps the quick answer, each hero paragraph and each guide body entry in one
 * <p>, which cannot hold a <p>, <ul> or heading. These keep the HTML valid until the template
 * takes paragraphs, lists and sub-headings itself (same approach as the Melbourne entry).
 */
const Para = ({ first, children }: { first?: boolean; children: ReactNode }) => (
  <span style={{ display: 'block', marginTop: first ? '0' : '14px' }}>{children}</span>
);
const Bullets = ({ items }: { items: ReactNode[] }) => (
  <span role="list" style={{ display: 'block', margin: '10px 0 0', paddingLeft: '1.3em' }}>
    {items.map((item, i) => <span key={i} role="listitem" style={{ display: 'list-item', listStyleType: 'disc', marginTop: '6px' }}>{item}</span>)}
  </span>
);
/** A bold lead-in line above a paragraph (Tash's bold sub-headings inside a section). */
const Sub = ({ children }: { children: ReactNode }) => (
  <strong style={{ display: 'block', fontWeight: '600', color: '#1A2E40', marginBottom: '6px' }}>{children}</strong>
);

export const sydney: CityHubConfig = {
  route: 'sydneyHub',
  office: 'sydney',
  title: 'Separation Lawyers Sydney | Nolan Family Law & Mediation',
  description: 'Separated, or thinking about it? Early decisions are hard to undo and time limits apply. Our Sydney family lawyers can guide you through each step.',
  dateModified: '2026-12-13',
  cta: 'Talk to our Sydney team',

  author: 'tash',
  reviewer: 'tash',
  employees: ['tash', 'jessica'],
  leadPerson: { key: 'tash', overrides: { knowsAbout: ['Separation', 'Property settlement', 'Parenting arrangements', 'Family law mediation'] } },
  offers: [
    { name: 'Child custody and parenting arrangements', to: 'sydneyChildCustody' },
    { name: 'Property settlement', to: 'sydneyProperty' },
    { name: 'Family law mediation', to: 'sydneyMediation' },
    { name: 'Divorce', to: 'sydneyDivorce' },
    { name: 'Prenuptial and binding financial agreements', to: 'sydneyPrenups' },
    { name: 'De facto relationships', to: 'sydneyDeFacto' },
  ],

  hero: {
    eyebrow: 'Sydney · Separation and divorce',
    h1: 'Separation lawyers in Sydney',
    lede: 'Experienced legal guidance for the decisions that matter most.',
    paragraphs: [
      "Separation can bring significant emotional, financial and practical changes. You may be concerned about your children's wellbeing, what will happen to the family home, your financial security or simply where to begin.",
      'At Nolan Family Law & Mediation, we understand that every separation is different. We take the time to understand your circumstances, explain your legal rights and responsibilities, and provide considered, practical advice tailored to your individual needs.',
      'Our Sydney family lawyers advise across all aspects of separation, including parenting arrangements, property settlements, complex financial matters, spousal maintenance, child support and divorce.',
      'We work towards achieving practical and lasting resolutions through negotiation, mediation and collaborative family law wherever appropriate, while providing strong and strategic representation when Court proceedings are necessary.',
      <>{'Led by Principal Tash Nolan and based at '}{syd.streetShort}{' in the Sydney CBD, our Sydney practice combines extensive family law experience with the personalised service and accessibility of a boutique law firm.'}</>,
      'Whether you are considering separation, have recently separated or are experiencing difficulties resolving matters with your former partner, we are here to help you move forward with clarity and confidence.',
    ],
    // 450px JPEG on a white ground, blended into the panel (BUILD-NOTES). A larger original is an open item.
    portrait: { img: images.tashHero, alt: "Tash Nolan, Principal, who leads Nolan Family Law and Mediation's Sydney office", width: '92%', maxWidth: '500px', blend: true },
    nameCard: { name: 'Tash Nolan', role: 'Principal · Sydney' },
    // The banner under the picture, as Tash set it (13 Dec).
    facts: [
      { title: 'Sydney CBD', text: `${syd.streetShort} or video consultations` },
      { title: 'Resolution-focused', text: 'Agreement wherever possible, strong representation when needed' },
      { title: 'Recognised by our peers', text: "Consistently recognised in Doyle's Guide since 2023" },
    ],
  },
  byline: { prefix: 'Written and reviewed by', person: 'profile:tash-nolan', name: 'Tash Nolan', role: 'Principal', updated: 'December 2026' },
  subheading: 'Separation in New South Wales, explained plainly, with a Sydney team beside you.',
  quickAnswer: {
    question: 'What happens legally when you separate in NSW?',
    answer: (
      <>
        <Para first>There is no formal legal process required to separate. Separation can occur when one person decides to end the relationship and communicates that decision through words or conduct. It is also possible to separate while continuing to live in the same home.</Para>
        <Para>Establishing your date of separation is important, as it may affect your eligibility to apply for a divorce and the time limits that apply to financial matters.</Para>
        <Para>Under Australian family law, divorce, property settlement, spousal maintenance and parenting arrangements are dealt with separately. You do not need to wait until you are divorced to resolve your financial or parenting matters.</Para>
        <Para>
          {'Different time limits apply depending on whether you were married or in a de facto relationship:'}
          <Bullets items={[
            <><strong>Married couples:</strong>{' You can apply for a divorce after at least 12 months and one day of separation, provided the other eligibility requirements are satisfied. A 12-month time limit generally applies to commencing property settlement or spousal maintenance proceedings once your divorce becomes final.'}</>,
            <><strong>De facto couples:</strong>{' A two-year time limit generally applies to commencing property settlement or partner maintenance proceedings following the breakdown of your relationship.'}</>,
          ]} />
        </Para>
        <Para>Separation does not necessarily mean going to Court. Many family law matters can be resolved through negotiation, mediation or collaborative family law.</Para>
      </>
    ),
  },

  badges: [badges.doyles, badges.lawSocietyNsw, badges.lawCouncil, badges.familyLawSection, badges.aacp, badges.collabNswAct],
  badgeRowWidth: '1100px',

  helpLede: 'Our Sydney family lawyers are here to help you understand your options, protect your interests and navigate the next steps with confidence.',
  routingCards: [
    { title: 'Making arrangements for my children', text: "Considered advice on parenting arrangements that support your children's wellbeing, stability and future.", to: 'sydneyChildCustody' },
    { title: 'Resolving my financial matters', text: 'Strategic advice on property settlements, superannuation and complex financial arrangements.', to: 'sydneyProperty' },
    { title: 'Reaching an agreement without going to Court', text: 'Explore your options for negotiation, mediation and collaborative family law.', to: 'sydneyMediation' },
    { title: 'Navigating separation and divorce', text: 'Clear guidance on your legal rights, the divorce process and the steps ahead.', to: 'sydneyDivorce' },
    { title: 'Protecting my financial interests', text: 'Tailored Binding Financial Agreements to protect your assets and plan for your financial future.', to: 'sydneyPrenups' },
    { title: "I'm not sure where to start", text: 'Speak confidentially with our Sydney family lawyers about your circumstances and the options available to you.', to: '#book' },
  ],

  sections: [
    {
      id: 'separation', toc: 'Separating', label: 'Separating',
      h2: 'What should I do first after separating in Sydney?',
      body: [
        'Separation can bring significant emotional, financial and practical changes. Knowing where to start and understanding your legal position can help you make informed decisions about the next steps.',
        'There is no formal legal process required to separate. It is also possible to separate while continuing to live in the same home, whether for financial reasons, parenting considerations or other practical circumstances. This is known as separation under one roof.',
        <>
          {'If you have recently separated or are considering separation, we recommend:'}
          <Bullets items={[
            'Obtaining early legal advice to understand your rights, entitlements and obligations.',
            'Keeping a record of your date of separation and any significant changes to your living arrangements.',
            'Gathering relevant financial documents, including bank statements, superannuation statements, mortgage documents and details of your assets and liabilities.',
            'Considering your immediate financial needs and living arrangements.',
            "Establishing practical arrangements that support your children's safety, wellbeing and stability.",
            'Obtaining legal advice before signing agreements or making significant financial decisions.',
            'Reviewing your will, superannuation beneficiary nominations and powers of attorney.',
          ]} />
        </>,
        'You do not need to resolve everything immediately. Understanding your options and establishing your priorities can help you approach separation with greater clarity and confidence.',
        'Our Sydney family lawyers can provide considered, personalised advice from the outset, helping you protect your interests and develop a clear strategy for moving forward.',
        <>{'For further guidance, read our '}<L to="article:your-essential-checklist-when-getting-a-divorce">separation and divorce checklist</L>{' and our article on '}<L to="article:11-questions-to-ask-your-divorce-lawyer-at-your-first-meeting">11 questions to ask your divorce lawyer at your first meeting</L>{'.'}</>,
      ],
      inShort: 'Obtain early legal advice, record your separation date and gather your financial information. Understanding your options can help you make informed decisions about your future.',
    },
    {
      // Linked from the de facto and divorce pages as /sydney/family-law/#timelimits: keep the id.
      id: 'timelimits', toc: 'Time limits', label: 'Time limits',
      h2: 'What time limits apply after separation in NSW?',
      body: [
        'Different time limits apply to financial and parenting matters following separation.',
        <><Sub>Parenting arrangements</Sub>{"Parenting matters are not subject to the same statutory time limits as financial matters. Parenting arrangements can be agreed or reviewed as your children's needs and family circumstances change, subject to any existing parenting orders."}</>,
        <>
          <Sub>Property settlement and maintenance</Sub>
          {'The applicable time limits depend on whether you were married or in a de facto relationship:'}
          <Bullets items={[
            <><strong>Married couples:</strong>{' You generally have 12 months from the date your divorce becomes final to commence Court proceedings for property settlement or spousal maintenance.'}</>,
            <><strong>De facto couples:</strong>{' You generally have two years from the breakdown of your relationship to commence Court proceedings for property settlement or partner maintenance.'}</>,
          ]} />
        </>,
        "If the applicable time limit has expired, you will generally need the Court's permission to commence proceedings out of time. Permission is not automatically granted.",
        'These time limits also apply to applications for consent orders. Binding Financial Agreements are not subject to the same statutory time limits.',
        'You do not need to wait until you are divorced to resolve your financial matters. We recommend obtaining legal advice early to understand your entitlements, protect your interests and allow sufficient time to negotiate and formalise your financial arrangements.',
        'Our Sydney family lawyers can advise you on the time limits applicable to your circumstances and the options available if a deadline is approaching or has already passed.',
      ],
      inShort: 'Married couples generally have 12 months from divorce becoming final, and de facto couples two years from separation, to commence financial proceedings. These time limits do not apply to parenting matters.',
    },
    {
      // Links out to /sydney/divorce-lawyer/ (D-43).
      id: 'divorce', toc: 'Divorce', label: 'Divorce',
      h2: 'When can I apply for divorce in NSW?',
      body: [
        'Australia has a no-fault divorce system, meaning the reasons for the breakdown of your marriage are not relevant to your divorce application.',
        'You can apply for a divorce once you have been separated for at least 12 months and one day, there is no reasonable likelihood of reconciliation and you satisfy the relevant Australian citizenship, domicile or residency requirements.',
        'Divorce applications can be made individually or jointly with your spouse through the Federal Circuit and Family Court of Australia. A divorce order generally becomes final one month and one day after it is made.',
        'Importantly, divorce formally ends your marriage but does not resolve your property settlement, spousal maintenance or parenting arrangements. These matters are dealt with separately, and you do not need to wait until you are divorced to resolve them.',
        'Once your divorce becomes final, a 12-month time limit generally applies to commencing Court proceedings for property settlement or spousal maintenance. We recommend obtaining legal advice early to understand your financial entitlements and protect your interests.',
        'Our Sydney family lawyers can guide you through the divorce process and advise you on the broader legal and financial considerations arising from your separation.',
        <L to="sydneyDivorce">Learn more about divorce in NSW</L>,
      ],
      inShort: 'You can apply for divorce after 12 months and one day of separation. Financial and parenting matters are dealt with separately, with a 12-month time limit generally applying to financial claims once your divorce is final.',
    },
    {
      id: 'children', toc: 'Children', label: 'Children',
      h2: 'How are parenting arrangements decided in NSW?',
      body: [
        "Following separation, establishing parenting arrangements that support your children's wellbeing, stability and individual needs is often one of your most important priorities.",
        'Under Australian family law, the best interests of your children are the paramount consideration when the Court determines parenting arrangements. There is no presumption of equal shared parental responsibility or automatic entitlement to equal time with children.',
        <>
          {'When determining appropriate parenting arrangements, the Court considers:'}
          <Bullets items={[
            'The safety of your children and those who care for them.',
            'Any views expressed by your children.',
            'Their developmental, psychological, emotional and cultural needs.',
            "Each parent's capacity to meet those needs.",
            'The benefit of maintaining relationships with both parents and other significant people in their lives, where it is safe to do so.',
            'Any other circumstances relevant to your children.',
          ]} />
        </>,
        'Parenting arrangements can often be resolved through negotiation or family dispute resolution, without the need for contested Court proceedings.',
        'Agreed arrangements can be recorded in a parenting plan or formalised through legally enforceable consent orders. Where agreement cannot be reached, parents are generally required to attempt family dispute resolution before applying for parenting orders, unless an exception applies, such as family violence, a risk of child abuse or urgency.',
        "Our Sydney family lawyers provide considered, personalised advice to help you establish practical parenting arrangements that reflect your children's individual needs and best interests.",
        <L to="sydneyChildCustody">Learn more about parenting arrangements in Sydney</L>,
        <>{'You can also read our article on '}<L to="article:family-law-and-dads-understanding-your-rights">{"family law and fathers' rights and responsibilities"}</L>{'.'}</>,
      ],
      inShort: "Parenting arrangements focus on your children's best interests, safety and wellbeing. There is no automatic entitlement to equal time, and arrangements can often be resolved through negotiation or mediation.",
    },
    {
      id: 'property', toc: 'Property', label: 'Property',
      h2: 'How is property divided after separation in NSW?',
      body: [
        'Understanding your financial entitlements and what separation means for your financial future is an important part of moving forward.',
        'A property settlement takes into account the assets, liabilities and financial circumstances of both parties. This may include the family home, investment properties, savings, superannuation, business interests, companies, family trusts, shares and debts, regardless of whose name the assets are held in.',
        <>
          {'There is no automatic entitlement to a 50/50 division of property. An appropriate property settlement will depend on your individual circumstances, including:'}
          <Bullets items={[
            'Financial and non-financial contributions made before, during and after the relationship.',
            'Contributions made as a homemaker or parent.',
            "Each person's current and future circumstances, including their age, health, earning capacity and responsibilities for caring for children.",
            'Whether the overall division of property is just and equitable.',
          ]} />
        </>,
        'Changes to Australian family law that came into effect on 10 June 2025 also expressly address the economic impact of family violence, including financial abuse, and the intentional or reckless material wastage of assets.',
        'Property settlements can often be resolved through negotiation or mediation and formalised through consent orders or a Binding Financial Agreement, without the need for contested Court proceedings.',
        'Depending on your circumstances, you may also have rights or obligations relating to spousal or de facto partner maintenance.',
        'Our Sydney family lawyers provide strategic and personalised advice across all aspects of property settlement, from straightforward financial arrangements to complex, high-net-worth matters involving businesses, corporate structures, family trusts and significant investment portfolios.',
        <L to="sydneyProperty">Learn more about property settlements in Sydney</L>,
        <>
          {'For further information, explore our articles:'}
          <Bullets items={[
            <L key="a" to="article:family-law-property-settlements-is-a-50-50-split-the-starting-point">Is a 50/50 division the starting point in a property settlement?</L>,
            <L key="b" to="article:understanding-spousal-maintenance">Understanding spousal maintenance</L>,
            <L key="c" to="article:do-i-have-to-pay-spousal-maintenance">Do I have to pay spousal maintenance?</L>,
          ]} />
        </>,
      ],
      inShort: 'There is no automatic 50/50 division of property. Your contributions, financial circumstances and future needs are considered, and agreements can be formalised through consent orders or a Binding Financial Agreement.',
    },
    {
      id: 'defacto', toc: 'De facto couples', label: 'De facto couples',
      h2: 'Do de facto couples in NSW have the same rights as married couples?',
      body: [
        'You do not need to have been married to have financial rights and entitlements following separation.',
        'Under Australian family law, eligible de facto couples, including same-sex couples, have similar rights and obligations to married couples in relation to property settlement, superannuation division and partner maintenance.',
        <>
          {'To be eligible to seek financial orders, at least one of the following requirements must generally be satisfied:'}
          <Bullets items={[
            'Your relationship lasted for at least two years in total.',
            'You have a child of the relationship.',
            'You made substantial contributions and would otherwise suffer serious injustice if an order were not made.',
            'Your relationship was registered under a prescribed State or Territory law, including the NSW Relationships Register Act 2010.',
          ]} />
        </>,
        'Additional geographical requirements also apply.',
        'Unlike married couples, de facto couples do not need to obtain a divorce. However, a two-year time limit generally applies from the breakdown of the relationship to commence Court proceedings for property settlement or partner maintenance.',
        'Our Sydney family lawyers can help you understand your legal position, whether you are seeking a financial settlement, responding to a claim from your former partner or uncertain about whether your relationship is legally recognised.',
        <L to="sydneyDeFacto">Learn more about de facto relationships in Sydney</L>,
        <>{'You can also read our article on '}<L to="article:the-family-court-and-de-facto-relationships">the Family Court and de facto relationships</L>{'.'}</>,
      ],
      inShort: 'Eligible de facto couples have similar financial rights to married couples. A two-year time limit generally applies from separation to commence property settlement or partner maintenance proceedings.',
    },
    {
      id: 'mediation', toc: 'Mediation', label: 'Mediation',
      h2: 'Can we resolve this without going to Court?',
      body: [
        'Separation does not necessarily mean becoming involved in contested Court proceedings. There are several ways to resolve parenting and financial matters that allow you to retain greater control over the outcome and work towards arrangements that reflect your individual circumstances.',
        'At Nolan Family Law & Mediation, we are committed to achieving practical and lasting resolutions through alternative dispute resolution wherever appropriate.',
        <><Sub>Negotiation</Sub>{'We provide strategic legal advice and negotiate on your behalf, working towards an agreement that protects your interests and reflects your priorities.'}</>,
        <><Sub>Mediation</Sub>{'Mediation involves an independent and impartial mediator who assists both parties in identifying the issues, exploring options and working towards an agreement.'}</>,
        'Our Sydney family lawyers can assist you in preparing for mediation, developing a negotiation strategy and representing your interests throughout the process.',
        // D-13: no claim to issue section 60I certificates. D-79: Jessica's accreditation has lapsed, so only Tash is named.
        'As a Nationally Accredited Mediator, our Principal Tash Nolan brings valuable insight into the mediation process, enhancing her ability to advise and represent clients in negotiations and dispute resolution.',
        <><Sub>Collaborative family law</Sub>{'Collaborative family law offers a structured and cooperative approach to resolving matters following separation without contested Court proceedings.'}</>,
        // Tash wrote "financial specialists"; "experts" keeps the word out (D-05).
        'Each party is supported by their own collaboratively trained lawyer, with a shared commitment to resolving matters through open communication, constructive negotiations and joint problem-solving. Other professionals, including financial experts and family consultants, may also be involved where appropriate.',
        <><Sub>Finding the right approach for you</Sub>{'We recognise that not every dispute resolution process is suitable for every family, particularly where there are concerns about family violence, safety or a significant imbalance of power.'}</>,
        'For parenting matters, family dispute resolution is generally required before applying for parenting orders, unless an exception applies.',
        'Our Sydney family lawyers will help you determine the most appropriate pathway for your circumstances, balancing your personal priorities, financial interests and the need for legal protection.',
        'While our preference is to achieve resolution through agreement wherever possible, we provide strong and strategic representation when Court proceedings are necessary.',
        <L to="sydneyMediation">Learn more about family law mediation in Sydney</L>,
      ],
      inShort: 'Negotiation, mediation and collaborative family law offer alternative pathways to resolving matters without contested Court proceedings. We provide strategic legal advice and representation to help you achieve an outcome that reflects your circumstances and protects your interests.',
    },
    {
      // Parramatta is a court registry only (D-44).
      id: 'court', toc: 'Going to court', label: 'Going to court',
      h2: 'What happens if your matter goes to Court in Sydney?',
      body: [
        'While our focus is on resolving family law matters through negotiation and agreement wherever possible, Court proceedings may be necessary to protect your interests or resolve issues where agreement cannot be reached.',
        'Family law proceedings in NSW are generally heard by the Federal Circuit and Family Court of Australia, which has registries in Sydney and Parramatta.',
        'Commencing Court proceedings does not necessarily mean your matter will proceed to a final hearing. Opportunities to reach agreement continue throughout the Court process, including through negotiation, conferences and dispute resolution.',
        "Where there are urgent concerns about your children's safety or the protection of your financial interests, we can advise you on the legal options available and seek urgent Court orders where appropriate.",
        'Our Sydney family lawyers provide experienced and strategic representation throughout the Court process. We guide you through each stage, explain what to expect and provide clear advice to help you make informed decisions.',
        <><Sub>Apprehended Domestic Violence Orders (ADVOs)</Sub>{'In NSW, Apprehended Domestic Violence Orders are dealt with separately under state legislation, generally by the Local Court of NSW. These orders can have important implications for parenting arrangements, interim living arrangements, financial matters and the suitability of dispute resolution.'}</>,
        'If you are experiencing family violence, have concerns about your safety or are responding to an Apprehended Domestic Violence Order, our Sydney family lawyers can provide confidential, sensitive and personalised legal advice.',
      ],
      inShort: 'Court proceedings do not necessarily mean a final hearing. Our Sydney family lawyers provide strategic advice and experienced representation, working towards agreement wherever possible while protecting your interests.',
    },
    {
      // Not in Tash's 13 Dec email: unchanged.
      id: 'costs', toc: 'What it costs', label: 'What it costs',
      h2: 'What does a separation lawyer in Sydney cost?',
      body: [
        'It depends on what your matter needs, so we do not publish a price list. Cost is shaped by whether you and your former partner can agree, how complex your finances are, and whether valuations, mediation or court are involved.',
        <>{'We explain how our fees work at the first meeting, put an estimate in writing and keep you updated as things move. Reaching agreement, through negotiation or mediation, is almost always the less costly path, and we will tell you honestly when we think it is open to you. '}<CostsLink />{'.'}</>,
      ],
      inShort: 'There are no fixed fees. We explain how fees work at the start, give you a written estimate and keep you updated.',
    },
  ],
  midAfter: 'defacto',
  mid: {
    text: 'The general rules only go so far. A short conversation with our Sydney team will tell you where you stand, what your options are and what to do first. It is confidential, and it commits you to nothing.',
    img: images.tashHero,
    objectPosition: '50% 18%',
  },

  // Tash (13 Dec) asked for this whole section ("Your separation lawyer in Sydney") to be removed.
  // The template always renders it and `lawyer` is required in types.ts, so it stays until
  // Ben makes it optional there (see nolan-amends-13dec/sydney-hub.md).
  // Lawyer section removed at Tash's request (13 Dec 2026).
  reviewsHeading: 'What clients say about working with us',

  toggle: {
    to: 'melbourneHub',
    eyebrow: 'In Victoria instead?',
    title: <>{'Our Melbourne family lawyers are at '}{mel.streetShort}</>,
    text: 'The same firm and the same approach, with a Melbourne team and Victorian registries',
  },
  guides: {
    label: 'Melbourne toggle and Sydney guides',
    eyebrow: 'Sydney guides',
    h2: 'Reading for families in New South Wales',
    cards: [
      { title: 'Your separation and divorce checklist', text: 'What to gather, and in what order', to: 'article:your-essential-checklist-when-getting-a-divorce' },
      { title: '11 questions to ask your lawyer', text: 'Getting the most from a first meeting', to: 'article:11-questions-to-ask-your-divorce-lawyer-at-your-first-meeting' },
      { title: 'Is a 50/50 split the starting point?', text: 'Why property is rarely divided equally by default', to: 'article:family-law-property-settlements-is-a-50-50-split-the-starting-point' },
      { title: 'Dividing your assets during a separation', text: 'What the law looks at, and what it does not', to: 'article:thats-not-fair-the-truth-about-dividing-your-assets-during-a-separation' },
      { title: 'Understanding spousal maintenance', text: 'Who qualifies, and how long it lasts', to: 'article:understanding-spousal-maintenance' },
      { title: 'Family law and dads', text: 'Your rights and responsibilities as a father', to: 'article:family-law-and-dads-understanding-your-rights' },
    ],
  },

  // Tash's email headed the FAQ "Frequently asked questions"; kept as is for search (question for Ben).
  faqHeading: 'Separation in Sydney, answered plainly',
  faq: [
    { q: 'What does a separation lawyer do?', a: 'A separation lawyer provides legal advice and representation across all aspects of separation, including parenting arrangements, property settlements, superannuation division, spousal maintenance, child support and divorce. Our focus is on protecting your interests and achieving practical resolutions through negotiation, mediation or collaborative family law wherever appropriate, with experienced representation when Court proceedings are necessary.' },
    { q: 'How much does a family lawyer cost in Sydney?', a: <>{'Legal costs depend on your individual circumstances, the complexity of your matter and the scope of legal work required. We explain our fee structure from the outset, provide a written estimate of anticipated legal costs and keep you informed of any material changes as your matter progresses. '}<CostsLink />{'.'}</> },
    { q: 'Do I need to register or file anything when we separate?', a: 'There is no formal legal process required to separate. Separation can occur when one person decides to end the relationship and communicates that decision through words or conduct. We recommend keeping a record of your separation date, as it may affect your legal rights and applicable time limits.' },
    { q: 'Can we be separated but still live together?', a: 'Yes. Australian family law recognises separation under one roof. You may continue living in the same home for financial, parenting or other practical reasons, provided your relationship has ended. Additional evidence may be required when applying for a divorce.' },
    { q: 'How long do I have to resolve my property settlement after separating in NSW?', a: "Married couples generally have 12 months from the date their divorce becomes final to commence Court proceedings for property settlement or spousal maintenance. De facto couples generally have two years from separation. If the applicable time limit has expired, the Court's permission will generally be required." },
    { q: 'How soon after separating can I apply for divorce in NSW?', a: 'You can apply for a divorce after at least 12 months and one day of separation, provided the other eligibility requirements are satisfied. Since 10 June 2025, couples married for less than two years are no longer required to attend counselling before applying for divorce. A divorce order generally becomes final one month and one day after it is made.' },
    { q: 'Is property always divided equally following separation?', a: 'No. There is no automatic entitlement to a 50/50 division of property. An appropriate property settlement depends on your individual circumstances, including your assets, liabilities, financial and non-financial contributions, and current and future circumstances. The overall division must be just and equitable.' },
    { q: 'Do de facto couples have the same property rights as married couples in NSW?', a: 'Eligible de facto couples have similar financial rights and obligations to married couples. Eligibility may depend on the duration of the relationship, whether you have a child together, whether your relationship was registered, or whether substantial contributions were made and serious injustice would otherwise result. Additional legal requirements and a two-year time limit generally apply.' },
    { q: 'Is mediation compulsory before going to Court in NSW?', a: 'For parenting matters, family dispute resolution is generally required before applying for parenting orders, unless an exception applies. For property matters, parties are generally required to make genuine efforts to resolve their financial disputes before commencing proceedings. Negotiation, mediation and collaborative family law may provide alternative pathways to resolution.' },
    { q: 'What is the difference between a parenting plan and consent orders?', a: "A parenting plan is a written, signed and dated agreement that provides flexibility but is not legally enforceable. Consent orders are approved by the Court and are legally binding and enforceable. We can advise you on which option is most appropriate for your family's circumstances." },
    // The one FAQ that names Parramatta, as a registry (D-44).
    { q: 'Where are family law matters heard in Sydney?', a: 'Family law proceedings are generally heard by the Federal Circuit and Family Court of Australia, which has registries in the Sydney CBD and Parramatta. Our Sydney family lawyers provide advice and representation throughout the Court process.' },
    // "Banjamin" as on her profile; Tash's email had "Banjamink".
    { q: 'Who will I work with at your Sydney office, and can we meet by video?', a: <>{'Our Sydney practice is led by Principal Tash Nolan, alongside Partners Jessica Swain and Sandra Banjamin and our experienced family law team. Consultations are available at our office at '}{syd.streetShort}{' in the Sydney CBD, by telephone or by video conference, allowing us to assist clients throughout metropolitan Sydney, regional New South Wales and beyond.'}</> },
  ],

  contact: {
    lede: 'You do not need to have everything worked out before you call. Tell us a little about your situation and we will explain your options in New South Wales, and what each would involve.',
    // As the prototype shows it: the street line and postcode, from the office config.
    address: `${syd.street}, ${syd.suburb} ${syd.state} ${syd.postcode}`,
  },
};
