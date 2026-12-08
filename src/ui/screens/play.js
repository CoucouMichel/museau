/**
 * Écran de jeu : pile de cartes à swiper (ou boutons / flèches du clavier).
 */
import { h, replayClass, wait } from '../../core/dom.js';
import { replace, reset } from '../../core/router.js';
import { screen, topbar, body, footer } from '../components/layout.js';
import { categoryChip } from '../components/categoryChip.js';
import { confirmQuit } from '../components/quitGame.js';
import { icon } from '../icons.js';
import { getGame, finishRound } from '../../game/session.js';
import { currentPlayer, currentRoundNumber, startRound, answerCard } from '../../game/engine.js';
import { getCategory } from '../../data/categories.js';
import { playSound } from '../../core/audio.js';
import { haptic } from '../../core/haptics.js';
import { onAppPause } from '../../core/platform.js';
import { ANSWER, answerLabels, answerSize } from '../labels.js';
import './play.css';

const SWIPE_THRESHOLD = 90; // px
const FLY_MS = 260;


/**
 * Taille du mot selon sa longueur : de 52 px (« Rome ») à 26 px pour les titres
 * d'œuvres de plus de 60 caractères, qui passent alors sur plusieurs lignes.
 */
function wordSize(text) {
  const longest = Math.max(...text.split(/\s+/).map((w) => w.length));
  if (longest > 15) return 'xxs';
  if (longest > 13 || text.length > 36) return 'xs';
  if (longest > 10 || text.length > 22) return 's';
  if (longest > 8 || text.length > 12) return 'm';
  return 'l';
}

/** Taille du thème annoncé sur la carte. */
const themeSize = (text) => (text.length > 36 ? 's' : 'm');

