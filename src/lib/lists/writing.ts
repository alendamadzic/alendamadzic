export interface Post {
  title: string;
  link: string;
  publishedDate: string;
}

export const writing: Post[] = [
  {
    title: 'The Listening Tour Is Overrated',
    link: '/writing/the-listening-tour-is-overrated',
    publishedDate: '7 Dec 2026',
  },
  {
    title: 'Things I Believe (in Product Management)',
    link: '/writing/things-i-believe-in-product-management',
    publishedDate: '29 Jun 2026',
  },
  {
    title: 'All In: Why Great PMs Think Like Poker Players',
    link: '/writing/all-in-why-great-pms-think-like-poker-players',
    publishedDate: '18 Feb 2026',
  },
  {
    title: 'Stop Filling the Jar: Why Arbitrary Deadlines Kill Good Software',
    link: '/writing/stop-filling-the-jar',
    publishedDate: '19 Dec 2025',
  },
  {
    title: "Why Phase-Gate Methodology Isn't Dead (It Just Needed Better Software)",
    link: '/writing/why-phase-gate-methodology-isnt-dead',
    publishedDate: '19 Dec 2025',
  },
];
