/**
 * Article topics (D-74). The five practice areas in the main navigation, used to filter the
 * Resources page and to list related guides on each practice page.
 *
 * Each article's topics are set here, not in its JSON: src/content/imported is emptied by
 * `npm run import`, and a topic is our grouping, not something WordPress holds. The first
 * topic is the article's main one (its label on the Resources card); a second one shows it
 * under that filter too. Starting point: each article's old WordPress category (Child Custody
 * and Parenting and Child Support → parenting; Property and Financial Settlements and Spouse
 * Maintenance → property; Divorce and Separation and De Facto Relationships → separation;
 * Financial Agreements → agreements), with the two mediation articles moved to mediation.
 *
 * An article that is not listed here still shows on the Resources page, under "All" only.
 */
import { articleList, type ArticleSummary } from './imported';

export type TopicId = 'parenting' | 'property' | 'separation' | 'agreements' | 'mediation';

export interface Topic {
  id: TopicId;
  /** As in the main navigation. */
  label: string;
  /** For sentences: "guides on parenting and children". */
  phrase: string;
  /** The Resources page fragment that selects this filter: /resources/#<anchor>. */
  anchor: string;
}

/** In main navigation order. */
export const topics: Topic[] = [
  { id: 'parenting', label: 'Parenting & Children', phrase: 'parenting and children', anchor: 'parenting' },
  { id: 'property', label: 'Property & Finances', phrase: 'property and finances', anchor: 'property' },
  { id: 'separation', label: 'Separation & Divorce', phrase: 'separation and divorce', anchor: 'separation-and-divorce' },
  { id: 'agreements', label: 'Financial Agreements', phrase: 'financial agreements', anchor: 'financial-agreements' },
  { id: 'mediation', label: 'Mediation', phrase: 'mediation', anchor: 'mediation' },
];

export const topic = (id: TopicId): Topic => topics.find((t) => t.id === id)!;

const ARTICLE_TOPICS: Record<string, TopicId[]> = {
  // Parenting & Children
  'child-support-the-fundamentals': ['parenting'],
  'co-parenting-at-christmas-your-options-for-a-stress-free-holiday-season': ['parenting'],
  'does-an-apprehended-domestic-violence-order-advo-prevent-me-from-seeing-my-children': ['parenting'],
  'family-law-and-dads-understanding-your-rights': ['parenting'],
  'grandparents-your-rights-to-see-your-grandchildren': ['parenting'],
  'how-do-private-child-support-agreements-work-for-separated-parents': ['parenting'],
  'learning-from-lebanon-children-and-overseas-travel': ['parenting'],
  'mothers-day-for-separated-mums': ['parenting'],
  'negotiating-parenting-arrangements-without-going-to-court': ['parenting', 'mediation'],
  'overseas-child-abduction': ['parenting'],
  'parenting-arrangements-post-separation': ['parenting'],

  // Property & Finances
  'do-i-have-to-pay-spousal-maintenance': ['property'],
  'family-law-property-settlements-is-a-50-50-split-the-starting-point': ['property'],
  'financial-disclosure-in-family-law': ['property'],
  'inheritances-in-family-law': ['property', 'agreements'],
  'stamp-duty-exemptions-in-family-law-property-settlements': ['property'],
  'taxation-issues-arising-in-family-law-property-settlements': ['property'],
  'thats-not-fair-the-truth-about-dividing-your-assets-during-a-separation': ['property'],
  'top-5-myths-about-family-law-property-settlements': ['property', 'agreements'],
  'understanding-spousal-maintenance': ['property'],
  'was-it-a-loan-or-a-gift-big-difference': ['property'],
  'what-happens-to-your-super-when-you-separate': ['property'],
  'why-should-i-formalise-my-property-settlement': ['property', 'agreements'],

  // Separation & Divorce
  '11-questions-to-ask-your-divorce-lawyer-at-your-first-meeting': ['separation'],
  'im-separated-should-i-stay-in-the-family-home-or-should-i-go': ['separation', 'property'],
  'must-read-marriage-advice-from-husband-wife-divorce-lawyers': ['separation'],
  'prepare-financially-for-separation-in-melbourne': ['separation', 'property'],
  'separated-now-what': ['separation'],
  'separation-checklist-melbourne': ['separation'],
  'social-media-and-family-law-think-before-you-post': ['separation'],
  'the-divorce-process-explained': ['separation'],
  'the-family-court-and-de-facto-relationships': ['separation', 'property'],
  'things-to-consider-when-partners-separate': ['separation'],
  'your-essential-checklist-when-getting-a-divorce': ['separation'],

  // Financial Agreements
  'binding-financial-agreements-are-they-worth-the-paper-theyre-written-on': ['agreements', 'property'],

  // Mediation
  'how-to-prepare-for-mediation': ['mediation'],
  'role-of-the-mediator': ['mediation'],
};

export const topicsFor = (slug: string): TopicId[] => ARTICLE_TOPICS[slug] ?? [];

/** Articles under a topic (main or second), newest first, as on the Resources page. */
export const articlesFor = (id: TopicId): ArticleSummary[] => articleList().filter((a) => topicsFor(a.slug).includes(id));
