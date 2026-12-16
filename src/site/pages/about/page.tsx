/**
 * About us: /about-us/ (URL unchanged, D-23). Prototype: export/about-us.html, designed
 * 16 Dec 2026 on the "Nolan About Us" canvas.
 *
 * Search: Google sends "family law firm sydney" here (1,162 impressions, position 6.6, last
 * 12 months) and brand searches ("nolan lawyers" 365 at 2.3). The homepage keeps "family
 * lawyers sydney", so this page leads with "family law firm" (D-75).
 *
 * Rules: no "specialist" (D-05), no fees (D-02). Sandra's and Christopher's credentials stay on
 * Our people only (D-73). Founding the firm is not claimed until Tash confirms it.
 */
import type { PageModule } from '@/site/types';
import { graph, webPageNode, breadcrumbNode, officeNode, personNode, faqNode } from '@/lib/schema';
import { Content } from './content';
import { faq } from './faq';

const title = 'Family Law Firm in Sydney & Melbourne | About Nolan';
// Problem, agitation, solution.
const description = "Choosing a family law firm on a hard day is daunting. Meet a Doyle's Guide recognised firm in Sydney and Melbourne that gives calm, plain advice.";

export const about: PageModule = {
  title,
  description,
  menuCta: 'Book a consultation',
  schema: (key) =>
    graph(
      webPageNode(key, { title, description, dateModified: '2026-12-16', type: 'AboutPage' }),
      breadcrumbNode(key, ['home', key]),
      officeNode('sydney'),
      officeNode('melbourne'),
      personNode('tash'),
      personNode('jessica'),
      personNode('anastasia'),
      faqNode(key, faq),
    ),
  Content,
};
