export interface Post {
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. 2026-12-07 */
  date: string;
  link: string;
}

const posts: Omit<Post, 'link'>[] = [
  {
    slug: 'the-listening-tour-is-overrated',
    title: 'The Listening Tour Is Overrated',
    description:
      'New PMs are told to listen and change nothing for 90 days. But your clearest view of an inherited roadmap comes in the first few weeks, so use it before it fades.',
    date: '2026-12-07',
  },
  {
    slug: 'things-i-believe-in-product-management',
    title: 'Things I Believe (in Product Management)',
    description:
      'Ten short beliefs about product management, from showing over telling to why conviction matters more than speed now that AI makes execution cheap.',
    date: '2026-06-29',
  },
  {
    slug: 'all-in-why-great-pms-think-like-poker-players',
    title: 'All In: Why Great PMs Think Like Poker Players',
    description:
      "Product management isn't roulette. Great PMs play like poker players: reading the table, weighing the odds and knowing when to fold.",
    date: '2026-02-18',
  },
  {
    slug: 'stop-filling-the-jar',
    title: 'Stop Filling the Jar: Why Arbitrary Deadlines Kill Good Software',
    description:
      "Most software deadlines are made up, and teams cut corners to hit them. Start from the problem you're solving, not the date someone promised in the pub.",
    date: '2025-12-19',
  },
  {
    slug: 'why-phase-gate-methodology-isnt-dead',
    title: "Why Phase-Gate Methodology Isn't Dead (It Just Needed Better Software)",
    description:
      'Phase-gates got a bad name from bureaucratic process, but the idea is simple: validate each step before starting the next. It just needed better tools.',
    date: '2025-12-19',
  },
];

export const writing: Post[] = posts.map((post) => ({ ...post, link: `/writing/${post.slug}` }));

export function getPost(slug: string): Post {
  const post = writing.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown post: ${slug}`);
  return post;
}
