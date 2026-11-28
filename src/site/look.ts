/**
 * The colours and fonts of the pictures the site draws, and the tool's mark. A picture can't
 * use custom properties, so the colours are read from @eurth/style's tokens as plain values
 * (HANDBOOK.md, Look). Build time only: pages, tests and tools/.
 */
import { resolveColors } from '@eurth/style';
import tokens from '@eurth/style/tokens.json';
import { generate, newDraw, type Kind } from '../names/generate';
import { formatSounds, type Language } from '../names/model';
import { inTwo, namesPicture, namesPictureAlt, partsPicture, partsPictureAlt, pictureUrl, type Look, type NamesCard, type Part } from '../names/picture';
import { KIND_TITLES } from '../names/describe';

/** Pictures are always Night, like the suite's sharing images. */
export function nightLook(): Look {
  const night = resolveColors(tokens, 'dark');
  return {
    ground: night.surface!,
    card: night['surface-raised']!,
    ink: night.ink!,
    muted: night['ink-muted']!,
    line: night.line!,
    edge: night['line-strong']!,
    highlight: night.highlight!,
    onHighlight: night['on-highlight']!,
    sans: tokens.type.families.sans,
    mono: tokens.type.families.mono,
  };
}

/** The sounds of a language on one line: "l m n r s · a e i o u", without the weights. */
export const soundsLine = (l: Language): string => `${plain(formatSounds(l.consonants))} · ${plain(formatSounds(l.vowels))}`;
const plain = (short: string): string => short.replace(/[*^$]\d+/g, '');

/** A card for a language at a seed: places and people side by side. */
export function languageCard(l: Language, seed: number, title = l.name): NamesCard {
  const batch = generate(l, newDraw(seed));
  return {
    title,
    note: soundsLine(l),
    columns: [
      { heading: KIND_TITLES.place, names: batch.place.names.map((n) => n.text) },
      { heading: KIND_TITLES.given, names: batch.given.names.map((n) => n.text) },
    ],
  };
}

/** A card for one kind of name, as the guide's worked examples show them. */
export const kindCard = (title: string, kind: Kind, names: readonly string[], note?: string): NamesCard => ({ title, note, columns: inTwo(KIND_TITLES[kind], names) });

export interface Picture {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const cardPicture = (card: NamesCard): Picture => ({ src: pictureUrl(namesPicture(card, nightLook())), alt: namesPictureAlt(card), width: 600, height: 400 });
export const wordPicture = (parts: readonly Part[], result = ''): Picture => ({ src: pictureUrl(partsPicture(parts, nightLook(), result)), alt: partsPictureAlt(parts, result), width: 600, height: 300 });
