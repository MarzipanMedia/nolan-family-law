/**
 * The page's FAQ as data (Tash's copy, 13 Dec 2026). The visible FAQ renders from `faqItems`,
 * and the FAQPage schema reads `faq`, so the two always match.
 * `id` gives a question its own anchor (the "How can we help you?" cards link to two of them).
 * `costsLink` adds the "Talk to us about costs" link under the answer (not part of the schema text).
 */

export const faqItems: Array<{ q: string; paras: string[]; id?: string; costsLink?: boolean }> = [
  {
    q: "Do Courts favour mothers in parenting matters in NSW?",
    paras: [
      "No. Australian family law does not favour either parent on the basis of gender. Parenting arrangements are determined by reference to the children's best interests, including their safety, individual needs and relationships with each parent. There is no automatic entitlement to equal time.",
    ],
  },
  {
    q: "Can I stop my former partner from spending time with our children?",
    paras: [
      "Your children's safety and wellbeing are paramount. Where there are concerns about family violence, abuse, substance misuse or other risks to your children, arrangements may need to be reconsidered.",
      "The appropriate steps will depend on your individual circumstances and whether parenting orders are already in place. We recommend obtaining legal advice promptly before withholding children or changing existing parenting arrangements.",
    ],
  },
  {
    q: "What if my former partner does not comply with our parenting arrangements?",
    paras: [
      "The options available will depend on whether your arrangements are recorded in a parenting plan or legally enforceable parenting orders.",
      "Where parenting orders are not being followed, the Court may make further orders, including orders for make-up time, costs or other consequences, depending on the circumstances.",
      "A parenting plan is not legally enforceable. Our Sydney family lawyers can advise you on the appropriate steps to address non-compliance and provide greater certainty for your family.",
    ],
  },
  {
    q: "How much does a parenting lawyer cost in Sydney?",
    paras: [
      "Legal costs depend on your individual circumstances, the complexity of your parenting matter and the extent of legal work required.",
      "We explain how our fees are calculated from the outset, provide a written estimate of anticipated legal costs and keep you informed of any material changes as your matter progresses.",
    ],
    costsLink: true,
  },
  {
    q: "Can existing parenting orders be changed?",
    id: "faq-changing-orders",
    paras: [
      "Yes, parenting orders may be varied by agreement through further consent orders or, in appropriate circumstances, by applying to the Court.",
      "Where final parenting orders are already in place and agreement cannot be reached, the Court must consider whether there has been a significant change in circumstances and whether reconsidering the orders is in the children's best interests.",
      "Our Sydney family lawyers can advise you on your options where your existing parenting arrangements no longer reflect your children's needs or family circumstances.",
    ],
  },
  {
    q: "At what age can a child decide which parent to live with in NSW?",
    paras: [
      "There is no prescribed age at which a child can independently determine their parenting arrangements while under 18.",
      "The weight given to a child's views will depend on their age, maturity, understanding and individual circumstances. While their views are an important consideration, their best interests remain paramount.",
    ],
  },
  {
    q: "Do I need to attend mediation before going to Court in Sydney?",
    paras: [
      "Family dispute resolution is generally required before applying for parenting orders, and a certificate from an accredited Family Dispute Resolution Practitioner will ordinarily be required.",
      "Exceptions may apply in circumstances involving family violence, child abuse, urgency or an inability to participate effectively.",
      "Our Sydney family lawyers can advise you on these requirements, assist you in preparing for mediation and represent your interests throughout the process, where appropriate.",
    ],
  },
  {
    q: "Can I relocate with my children following separation?",
    id: "faq-relocation",
    paras: [
      "Relocation may have significant implications for your children's relationships, schooling and existing parenting arrangements, whether the proposed move is within NSW, interstate or overseas.",
      "If a proposed relocation would significantly affect existing parenting arrangements, we recommend obtaining legal advice before moving. Agreement from the other parent or Court authorisation may be required.",
      "We can assist you whether you are proposing a relocation or responding to a proposed move by your former partner.",
    ],
  },
  {
    q: "Do I need a lawyer to prepare consent orders?",
    paras: [
      "While you can apply for consent orders without a lawyer, obtaining legal advice can help ensure that your proposed arrangements are clear, practical and appropriately address your children's needs.",
      "Our Sydney family lawyers can assist you in preparing carefully drafted parenting orders that provide greater legal certainty, minimise the potential for future disputes and reflect your children's best interests.",
    ],
  },
];

/** Question and answer text for the FAQPage schema. */
export const faq: Array<{ q: string; a: string }> = faqItems.map((f) => ({ q: f.q, a: f.paras.join(' ') }));
