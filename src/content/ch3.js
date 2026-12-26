import { village, attack, legWall, boyIdea, stuck, whispers, redHill, redhillToday } from '../art/ch3.js';

export default {
  panels: [
    {
      art: village,
      tag: 'legend',
      caption: 'Long ago, the people of Singapura lived close to the sea. The sea gave them food, and children played on the sand.',
    },
    {
      art: attack,
      tag: 'legend',
      caption: 'Then one day, the sea attacked. Swordfish leapt from the waves onto the beach, and many people were killed.',
      sfx: { text: 'SPLASH!', x: 8, y: 34 },
      captionPos: 'bottom right',
    },
    {
      art: legWall,
      tag: 'legend',
      caption: 'The king ordered his men to stand in a row and make a wall with their legs. It was a terrible plan. More people died.',
      captionPos: 'bottom',
      bubbles: [{ who: 'King', text: 'Stand firm! Make a wall!', x: 10, y: 7, w: 32 }],
    },
    {
      art: boyIdea,
      tag: 'legend',
      captionPos: 'bottom right',
      caption: 'Then a small boy spoke up.',
      bubbles: [
        { who: 'Boy', text: 'Why use our legs? Use banana trunks! They are soft, so the fish will get stuck.', x: 40, y: 6, w: 42 },
        { who: 'King', text: 'Do as the boy says!', x: 5, y: 12, w: 24, tail: 'right' },
      ],
      next: 'Play: Banana-Trunk Wall',
    },
    { game: 'wall' },
    {
      art: stuck,
      tag: 'legend',
      caption: 'The swordfish drove their sharp noses into the soft trunks and could not get free. Singapura was saved!',
      sfx: { text: 'THUNK!', x: 58, y: 30, small: true },
    },
    {
      art: whispers,
      tag: 'legend',
      caption: 'But the king\'s advisers were afraid of a boy so clever.',
      captionPos: 'bottom',
      bubbles: [{ who: 'Adviser', text: 'If he is this clever now, what will he do when he grows up?', x: 8, y: 16, w: 38, tail: 'right' }],
    },
    {
      art: redHill,
      tag: 'legend',
      caption: 'The king listened to their fear, and the boy was put to death. People said that the hill where he lived turned red, and that the guilt stayed with the land.',
      captionPos: 'bottom',
    },
    {
      art: redhillToday,
      tag: 'history',
      caption: 'There is a real place called Bukit Merah, "Red Hill" in Malay. Today it is a busy neighbourhood, and its MRT station is called Redhill.',
      captionPos: 'bottom',
    },
  ],

  facts: {
    legend: [
      'The <b>Sejarah Melayu</b> tells of the swordfish, the wall of legs, the clever boy and the banana trunks.',
      'It ends with a warning: when the boy was killed, "the guilt of his blood lay upon the country."',
      'The red hill was added by later storytellers. So was the boy\'s name, <b>Hang Nadim</b>. Neither is in the old text.',
    ],
    history: [
      'No record outside the legend shows that swordfish ever attacked Singapore.',
      '<b>Bukit Merah</b> (Red Hill) is a real place, and the story is still told there today.',
      'The Annals were first published in English in <b>1821</b>, translated by John Leyden. Stories like this one were written to teach rulers to be fair.',
    ],
    sources: [
      ['Roots.sg: Attack of the Swordfish', 'https://www.roots.gov.sg/stories-landing/stories/attack-of-the-swordfish/story'],
      ['BiblioAsia: Sejarah Melayu (Malay Annals)', 'https://biblioasia.nlb.gov.sg/vol-11/issue-4/jan-mar-2016/sejarah-malayu-malay-annals'],
      ['University of Hamburg: text of Leyden\'s translation, chapter 10', 'https://www.spaetmittelalter.uni-hamburg.de/java-history/JavaSejarahMel/Java1528.SejarahMelayu.10.html'],
    ],
  },

  quiz: [
    {
      q: 'What did the boy tell the king to use?',
      options: ['Fishing nets', 'Banana trunks', 'Stone walls', 'Big drums'],
      answer: 1,
      explain: 'Banana trunks are soft, so the swordfish got stuck by their noses.',
    },
    {
      q: 'What does "Bukit Merah" mean in Malay?',
      options: ['Fish Beach', 'Clever Boy', 'King\'s House', 'Red Hill'],
      answer: 3,
      explain: 'Red Hill. Bukit means hill and merah means red.',
    },
    {
      q: 'Which part was added by later storytellers?',
      options: ['The hill turning red', 'The swordfish', 'The wall of legs', 'The banana trunks'],
      answer: 0,
      explain: 'The red hill is not in the Malay Annals. The other three are.',
    },
  ],
};
