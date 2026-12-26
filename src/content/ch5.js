import { warComes, regiment, opiumHill, fourAbreast, lastStand, occupation, remember } from '../art/ch5.js';

export default {
  panels: [
    {
      art: warComes,
      tag: 'history',
      caption: 'December 1941. War comes to Southeast Asia. Bombs fall on Singapore, and Japanese troops move quickly down through Malaya.',
    },
    {
      art: regiment,
      tag: 'history',
      caption: 'By February 1942, the enemy is on the island. In the southwest, along the Pasir Panjang ridge, stand the men of the Malay Regiment.',
      next: 'Play: The Messenger',
    },
    { game: 'messenger' },
    {
      art: opiumHill,
      tag: 'history',
      caption: 'On 13 and 14 February, the fighting reaches Bukit Chandu, "Opium Hill". It was named after an opium factory at its foot. Lieutenant Adnan Saidi leads No. 7 Platoon here.',
      captionPos: 'bottom',
    },
    {
      art: fourAbreast,
      tag: 'history',
      caption: 'Soldiers dressed as Punjabi troops, who were on the British side, march up the road. Adnan sees that they walk four in a row, not three. It is a trick!',
      captionPos: 'bottom right',
      bubbles: [{ who: 'Soldier', text: 'Four in a row? Those are not our men.', x: 24, y: 8, w: 40 }],
    },
    {
      art: lastStand,
      tag: 'history',
      caption: 'The defenders are heavily outnumbered, but they do not give up the hill. Lieutenant Adnan and many of his men lose their lives.',
      captionPos: 'bottom',
    },
    {
      art: occupation,
      tag: 'history',
      caption: 'On 15 February 1942, the British surrender. Singapore is renamed Syonan-to. For three years and seven months, people live with hunger, fear and loss.',
    },
    {
      art: remember,
      tag: 'history',
      caption: 'Today a small museum stands on the hill: Reflections at Bukit Chandu. People come to remember, and to hope for peace.',
      captionPos: 'bottom right',
      bubbles: [{ who: 'Grandfather', text: 'We remember them, so that it never happens again.', x: 14, y: 6, w: 42 }],
    },
  ],

  facts: {
    record: true,
    legend: [
      'Many stories are told about how <b>Lieutenant Adnan</b> died. The army never officially recorded it, and the accounts do not agree.',
      '"The British alone defended Singapore." In fact, Malay, Indian, Australian and Chinese volunteer units fought too.',
      'The messenger in the game is <b>imagined</b>. So are the words the soldiers say.',
    ],
    history: [
      'Adnan led <b>No. 7 Platoon, C Company, 1st Battalion, Malay Regiment</b>. He noticed the disguised soldiers marching four in a row.',
      'Singapore fell on <b>15 February 1942</b>. The surrender was signed at the Ford Factory in Bukit Timah.',
      '<b>Reflections at Bukit Chandu</b> opened on 15 February 2002, exactly 60 years later.',
    ],
    sources: [
      ['NLB Infopedia: Battle of Pasir Panjang', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_1748_2011-01-07.html'],
      ['NLB Infopedia: Adnan Saidi', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_456_2005-01-18.html'],
      ['Roots.sg: Lieutenant Adnan and the Battle of Bukit Chandu', 'https://www.roots.gov.sg/stories-landing/stories/lieutenant-adnan-and-the-battle-of-bukit-chandu/story'],
      ['Roots.sg: Former Ford Factory', 'https://www.roots.gov.sg/places/places-landing/places/national-monuments/former-ford-factory'],
      ['SG101: On this day, Singapore fell', 'https://www.sg101.gov.sg/resources/archives/onthisday-singapore-fell/'],
    ],
  },

  quiz: [
    {
      q: 'How did Lieutenant Adnan see through the disguise?',
      options: ['They spoke Japanese', 'They had no shoes', 'They marched four in a row', 'They carried a flag'],
      answer: 2,
      explain: 'British and allied troops marched in rows of three, not four.',
    },
    {
      q: 'Where does the name "Bukit Chandu" come from?',
      options: ['An opium factory', 'A brave soldier', 'A kind of tree', 'A Malay king'],
      answer: 0,
      explain: 'Chandu means opium. An opium factory stood at the foot of the hill.',
    },
    {
      q: 'How long did the Japanese occupation last?',
      options: ['Seven weeks', 'About one year', 'Ten years', 'About three and a half years'],
      answer: 3,
      explain: 'It lasted three years and seven months, from February 1942 to September 1945.',
    },
  ],
};
