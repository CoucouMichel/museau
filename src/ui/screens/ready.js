/**
 * « Passe le téléphone à … » : présente le thème avant la manche, puis compte à rebours.
 */
import { h, wait, replayClass, prefersReducedMotion } from '../../core/dom.js';
import { replace, reset } from '../../core/router.js';
import { screen, topbar, body, footer, button } from '../components/layout.js';
import { avatar } from '../components/snout.js';
import { categoryChip } from '../components/categoryChip.js';
import { confirmQuit } from '../components/quitGame.js';
import { icon } from '../icons.js';
import { getGame } from '../../game/session.js';
import { currentPlayer, currentTheme, currentRoundNumber, isSolo } from '../../game/engine.js';
import { playSound } from '../../core/audio.js';
import { haptic } from '../../core/haptics.js';
import { ANSWER } from '../labels.js';
import './ready.css';

export default {
  id: 'ready',
  onBack: () => confirmQuit(),
  render(_, ctx) {
    const game = getGame();
    if (!game) {
      queueMicrotask(() => reset('home'));
      return screen();
    }
    const player = currentPlayer(game);
    const theme = currentTheme(game);
    let cancelled = false;
    ctx.onCleanup(() => (cancelled = true));

    // Compte à rebours sobre : un disque rose, un chiffre, rien d'autre.
    const countNum = h('span', { class: 'countdown__num' });
    const countdown = h(
      'div',
      { class: 'countdown', 'aria-live': 'assertive' },
      h('div', { class: 'countdown__disc' }, countNum),
    );

    const show = (text, small) => {
      countNum.textContent = text;
      countNum.classList.toggle('countdown__num--word', !!small);
      replayClass(countNum, 'countdown__num--pop');
    };

    async function launch() {
      goBtn.disabled = true;
      el.append(countdown);
      const step = prefersReducedMotion() ? 450 : 650;
      for (const n of ['3', '2', '1']) {
        if (cancelled) return;
        show(n);
        playSound('tick');
        haptic('tap');
        await wait(step);
      }
      if (cancelled) return;
      show('Partez !', true);
      playSound('go');
      await wait(450);
      if (!cancelled) replace('play');
    }

    const goBtn = button({ label: 'C’est parti', size: 'lg', onClick: launch });

    const el = screen(
      topbar({
        onBack: confirmQuit,
        backIcon: 'close',
        backLabel: 'Quitter la partie',
        center: h('p', { class: 'topbar__meta' }, `Manche ${currentRoundNumber(game)} / ${game.roundsPerPlayer}`),
      }),
      body(
        h(
          'div',
          { class: 'ready__player' },
          h(
            'div',
            { class: 'ready__who' },
            h('p', { class: 'eyebrow' }, isSolo(game) ? 'À toi de jouer' : 'Au tour de'),
            avatar(player.color, { size: 48 }),
          ),
          h('h2', { class: 'ready__name', style: { '--chars': Math.max(player.name.length, 4) } }, player.name),
        ),
        h(
          'div',
          { class: 'ready__theme' },
          categoryChip(theme.category),
          h('p', { class: 'eyebrow' }, 'Le thème'),
          h('p', { class: 'ready__theme-text', 'data-size': theme.theme.length > 42 ? 'xs' : theme.theme.length > 30 ? 's' : 'm' }, theme.theme),
        ),
        h(
          'div',
          { class: 'swipe-hint' },
          h('div', { class: 'swipe-hint__side swipe-hint__side--no' }, icon('arrow_back'), h('span', null, ANSWER.no)),
          h('div', { class: 'swipe-hint__hand' }, icon('swipe')),
          h('div', { class: 'swipe-hint__side swipe-hint__side--yes' }, h('span', null, ANSWER.yes), icon('arrow_forward')),
        ),
      ),
      footer(goBtn),
    );
    return el;
  },
};
