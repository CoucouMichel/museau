import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { themeLabel, answerLabels, SHORT_THEMES, MAX_BUTTON_LABEL } from '../src/ui/labels.js';

const rows = JSON.parse(readFileSync(new URL('../public/data/themes.json', import.meta.url), 'utf8'));
const themes = [...new Set(rows.map((r) => r.theme))];

describe('libellés des boutons', () => {
  it('garde le thème tel quel jusqu’à 35 caractères', () => {
    expect(themeLabel('Alexandre le Grand')).toBe('Alexandre le Grand');
    expect(answerLabels('Naruto')).toEqual({ yes: 'Naruto', no: 'Pas Naruto' });
  });

  it('a un libellé court pour chaque thème de plus de 35 caractères', () => {
    const long = themes.filter((t) => t.length > MAX_BUTTON_LABEL);
    expect(long.filter((t) => !SHORT_THEMES[t])).toEqual([]);
    for (const t of long) expect(themeLabel(t).length).toBeLessThanOrEqual(MAX_BUTTON_LABEL);
  });

  it('n’a pas de libellé court orphelin', () => {
    expect(Object.keys(SHORT_THEMES).filter((t) => !themes.includes(t))).toEqual([]);
  });

  it('coupe proprement un thème inconnu trop long', () => {
    expect(themeLabel('x'.repeat(60)).length).toBeLessThanOrEqual(MAX_BUTTON_LABEL);
  });
});
