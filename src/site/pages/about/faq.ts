/** The page's FAQ as data, read off the visible FAQ so the FAQPage schema always matches it. */
import { offices } from '@/config/offices';

export const faq: Array<{ q: string; a: string }> = [
  { q: "Where are your offices?", a: `Our Sydney office is at ${offices.sydney.addressDisplay}, and our Melbourne office is at ${offices.melbourne.addressDisplay}. We also meet clients by phone and video, so you do not need to live in either city to work with us.` },
  { q: "Will my matter end up in court?", a: "Not necessarily. Many family law matters are resolved through negotiation or mediation, and we work towards agreement first wherever it is safe. If court is needed, we will explain what is involved and represent you through it." },
  { q: "Who will look after my matter?", a: "You will work with one of our family lawyers, supported by the wider team, and you will know who to call with questions. Our Principal, Tash Nolan, oversees the firm's work in both offices." },
  { q: "How much will it cost?", a: "It depends on what your matter needs, so we do not publish a price list. From your first consultation we explain how our fees are calculated and, once we understand the scope of your matter, provide a written estimate. Read about our fees." },
  { q: "What does Doyle's Guide recognition mean?", a: "Doyle's Guide is an independent ranking of Australian lawyers based on peer recommendations from barristers, judges and other lawyers. Firms cannot pay to be included. Our firm and our Principal have been recognised every year since 2023." },
];
