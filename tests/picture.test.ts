import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { CARD_ROWS, inTwo, namesPicture, namesPictureAlt, partsPicture, partsPictureAlt, pictureUrl, type Look } from '../src/names/picture';

const look: Look = { ground: '#002b36', card: '#0d353f', ink: '#fcf6e1', muted: '#bac1b5', line: '#193f47', edge: '#798c88', highlight: '#f2f481', onHighlight: '#002b36', sans: 'system-ui, Arial, sans-serif', mono: 'ui-monospace, Menlo, monospace' };
const texts = (svg: string): string[] => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]!);

describe('a card of names', () => {
  const card = { title: 'Soft and coastal', note: 'l m n · a e', columns: [{ heading: 'Places', names: ['Selunna', 'Liro', 'Maneth', 'Vethmar', 'Extra'] }, { heading: 'People', names: ['Teomir', 'Alisa'] }] };

  it('shows the title, the note, each heading and at most four names a column', () => {
    const svg = namesPicture(card, look);
    expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400"')).toBe(true);
    expect(texts(svg)).toEqual(['Soft and coastal', 'l m n · a e', 'PLACES', 'Selunna', 'Liro', 'Maneth', 'Vethmar', 'PEOPLE', 'Teomir', 'Alisa']);
    expect(CARD_ROWS).toBe(4);
  });

  it('says the same in words', () => {
    expect(namesPictureAlt(card)).toBe('Soft and coastal (l m n · a e). Places: Selunna · Liro · Maneth · Vethmar. People: Teomir · Alisa.');
  });

  it('cuts a long line of sounds before the edge of the card', () => {
    const svg = namesPicture({ ...card, note: 'a '.repeat(60) }, look);
    const note = /font-size="15"[^>]*>([^<]*)</.exec(svg)![1]!;
    expect(note.endsWith('…')).toBe(true);
    // 15px in a monospaced font is about 9px a letter; the card has room for 480px.
    expect(Array.from(note).length * 9).toBeLessThanOrEqual(480);
  });

  it('splits one long list over two columns and reads them as one', () => {
    const names = ['A1', 'B2', 'C3', 'D4', 'E5', 'F6', 'G7', 'H8', 'I9'];
    const columns = inTwo('Places', names);
    expect(columns.map((c) => c.names.length)).toEqual([4, 4]);
    expect(namesPictureAlt({ title: 'T', columns })).toBe('T. Places: A1 · B2 · C3 · D4 · E5 · F6 · G7 · H8.');
    expect(inTwo('Places', ['A1', 'B2'])).toEqual([{ heading: 'Places', names: ['A1', 'B2'] }]);
  });

  it('makes a long name smaller so it stays on the card', () => {
    const size = (svg: string, name: string): number => Number(new RegExp(`font-size="([\\d.]+)"[^>]*>${name}<`).exec(svg)![1]);
    const long = namesPicture({ title: 'T', columns: [{ heading: 'A', names: ['Vethmarholmensdottir'] }, { heading: 'B', names: ['Io'] }, { heading: 'C', names: ['Io'] }] }, look);
    expect(size(long, 'Vethmarholmensdottir')).toBeLessThan(20);
    expect(size(long, 'Io')).toBe(28);
  });

  it('writes whatever it is given as text, never as markup', () => {
    fc.assert(
      fc.property(fc.string({ maxLength: 30 }), fc.array(fc.string({ maxLength: 20 }), { maxLength: 6 }), (title, names) => {
        const svg = namesPicture({ title, note: title, columns: [{ heading: title, names }] }, look);
        const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
        expect(inner.replace(/<(rect|line|text)\b[^<>]*\/?>|<\/text>/g, '')).not.toMatch(/[<>]/);
        expect(decodeURIComponent(pictureUrl(svg).split(',')[1]!)).toBe(svg);
      }),
      { numRuns: 300 },
    );
  });
});

describe('a word in parts', () => {
  const parts = [{ text: 'Kitu', label: 'stem' }, { text: 'ia', label: 'ending', strong: true }];

  it('draws a box a part, the strong one on the highlight, and the joined word under them', () => {
    const svg = partsPicture(parts, look, 'Kitia');
    expect(texts(svg)).toEqual(['Kitu', 'stem', 'ia', 'ending', 'Kitia']);
    expect(svg.match(/<rect [^>]*rx="12"/g)).toHaveLength(2);
    expect(svg).toContain(`fill="${look.highlight}"`);
    expect(svg).toContain(`fill="${look.onHighlight}">ia<`);
  });

  it('says the same in words', () => {
    expect(partsPictureAlt(parts, 'Kitia')).toBe('"Kitu" (stem), "ia" (ending): together, Kitia.');
    expect(partsPictureAlt([{ text: 'sh', label: 'one sound' }, { text: 'o' }])).toBe('"sh" (one sound), "o".');
  });

  it('keeps every box inside the picture', () => {
    fc.assert(
      fc.property(fc.array(fc.record({ text: fc.string({ minLength: 1, maxLength: 12 }), label: fc.string({ maxLength: 12 }) }), { minLength: 1, maxLength: 8 }), (some) => {
        const svg = partsPicture(some, look);
        for (const box of svg.matchAll(/<rect x="([\d.-]+)" y="[\d.]+" width="([\d.]+)"/g)) {
          expect(Number(box[1])).toBeGreaterThanOrEqual(0);
          expect(Number(box[1]) + Number(box[2])).toBeLessThanOrEqual(600);
        }
      }),
      { numRuns: 300 },
    );
  });
});