export default {
  id: 'play',
  onBack: (ctx) => ctx.requestQuit?.() ?? confirmQuit(),
  render(_, ctx) {
    const game = getGame();
    if (!game) {
      queueMicrotask(() => reset('home'));
      return screen();
    }
    const player = currentPlayer(game);
    const round = startRound(game);
    const theme = round.theme;
    const cat = getCategory(theme.category);

    let locked = false;
    let done = false;

    // ---------- Éléments ----------
    const scoreVal = h('span', { class: 'score__val' }, '00');
    const scorePill = h(
      'div',
      { class: 'score', 'aria-live': 'polite' },
      h('span', { class: 'kicker' }, 'Groins'),
      scoreVal,
    );

    const dots = h(
      'ol',
      { class: 'progress-dots', 'aria-label': 'Progression' },
      round.deck.map(() => h('li', { class: 'progress-dots__dot' })),
    );

    const labels = answerLabels(theme.theme);

    const makeCard = (extra) =>
      h(
        'div',
        { class: ['play-card', extra], style: { '--cat': cat.color } },
        h(
          'div',
          { class: 'play-card__frame' },
          categoryChip(theme.category),
          h('p', { class: 'play-card__theme', 'data-size': themeSize(theme.theme) }, theme.theme),
          h('p', { class: 'play-card__word' }),
        ),
        h('span', { class: 'stamp stamp--yes', 'aria-hidden': 'true' }, ANSWER.yes),
        h('span', { class: 'stamp stamp--no', 'aria-hidden': 'true' }, ANSWER.no),
      );

    const nextCard = makeCard('play-card--next');
    const card = makeCard('play-card--current');
    card.setAttribute('aria-live', 'polite');
    const deck = h('div', { class: 'deck' }, nextCard, card);

    const timerEl = h('div', { class: 'timer-pill', hidden: !game.timer }, icon('timer'), h('span', null, ''));

    const pauseLayer = h(
      'div',
      { class: 'pause-layer', hidden: true },
      h('div', { class: 'pause-layer__card card' },
        h('h2', null, 'Pause'),
        h('p', null, 'Le chrono est arrêté.'),
        h('button', { class: 'btn btn--primary btn--lg', type: 'button', onClick: () => resumeTimer() }, icon('play_arrow'), h('span', null, 'Reprendre')),
      ),
    );

    // ---------- Rendu des cartes ----------
    function setWord(el, item) {
      const word = el.querySelector('.play-card__word');
      word.textContent = item ? item.text : '';
      word.dataset.size = item ? wordSize(item.text) : 'l';
    }

    function showCurrent() {
      const i = round.index;
      setWord(card, round.deck[i]);
      setWord(nextCard, round.deck[i + 1]);
      nextCard.hidden = i + 1 >= round.deck.length;
      card.style.transition = 'none';
      card.style.transform = '';
      card.style.opacity = '';
      card.classList.remove('play-card--yes', 'play-card--no');
      card.style.setProperty('--drag', 0);
      [...dots.children].forEach((d, k) => d.classList.toggle('progress-dots__dot--current', k === i));
    }

    // ---------- Réponse ----------
    async function commit(saysYes) {
      if (locked || done) return;
      locked = true;
      const index = round.index;
      const res = answerCard(game, saysYes);
      if (!res) return;

      dots.children[index].classList.add(res.correct ? 'progress-dots__dot--ok' : 'progress-dots__dot--ko');
      playSound(res.correct ? 'correct' : 'wrong');
      haptic(res.correct ? 'correct' : 'wrong');
      if (res.correct) {
        scoreVal.textContent = String(round.score).padStart(2, '0');
        replayClass(scorePill, 'score--bump');
      }

      const dir = saysYes ? 1 : -1;
      card.classList.add(saysYes ? 'play-card--yes' : 'play-card--no');
      card.style.transition = `transform ${FLY_MS}ms cubic-bezier(.4,0,.2,1), opacity ${FLY_MS}ms ease`;
      card.style.transform = `translateX(${dir * 130}%) rotate(${dir * 22}deg)`;
      card.style.opacity = '0';
      nextCard.classList.add('play-card--reveal');

      await wait(FLY_MS);
      if (res.finished) return finish();
      // La carte révélée devient la carte courante ; la suivante repart de derrière
      // elle (cachée) puis glisse vers sa place de pile : rien n'apparaît d'un coup.
      nextCard.style.transition = 'none';
      nextCard.classList.remove('play-card--reveal');
      nextCard.style.transform = 'translateY(0) scale(0.94)';
      showCurrent();
      void nextCard.offsetWidth;
      nextCard.style.transition = '';
      nextCard.style.transform = '';
      locked = false;
    }

    function finish() {
      if (done) return;
      done = true;
      clearInterval(timerId);
      const summary = finishRound();
      if (summary) replace('summary', { summary });
    }

    // ---------- Swipe (pointer events : tactile + souris) ----------
    let startX = 0;
    let dx = 0;
    let dragging = false;

    card.addEventListener('pointerdown', (e) => {
      if (locked || done || paused) return;
      dragging = true;
      startX = e.clientX;
      dx = 0;
      card.setPointerCapture(e.pointerId);
      card.style.transition = 'none';
    });
    card.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      card.style.transform = `translateX(${dx}px) rotate(${dx * 0.06}deg)`;
      const p = Math.max(-1, Math.min(1, dx / SWIPE_THRESHOLD));
      card.style.setProperty('--drag', p.toFixed(3));
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      if (Math.abs(dx) >= SWIPE_THRESHOLD) {
        commit(dx > 0);
      } else {
        card.style.transition = 'transform .35s var(--ease-bounce)';
        card.style.transform = '';
        card.style.setProperty('--drag', 0);
      }
    };
    card.addEventListener('pointerup', endDrag);
    card.addEventListener('pointercancel', endDrag);

    const onKey = (e) => {
      if (e.key === 'ArrowRight') commit(true);
      else if (e.key === 'ArrowLeft') commit(false);
    };
    document.addEventListener('keydown', onKey);
    ctx.onCleanup(() => document.removeEventListener('keydown', onKey));

    // ---------- Chrono ----------
    let remaining = game.timer * 1000;
    let last = performance.now();
    let paused = false;
    let lastWhole = null;
    let timerId = null;

    function renderTimer() {
      const s = Math.max(0, Math.ceil(remaining / 1000));
      timerEl.lastChild.textContent = `${s} s`;
      timerEl.classList.toggle('timer-pill--urgent', s <= 5);
      if (s !== lastWhole && s <= 5 && s > 0) {
        haptic('tap');
        replayClass(timerEl, 'timer-pill--tick');
      }
      lastWhole = s;
    }

    function pauseTimer(showLayer = true) {
      if (!game.timer || paused || done) return;
      paused = true;
      if (showLayer) pauseLayer.hidden = false;
    }
    function resumeTimer() {
      if (!paused) return;
      paused = false;
      last = performance.now();
      pauseLayer.hidden = true;
    }

    if (game.timer) {
      renderTimer();
      timerId = setInterval(() => {
        if (paused || done) return;
        const now = performance.now();
        remaining -= now - last;
        last = now;
        renderTimer();
        if (remaining <= 0) finish();
      }, 200);
      ctx.onCleanup(() => clearInterval(timerId));
      ctx.onCleanup(onAppPause(() => pauseTimer(true)));
    }

    // Quitter : on fige le chrono pendant la question.
    ctx.requestQuit = async () => {
      const wasPaused = paused;
      pauseTimer(false);
      await confirmQuit();
      if (!wasPaused && !done && getGame()) resumeTimer();
      return true;
    };

    showCurrent();

    return screen(
      topbar({
        onBack: () => ctx.requestQuit(),
        backIcon: 'close',
        backLabel: 'Quitter la partie',
        center: h(
          'p',
          { class: 'topbar__meta topbar__meta--split' },
          h('span', { class: 'topbar__name' }, player.name),
          h('span', null, ` · Manche ${currentRoundNumber(game)}/${game.roundsPerPlayer}`),
        ),
        right: timerEl,
      }),
      body(h('div', { class: 'play__status' }, dots, scorePill), deck),
      footer(
        h(
          'div',
          { class: 'answer-row', 'data-size': answerSize(labels) },
          h('button', { class: 'answer-btn answer-btn--no', type: 'button', onClick: () => commit(false) }, icon('arrow_back'), h('span', null, labels.no)),
          h('button', { class: 'answer-btn answer-btn--yes', type: 'button', onClick: () => commit(true) }, h('span', null, labels.yes), icon('arrow_forward')),
        ),
      ),
      pauseLayer,
    );
  },
};
