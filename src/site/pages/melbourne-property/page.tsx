/**
 * Property settlement, Melbourne: /melbourne/property-settlement/ (D-23, D-67 to D-69).
 * Prototype: export/property-settlement-melbourne.html. Copy: export/melbourne-property-draft-v1.md,
 * word for word. Notes: BUILD-NOTES "Melbourne property settlement: build notes".
 *
 * A Victorian page, not a city swap of the Sydney page (D-51), forked from the Melbourne prenup
 * page (D-55). Anastasia is author, Tash reviewer. The LegalService node lives on the hub and
 * is referenced by @id, not repeated. No priceRange, no alumniOf (D-53).
 */
import type { PageModule } from '@/site/types';
import { abs } from '@/config/routes';
import { offices } from '@/config/offices';
import { people } from '@/config/people';
import { graph, webPageNode, breadcrumbNode, personNode, faqNode, serviceNode, personId } from '@/lib/schema';
import { Content } from './content';
import { faq } from './faq';

const title = 'Property Settlement Lawyers Melbourne | Consent Orders | Nolan';
const description = "Separated and unsure what happens to the house, super and debts? Time limits run, and informal deals don't bind. Our Melbourne team helps you settle it.";

export const melbourneProperty: PageModule = {
  title,
  description,
  menuCta: 'Talk to us',
  schema: (key) =>
    graph(
      webPageNode(key, { title, description, dateModified: '2026-12-13', about: abs(key, 'service'), author: personId(people.anastasia.slug), reviewedBy: personId(people.tash.slug) }),
      breadcrumbNode(key, ['home', { key: 'melbourneHub', name: 'Melbourne' }, key]),
      {
        ...serviceNode(key, {
          name: 'Property settlement',
          serviceType: 'Family law property settlement',
          // The page's approved sub-heading.
          description: 'Considered legal advice to protect your financial interests and help you plan for your future.',
          office: 'melbourne',
        }),
        alternateName: 'Consent orders',
        areaServed: { '@type': 'State', name: offices.melbourne.stateName },
      },
      personNode('anastasia'),
      // Read off the visible FAQ, so the schema is worded exactly as the page (D-47).
      faqNode(key, faq),
    ),
  Content,
};
