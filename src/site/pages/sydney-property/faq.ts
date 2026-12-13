/**
 * The page's FAQ as data (Tash's copy, 13 Dec 2026). The visible FAQ renders from `faqItems`,
 * and the FAQPage schema reads `faq`, so the two always match.
 * A paragraph given as an array of strings renders as a bulleted list (joined into the schema text).
 * `costsLink` adds the "Talk to us about costs" link under the answer (not part of the schema text).
 */

export const faqItems: Array<{ q: string; paras: Array<string | string[]>; costsLink?: boolean }> = [
  {
    q: "How long does a property settlement take in Sydney?",
    paras: [
      "The time required to finalise a property settlement depends on the complexity of your financial arrangements, how promptly financial disclosure is provided and whether agreement can be reached. Matters resolved through negotiation or mediation can generally be finalised within 3 to 6 months and contested Court proceedings typically take 18 months to 2 years to determine.",
    ],
  },
  {
    q: "How much does a property settlement cost in Sydney?",
    paras: [
      "Legal costs depend on your individual circumstances, the complexity of your financial arrangements and the work required to resolve your matter.",
      "We explain how our fees are calculated from the outset, provide a written estimate of anticipated legal costs and keep you informed of any material changes as your matter progresses.",
    ],
    costsLink: true,
  },
  {
    q: "Can I get more than half of the property?",
    paras: [
      "Yes. There is no automatic entitlement to an equal division of property. The Court considers each person's financial and non-financial contributions, current and future circumstances, including earning capacity, age, health and responsibilities for caring for children.",
      "The overall property settlement must be just and equitable in your individual circumstances.",
    ],
  },
  {
    q: "Is a 50/50 split the starting point in a property settlement?",
    paras: [
      "No. Australian family law does not prescribe a starting percentage or presume that property should be divided equally. Each property settlement is assessed on its individual circumstances, including the parties' assets, liabilities, contributions and current and future circumstances.",
    ],
  },
  {
    q: "What happens to superannuation in a property settlement?",
    paras: [
      "Superannuation is treated as property for family law purposes and may be divided following separation.",
      "Superannuation accumulated before, during and after the relationship may be taken into account. It can be split between the parties or retained by each person, with the division of other assets adjusted where appropriate.",
      "A superannuation split does not ordinarily allow immediate access to the funds. Complex superannuation arrangements, including defined benefit schemes and self-managed superannuation funds, may require expert valuation and advice.",
    ],
  },
  {
    q: "Can my former partner claim my inheritance?",
    paras: [
      "An inheritance is not automatically excluded from a property settlement. Its treatment will depend on factors including when it was received, its value, how it was used and the parties' broader financial circumstances.",
      "An inheritance received after separation but before your property settlement is finalised may also be taken into account. However, this does not necessarily mean your former partner is entitled to a share of it.",
    ],
  },
  {
    q: "Do I have to sell the family home?",
    paras: [
      "Not necessarily. Depending on your circumstances, one person may retain the family home, refinance the mortgage and pay the other an agreed settlement amount. Alternatively, the property may be sold, or its sale may be deferred for an agreed period.",
      "Your options will depend on your overall property settlement, borrowing capacity, ongoing affordability and, where relevant, your children's housing needs.",
    ],
  },
  {
    q: "What if my former partner is hiding assets?",
    paras: [
      "Both parties have an obligation to provide full and frank financial disclosure.",
      "If there are concerns about undisclosed assets or incomplete financial information, we can assist in seeking further documents, obtaining expert forensic accounting advice and, where appropriate, seeking Court orders or issuing subpoenas in Court proceedings.",
      "A failure to disclose material financial information may also provide grounds for challenging a property settlement that has already been formalised.",
    ],
  },
  {
    q: "We have already divided everything ourselves. Is that enough?",
    paras: [
      "An informal agreement may not provide sufficient legal protection against future financial claims, even if it has been recorded in writing or implemented.",
      "We recommend formalising your property settlement through consent orders or a Binding Financial Agreement to provide greater financial certainty and protection against future claims.",
    ],
  },
  {
    q: "Do I need a lawyer for consent orders?",
    paras: [
      "You can apply for consent orders without a lawyer. However, obtaining legal advice can help you understand the implications of your proposed settlement and ensure the orders are appropriately drafted.",
      "Considerations such as superannuation splitting, property transfers, taxation and stamp duty should be addressed where relevant. The Court must also be satisfied that the proposed property settlement is just and equitable before making the orders.",
    ],
  },
  {
    q: "Can de facto couples apply for a property settlement in NSW?",
    paras: [
      "Yes. Eligible de facto couples have similar property settlement rights to married couples.",
      "Generally, at least one of the following requirements must be satisfied:",
      [
        "Your relationship lasted for at least two years in total.",
        "You have a child of the relationship.",
        "You made substantial contributions and serious injustice would result if an order were not made.",
        "Your relationship was registered under a prescribed State or Territory law.",
      ],
      "Additional geographical requirements apply. De facto couples generally have two years from separation to commence property settlement proceedings.",
    ],
  },
  {
    q: "Who keeps the pets after separation?",
    paras: [
      "Changes to Australian family law that came into effect on 10 June 2025 introduced specific provisions concerning family pets, known as companion animals.",
      "Where agreement cannot be reached, the Court can determine who retains ownership of a companion animal, order its transfer to another consenting person or order its sale.",
      "Relevant considerations include who has cared for the animal, its attachment to each person and any children, each person's ability to care for it in the future, and any history of family violence or animal abuse.",
    ],
  },
];

export const faq: Array<{ q: string; a: string }> = faqItems.map((f) => ({
  q: f.q,
  a: f.paras.map((p) => (Array.isArray(p) ? p.join(' ') : p)).join(' '),
}));
