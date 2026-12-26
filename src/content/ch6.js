import { together, radioNews, anguish, smallIsland, homes, jobsAndWorld, flagRaised } from '../art/ch6.js';

export default {
  panels: [
    {
      art: together,
      tag: 'history',
      caption: 'After the war, people wanted to rule themselves. In September 1963, Singapore joined Malaya, Sabah and Sarawak to form a new country: Malaysia.',
    },
    {
      art: radioNews,
      tag: 'history',
      caption: 'But the leaders could not agree on how to live as one country. At 10 a.m. on 9 August 1965, the radio brought shocking news.',
      captionPos: 'bottom',
      bubbles: [{ who: 'Radio', text: 'Singapore is now an independent nation!', x: 34, y: 14, w: 32 }],
    },
    {
      art: anguish,
      tag: 'history',
      caption: 'That day, Prime Minister Lee Kuan Yew spoke on television. He had believed in the union all his adult life. He called it "a moment of anguish", and he wept.',
      captionPos: 'bottom',
    },
    {
      art: smallIsland,
      tag: 'history',
      caption: 'The new country was tiny. It had almost no natural resources. Many families lived in crowded huts, and much of the water came from across the border.',
      bubbles: [{ who: 'Neighbour', text: 'What will happen to us now?', x: 60, y: 36, w: 32 }],
    },
    {
      art: homes,
      tag: 'history',
      caption: 'So people got to work. The housing board had already built more than 50,000 flats in five years. Now it built even more.',
      next: 'Play: Nation Builder',
    },
    { game: 'builder' },
    {
      art: jobsAndWorld,
      tag: 'history',
      caption: 'Swamps in Jurong became factories. In 1967, the first young men were called up for National Service to defend their new home.',
    },
    {
      art: flagRaised,
      tag: 'history',
      caption: 'On 21 September 1965, Singapore became the 117th member of the United Nations. Four languages, many faiths, one people.',
      captionPos: 'bottom',
      sfx: { text: 'MAJULAH SINGAPURA!', x: 14, y: 6, small: true, after: true },
    },
  ],

  facts: {
    record: true,
    legend: [
      '"Singapore fought for independence in 1965." There was no war. It <b>separated from Malaysia</b>, and many people were sad about it.',
      '"It was only a fishing village before 1965." It was already one of the <b>busiest ports</b> in Asia, but it faced poor housing and a lack of jobs.',
      '"One leader did it all." Many people built the country. <b>Lim Kim San</b> led the housing board, and <b>Goh Keng Swee</b> planned the Jurong factories.',
    ],
    history: [
      'The proclamation was read on Radio Singapore at <b>10 a.m. on 9 August 1965</b>. This is why National Day is 9 August.',
      'Water agreements with Johor from 1961 and 1962 were <b>guaranteed</b> when the two countries separated.',
      '<b>Majulah Singapura</b> ("Onward Singapore") was written by <b>Zubir Said</b> in 1958. It is sung in Malay, the national language.',
    ],
    sources: [
      ['NLB Infopedia: Singapore separates from Malaysia', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_2020-08-03_151233.html'],
      ['Roots.sg: Proclamation of Singapore', 'https://www.roots.gov.sg/en/stories-landing/stories/the-singapore-story-through-60-objects/self-government-and-independence/proclaimation/story'],
      ['NLB Infopedia: Housing and Development Board', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_1589_2009-10-26.html'],
      ['Roots.sg: Jurong Industrial Estate', 'https://www.roots.gov.sg/stories-landing/stories/jurong-industrial-estate/story'],
      ['NLB Infopedia: National Service', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_692_2005-02-01.html'],
      ['SG101: Singapore joins the United Nations', 'https://www.sg101.gov.sg/resources/archives/onthisday-singapore-joins-the-united-nations/'],
      ['MFA: Water Agreements', 'https://www.mfa.gov.sg/about-mfa/key-issues/water-agreements/'],
      ['NHB: National Anthem', 'https://www.nhb.gov.sg/what-we-do/our-work/community-engagement/education/resources/national-symbols/national-anthem'],
    ],
  },

  quiz: [
    {
      q: 'How did Singapore become independent in 1965?',
      options: ['It won a war', 'It separated from Malaysia', 'It bought its freedom', 'It joined Britain'],
      answer: 1,
      explain: 'It separated from Malaysia on 9 August 1965, after less than two years together.',
    },
    {
      q: 'Who wrote the national anthem, "Majulah Singapura"?',
      options: ['Lee Kuan Yew', 'Lim Kim San', 'Zubir Said', 'Goh Keng Swee'],
      answer: 2,
      explain: 'Zubir Said wrote it in 1958. It became the national anthem in 1965.',
    },
    {
      q: 'What are the four official languages?',
      options: ['Malay, Mandarin, Tamil and English', 'Malay, Hindi, Thai and English', 'Mandarin, Dutch, Tamil and Malay', 'English, Arabic, Malay and Tamil'],
      answer: 0,
      explain: 'Malay, Mandarin, Tamil and English. Malay is also the national language.',
    },
  ],
};
