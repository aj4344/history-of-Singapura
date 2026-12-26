import { river, spiritScene, court, challenger, theRock, flyingRock, riverMouth, museum } from '../art/ch2.js';

export default {
  panels: [
    {
      art: river,
      tag: 'legend',
      caption: 'Badang was a poor man who worked hard all day. Every night he set a fish trap in the river. But each morning, he found only bones. Someone was eating his fish!',
      captionPos: 'bottom right',
    },
    {
      art: spiritScene,
      tag: 'legend',
      caption: 'One night he hid and waited. A river spirit with fiery eyes rose from the water. Badang seized it by the beard!',
      captionPos: 'bottom right',
      bubbles: [
        { who: 'River Spirit', text: 'Let me live, and I will grant you one wish!', x: 44, y: 5, w: 36, tail: 'right' },
        { who: 'Badang', text: 'Then make me strong!', x: 8, y: 20, w: 26, tail: 'right' },
      ],
    },
    {
      art: court,
      tag: 'legend',
      caption: 'Badang became so strong that he could pull up great trees. The king of Singapura, Sri Rana Wikrama, heard about him and made him a war chief.',
      captionPos: 'bottom',
    },
    {
      art: challenger,
      tag: 'legend',
      caption: 'His fame crossed the sea. A king in India sent his own champion to test him, with ships full of treasure as the prize.',
      captionPos: 'bottom',
      bubbles: [{ who: 'Champion', text: 'Where is this Badang? Let us see who is stronger!', x: 38, y: 5, w: 40 }],
    },
    {
      art: theRock,
      tag: 'legend',
      caption: 'They were evenly matched, until the last test: a giant rock in front of the king\'s hall. The champion could only lift it to his knees.',
      next: 'Play: The Great Throw',
    },
    { game: 'throw' },
    {
      art: flyingRock,
      tag: 'legend',
      caption: 'The rock flew from the hill all the way to the mouth of the river. The champion handed over the treasure and sailed home.',
      captionPos: 'bottom right',
      sfx: { text: 'WHOOOSH!', x: 12, y: 16 },
    },
    {
      art: riverMouth,
      tag: 'history',
      caption: 'In 1819, workers really did find a huge sandstone boulder at the river mouth. It was about 3 metres tall and covered in writing that no one could read.',
    },
    {
      art: museum,
      tag: 'history',
      caption: 'In 1843 the British blew it up to widen the river mouth. A piece survives in the National Museum of Singapore. Its message is still a mystery.',
      captionPos: 'bottom right',
      bubbles: [{ who: 'Visitor', text: 'Was this Badang\'s rock?', x: 34, y: 5, w: 30 }],
    },
  ],

  facts: {
    legend: [
      'Badang\'s story is in the <b>Sejarah Melayu</b> (Malay Annals). A spirit gave him his strength, and Singapura\'s third king made him a war chief.',
      'He threw the great rock from the palace hill, now Fort Canning, to the mouth of the river.',
      'When he died, the king of Kalinga in India is said to have sent a stone for his grave at Buru.',
    ],
    history: [
      'The <b>Singapore Stone</b> was a real boulder, about 3 metres high and wide, found at the river mouth in <b>June 1819</b>.',
      'It was blown up in <b>1843</b>. One piece is in the National Museum, and <b>no one has ever fully read it</b>.',
      'The Annals never say that Badang\'s rock had writing on it. People linked the two later, and historians still debate it.',
    ],
    sources: [
      ['BiblioAsia: The Origins of Badang the Strongman and the Singapore Stone', 'https://biblioasia.nlb.gov.sg/vol-21/issue-1/apr-jun-2025/origins-badang-strongman-singapore-stone/'],
      ['NLB Infopedia: Singapore Stone', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_43_2005-01-26.html'],
      ['Roots.sg: A Fragment of History', 'https://www.roots.gov.sg/stories-landing/stories/a-fragment-of-history/story'],
    ],
  },

  quiz: [
    {
      q: 'Who gave Badang his great strength in the legend?',
      options: ['A king from India', 'A tiger', 'A river spirit', 'His father'],
      answer: 2,
      explain: 'A river spirit granted his wish after he caught it eating his fish.',
    },
    {
      q: 'What happened to the real Singapore Stone in 1843?',
      options: ['It was blown up', 'It sank in a storm', 'It was sent to India', 'It was buried on a hill'],
      answer: 0,
      explain: 'It was blown up to widen the river mouth. Only pieces were saved.',
    },
    {
      q: 'What does the writing on the Singapore Stone say?',
      options: ['Badang\'s name', 'The king\'s laws', 'A map of the river', 'No one knows'],
      answer: 3,
      explain: 'No one knows. The writing has never been fully read, even after 200 years.',
    },
  ],
};
