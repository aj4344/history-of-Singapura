import { bintan, rockView, setSail, storm, calm, beastScene, naming, port } from '../art/ch1.js';

export default {
  panels: [
    {
      art: bintan,
      tag: 'legend',
      caption:
        'Long ago, a prince named Sang Nila Utama ruled from Palembang in Sumatra. One evening, he went hunting on the island of Bintan.',
    },
    {
      art: rockView,
      tag: 'legend',
      caption:
        'Chasing a deer up a hill, he climbed a great rock. Far across the sea, he saw a shore of shining white sand. "That is Temasek," said his men.',
      captionPos: 'bottom right',
      bubbles: [{ who: 'Sang Nila Utama', text: 'What is that land, with sand as white as cloth?', x: 15, y: 9, w: 36 }],
    },
    {
      art: setSail,
      tag: 'legend',
      caption: 'The prince gathered his ships and set sail for Temasek at once.',
    },
    {
      art: storm,
      tag: 'legend',
      caption: 'But halfway across, a terrible storm struck. Waves poured into the ship!',
      sfx: { text: 'KRA-KOOM!', x: 40, y: 22 },
      next: 'Play: Storm Crossing',
    },
    { game: 'storm' },
    {
      art: calm,
      tag: 'legend',
      caption: 'The moment the crown touched the waves, the storm fell silent. The sea turned gold with the dawn.',
    },
    {
      art: beastScene,
      tag: 'legend',
      caption:
        'At the mouth of a river, they saw a strange beast. It was swift and strong, with a red body, a black head and a white breast.',
      sfx: { text: 'WHOOSH!', x: 66, y: 34, small: true },
    },
    {
      art: () => naming('stand'),
      tag: 'legend',
      bubbles: [
        { who: 'Demang Lebar Daun', text: 'Your Highness, I believe that beast was a singa: a lion!', x: 37, y: 7, w: 44, tail: 'right' },
      ],
    },
    {
      art: () => naming('raise'),
      tag: 'legend',
      bubbles: [{ who: 'Sang Nila Utama', text: 'A lion is a good sign. Then this land shall be called…', x: 4, y: 5, w: 52 }],
      sfx: { text: 'SINGAPURA!', x: 30, y: 60, after: true },
    },
    {
      art: port,
      tag: 'history',
      caption:
        'By the 1300s, Singapura was a busy trading port. Archaeologists believe its rulers lived on Bukit Larangan, the "Forbidden Hill." Today it is called Fort Canning Hill.',
      captionPos: 'bottom right',
    },
  ],

  facts: {
    legend: [
      'This story comes from the <b>Sejarah Melayu</b> (Malay Annals), a royal Malay text written in the 1600s, about 300 years after the events.',
      'It tells of Prince Sang Nila Utama, the stormy crossing, the crown given to the sea, and the "lion" at the river mouth. He then ruled as Sri Tri Buana, "Lord of Three Worlds."',
      'The Annals give no dates. The famous year <b>1299</b> is an estimate made by historian William Linehan in 1947.',
    ],
    history: [
      'A port called <b>Temasek</b> really existed. The Chinese traveller <b>Wang Dayuan</b> visited around 1330 and described it, calling it <i>Danmaxi</i>.',
      'Since 1984, archaeologists digging on <b>Fort Canning Hill</b> have found 14th-century Chinese porcelain and Song dynasty coins: signs of a wealthy trading town.',
      '<b>Lions never lived in Singapore.</b> Many historians think the beast was a Malayan tiger, but this is still debated.',
    ],
    sources: [
      ['NLB Infopedia: Sang Nila Utama', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_93_2005-01-26.html'],
      ['NLB Infopedia: Fort Canning Hill', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_8_2004-12-10.html'],
      ['Roots.sg: Archaeological Excavation Site at Fort Canning Park', 'https://www.roots.gov.sg/places/places-landing/places/surveyed-sites/archaeological-excavation-site-at-fort-canning-park'],
      ['Roots.sg: The Land Before 1819', 'https://www.roots.gov.sg/stories-landing/stories/the-land-before-1819/the-land-before-1819'],
      ['NUS: The History of Singapore\'s Wild Tigers', 'https://fass.nus.edu.sg/srn/2022/08/01/the-history-of-singapores-wild-tigers/'],
    ],
  },

  quiz: [
    {
      q: 'What was the island called before it became Singapura?',
      options: ['Melaka', 'Temasek', 'Bintan', 'Palembang'],
      answer: 1,
      explain: 'Temasek. Chinese records from the 1300s call it Danmaxi.',
    },
    {
      q: 'What does "Singapura" mean?',
      options: ['Lion City', 'Island of Gold', 'White Sand Shore', 'Sea Kingdom'],
      answer: 0,
      explain: 'Lion City. It comes from Sanskrit: simha (lion) + pura (city).',
    },
    {
      q: 'Lions never lived in Singapore. What do many historians think the prince really saw?',
      options: ['An elephant', 'A crocodile', 'A Malayan tiger', 'A deer'],
      answer: 2,
      explain: 'A Malayan tiger is the most common guess, though no one knows for sure. The last wild tiger in Singapore was shot in 1930.',
    },
  ],
};
