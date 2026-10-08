import ch1 from './ch1.js';

// Chapter list for the map. Chapters without `content` show as "Coming soon".
export const chapters = [
  { n: 1, title: 'The Lion City', era: 'c. 1300', icon: 'crown', content: ch1 },
  { n: 2, title: 'The Strongman', era: '1300s', icon: 'rock' },
  { n: 3, title: 'Attack of the Swordfish', era: '1300s', icon: 'fish' },
  { n: 4, title: 'The Free Port', era: '1819', icon: 'ship' },
  { n: 5, title: 'The Battle of Bukit Chandu', era: '1942', icon: 'shield' },
  { n: 6, title: 'A Nation Is Born', era: '1965', icon: 'flag' },
  { n: 7, title: 'The Lion City Today', era: 'Today', icon: 'bowl' },
];

export const chapterByNumber = (n) => chapters.find((c) => c.n === n);
