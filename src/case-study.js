// Fills the case-study figures with scenes drawn by the game's own art code.
import './styles/main.css';
import './styles/case-study.css';
import { chapterByNumber } from './content/chapters.js';
import { el } from './ui/dom.js';

document.querySelectorAll('[data-scene]').forEach((fig) => {
  const [n, panel] = fig.dataset.scene.split(':').map(Number);
  fig.prepend(el(chapterByNumber(n).content.panels[panel - 1].art()));
});
