/**
 * Child custody and parenting, Melbourne: /melbourne/child-custody-lawyer/ (D-23).
 * Design hand-off: docs/Melbourne child custody page build.zip (prototype, README.md and
 * REVIEW_NOTES.md). Notes: BUILD-NOTES "Melbourne child custody: build notes".
 *
 * A Victorian page, not a city swap of the Sydney one (D-51): intervention orders, the
 * Magistrates' Court, Victorian support services and the Melbourne and Dandenong registries.
 * Anastasia is author, Tash reviewer. Every office detail comes from the office config, so
 * the page, header, footer and schema all carry the Melbourne NAP. No fees (D-02), no
 * "specialist" (D-05), no quick exit (D-07), no office level (Q-4).
 */
import type { PageModule } from '@/site/types';
import { people } from '@/config/people';
import { graph, webPageNode, breadcrumbNode, officeNode, personNode, faqNode, serviceNode, personId, officeId } from '@/lib/schema';
import { Content } from './content';
import { faq } from './faq';

const title = 'Child Custody Lawyers Melbourne | Parenting Orders | Nolan';
const description = 'Separating and worried about the children? Without a clear plan, arrangements drift or a court decides. Our Melbourne team helps you agree what works.';

export const melbourneChildCustody: PageModule = {
  title,
  description,
  menuCta: 'Talk to us',
  schema: (key) =>
    graph(
      webPageNode(key, { title, description, dateModified: '2026-12-03', about: officeId('melbourne'), author: personId(people.anastasia.slug), reviewedBy: personId(people.tash.slug) }),
      breadcrumbNode(key, ['home', { key: 'melbourneHub', name: 'Melbourne' }, key]),
      officeNode('melbourne'),
      serviceNode(key, {
        name: 'Child custody and parenting arrangements',
        serviceType: 'Family law: parenting arrangements and parenting orders',
        description: 'Advice and representation for parents, grandparents and carers in Victoria on parenting plans, consent orders, family dispute resolution, relocation and parenting proceedings in the Federal Circuit and Family Court of Australia.',
        office: 'melbourne',
        offers: ['Parenting plans', 'Consent orders', 'Parenting orders', 'Relocation'],
      }),
      personNode('anastasia'),
      // Read off the visible FAQ, so the schema is worded exactly as the page (D-47).
      faqNode(key, faq),
    ),
  Content,
};
