import { quietRiver, landing, sultan, treaty, freePort, boom, headcount } from '../art/ch4.js';

export default {
  panels: [
    {
      art: quietRiver,
      tag: 'history',
      caption: '1819. The great port of the 1300s is long gone. Around the Singapore River live a small number of people, some in houses and some in boats. Their leader is the Temenggong, Abdul Rahman.',
    },
    {
      art: landing,
      tag: 'history',
      caption: 'In late January, British ships arrive. Stamford Raffles and William Farquhar work for the East India Company. They want a port on the sea route between India and China.',
      captionPos: 'bottom',
      bubbles: [{ who: 'Raffles', text: 'This may be the very place we need.', x: 42, y: 8, w: 38 }],
    },
    {
      art: sultan,
      tag: 'history',
      caption: 'But who can give permission? Two brothers both claim to be Sultan of Johor. The British choose to recognise the elder one, Tengku Hussein.',
      captionPos: 'bottom',
    },
    {
      art: treaty,
      tag: 'history',
      caption: 'On 6 February 1819, Sultan Hussein, the Temenggong and Raffles sign a treaty. The British may set up a trading post, and will pay both leaders every year.',
      captionPos: 'bottom',
    },
    {
      art: freePort,
      tag: 'history',
      caption: 'Raffles leaves the next day. Farquhar stays to run the new settlement. He sends out word that Singapore is a free port, where ships pay no port duties.',
      captionPos: 'bottom right',
      bubbles: [{ who: 'Farquhar', text: 'Come and trade! No port duties!', x: 34, y: 6, w: 32 }],
      next: 'Play: The Trading Stall',
    },
    { game: 'stall' },
    {
      art: boom,
      tag: 'history',
      caption: 'Bugis, Chinese, Malay, Indian, Arab and European traders all come. In only two years, the settlement grows to about 5,000 people.',
    },
    {
      art: headcount,
      tag: 'history',
      caption: 'In January 1824, the first official count finds 10,683 people. In August that year, a second treaty hands the whole island to the British. Singapore is now a colony.',
      captionPos: 'bottom',
    },
  ],

  facts: {
    record: true,
    legend: [
      '"Raffles founded Singapore." In fact, there was a busy port here <b>500 years earlier</b>, and people were living here when he landed.',
      '"Raffles built it." He left after about ten days. <b>William Farquhar</b> ran the settlement for its first four years.',
      '"The British bought the island in 1819." That first treaty only allowed them a <b>trading post</b>.',
    ],
    history: [
      'The treaty of <b>6 February 1819</b> promised Sultan Hussein 5,000 Spanish dollars a year, and the Temenggong 3,000.',
      'Trade was free of port duties, but some goods such as <b>opium and alcohol</b> were taxed.',
      'In <b>1824</b> there were 10,683 people: 4,580 Malays, 3,317 Chinese, 1,925 Bugis, 756 Indians and small groups of others.',
    ],
    sources: [
      ['NLB Infopedia: Raffles\' landing in Singapore', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_131_2005-01-03.html'],
      ['NLB Infopedia: Temenggong Abdul Rahman', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_2019-08-14_191122.html'],
      ['Roots.sg: The First Resident', 'https://www.roots.gov.sg/stories-landing/stories/the-first-resident/the-first-resident'],
      ['BiblioAsia: Farquhar\'s untold story', 'https://biblioasia.nlb.gov.sg/vol-14/issue-4/jan-mar-2019/fnr-untold-story/'],
      ['BiblioAsia: A history of the census', 'https://biblioasia.nlb.gov.sg/vol-15/issue-4/jan-mar-2020/head-count-history/'],
    ],
  },

  quiz: [
    {
      q: 'What did "free port" mean?',
      options: ['Food was free', 'Ships paid no port duties', 'Anyone could take a ship', 'There were no rules'],
      answer: 1,
      explain: 'Ships paid no port duties, so traders chose Singapore over other ports.',
    },
    {
      q: 'Who ran the settlement in its first years?',
      options: ['Stamford Raffles', 'Sultan Hussein', 'John Leyden', 'William Farquhar'],
      answer: 3,
      explain: 'William Farquhar was the first Resident. Raffles left the day after the treaty.',
    },
    {
      q: 'What did the 1819 treaty give the British?',
      options: ['A trading post', 'The whole island', 'The city of Johor', 'A fleet of ships'],
      answer: 0,
      explain: 'Only a trading post. The whole island was handed over in a second treaty, in 1824.',
    },
  ],
};
