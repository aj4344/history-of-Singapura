import ch1 from './ch1.js';
import ch2 from './ch2.js';
import ch3 from './ch3.js';
import ch4 from './ch4.js';
import ch5 from './ch5.js';
import ch6 from './ch6.js';
import ch7 from './ch7.js';

// Chapter list for the map. Chapters without `content` show as "Coming soon".
export const chapters = [
  { n: 1, title: 'The Lion City', era: 'c. 1300', icon: 'crown', content: ch1 },
  { n: 2, title: 'The Strongman', era: '1300s', icon: 'rock', content: ch2 },
  { n: 3, title: 'Attack of the Swordfish', era: '1300s', icon: 'fish', content: ch3 },
  { n: 4, title: 'The Free Port', era: '1819', icon: 'ship', content: ch4 },
  { n: 5, title: 'The Battle of Bukit Chandu', era: '1942', icon: 'shield', content: ch5 },
  { n: 6, title: 'A Nation Is Born', era: '1965', icon: 'flag', content: ch6 },
  { n: 7, title: 'The Lion City Today', era: 'Today', icon: 'bowl', content: ch7 },
];

export const chapterByNumber = (n) => chapters.find((c) => c.n === n);
