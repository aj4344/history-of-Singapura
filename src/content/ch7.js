import { bay, trainRide, neighbours, hawkers, gardenCity, finale } from '../art/ch7.js';

export default {
  panels: [
    {
      art: bay,
      tag: 'history',
      caption: 'Welcome to Singapore today! By the bay stands the Merlion, with the head of a lion and the body of a fish.',
      captionPos: 'bottom',
      bubbles: [{ who: 'Tourist', text: 'Is the Merlion from the old legend?', x: 6, y: 8, w: 36 }],
    },
    {
      art: trainRide,
      tag: 'history',
      caption: 'The first MRT trains ran in 1987, between just five stations. Now trains cross the whole island.',
      captionPos: 'bottom',
    },
    {
      art: neighbours,
      tag: 'history',
      caption: 'Most families live in flats, side by side with people of other cultures. They visit each other at Hari Raya, Chinese New Year, Deepavali and Christmas.',
      captionPos: 'bottom',
      bubbles: [{ who: 'Neighbour', text: 'Have you eaten? Come, sit!', x: 26, y: 24, w: 30 }],
    },
    {
      art: hawkers,
      tag: 'history',
      caption: 'And everyone loves to eat! In the 1970s and 1980s, thousands of street food sellers moved into hawker centres, where all of Singapore eats together.',
      captionPos: 'bottom',
      next: 'Play: Hawker Match',
    },
    { game: 'hawker' },
    {
      art: gardenCity,
      tag: 'history',
      caption: 'Water was once a worry. Now used water is cleaned until it is safe to drink. In the gardens by the bay, giant Supertrees light up the night.',
      captionPos: 'bottom',
    },
    {
      art: finale,
      tag: 'legend',
      caption: 'Seven hundred years ago, a prince is said to have seen a lion here. There were never any lions. But the name stayed, and the Lion City is still writing its story.',
      captionPos: 'bottom',
      sfx: { text: 'SINGAPURA!', x: 30, y: 8, small: true, after: true },
    },
  ],

  facts: {
    record: true,
    legend: [
      '"The Merlion is an ancient creature." It began as a <b>tourism logo</b> in the 1960s. The statue was unveiled in 1972.',
      'Its lion head recalls <b>Sang Nila Utama\'s</b> story. Its fish body recalls Singapore\'s past by the sea.',
      '"Hawker dishes came from abroad and stayed the same." Migrants brought them, then cooks <b>changed them</b> to suit local tastes.',
    ],
    history: [
      '<b>Hawker culture</b> joined UNESCO\'s list of living heritage on 16 December 2020. It was Singapore\'s first entry.',
      'The first <b>MRT</b> section opened on 7 November 1987, from Yio Chu Kang to Toa Payoh.',
      '<b>NEWater</b>, made from used water, was launched in 2003. The Supertrees at Gardens by the Bay opened in 2012.',
    ],
    sources: [
      ['UNESCO: Hawker culture in Singapore', 'https://ich.unesco.org/en/RL/hawker-culture-in-singapore-community-dining-and-culinary-practices-in-a-multicultural-urban-context-01568'],
      ['Roots.sg: Serving Up a Legacy', 'https://www.roots.gov.sg/stories-landing/stories/serving-up-a-legacy'],
      ['NLB Infopedia: Merlion', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_938_2004-12-27.html'],
      ['NLB Infopedia: Hainanese chicken rice', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_910_2005-01-11.html'],
      ['Roots.sg: The Mass Rapid Transit', 'https://www.roots.gov.sg/stories-landing/stories/the-mass-rapid-transit/story'],
      ['Gardens by the Bay: Our Story', 'https://www.gardensbythebay.com.sg/en/the-gardens/our-story/introduction.html'],
      ['BiblioAsia: The Four Taps', 'https://biblioasia.nlb.gov.sg/vol-14/issue-1/apr-jun-2018/four-taps-sg-water/'],
    ],
  },

  quiz: [
    {
      q: 'Where did the Merlion come from?',
      options: ['The Malay Annals', 'A Chinese temple', 'A sailor\'s song', 'A tourism logo'],
      answer: 3,
      explain: 'It was designed as a tourism logo in the 1960s. The statue followed in 1972.',
    },
    {
      q: 'What joined UNESCO\'s list in 2020?',
      options: ['Hawker culture', 'The MRT', 'The Supertrees', 'The Singapore Stone'],
      answer: 0,
      explain: 'Hawker culture was Singapore\'s first entry on UNESCO\'s list of living heritage.',
    },
    {
      q: 'What is NEWater made from?',
      options: ['Rain from the hills', 'Melted ice', 'Used water that has been cleaned', 'Coconut water'],
      answer: 2,
      explain: 'Used water is cleaned with special filters until it is safe to drink.',
    },
  ],
};
