/**
 * Small pictures for the glossary: a word cut into its parts, with the part the term names
 * pointed out. The words are the ones the definitions use, so picture and sentence agree.
 */
import type { Part } from '../names/picture';

export interface TermArt {
  parts: Part[];
  /** The finished word, where joining changes the parts. */
  result?: string;
}

export const GLOSSARY_ART: Readonly<Record<string, TermArt>> = {
  affix: { parts: [{ text: 'Teomir', label: 'name' }, { text: 'sen', label: 'affix', strong: true }] },
  'closed-syllable': { parts: [{ text: 'Tal', label: 'closed', strong: true }, { text: 'ned', label: 'closed', strong: true }] },
  cluster: { parts: [{ text: 'str', label: 'cluster', strong: true }, { text: 'eet' }] },
  coda: { parts: [{ text: 'h', label: 'onset' }, { text: 'o', label: 'nucleus' }, { text: 'lm', label: 'coda', strong: true }] },
  demonym: { parts: [{ text: 'Calderwyn', label: 'place' }, { text: 'ian', label: 'its people', strong: true }] },
  digraph: { parts: [{ text: 'sh', label: 'one sound', strong: true }, { text: 'o' }, { text: 'r' }, { text: 'e' }] },
  diphthong: { parts: [{ text: 'K' }, { text: 'ai', label: 'one vowel', strong: true }] },
  elision: { parts: [{ text: 'Kitu', label: 'stem' }, { text: 'ia', label: 'ending', strong: true }], result: 'Kitia' },
  ending: { parts: [{ text: 'Rola', label: 'stem' }, { text: 'holm', label: 'ending', strong: true }] },
  geminate: { parts: [{ text: 'Selu' }, { text: 'nn', label: 'held twice as long', strong: true }, { text: 'a' }] },
  hiatus: { parts: [{ text: 'L' }, { text: 'e', label: 'vowel', strong: true }, { text: 'a', label: 'vowel', strong: true }, { text: 'h' }] },
  nucleus: { parts: [{ text: 'h', label: 'onset' }, { text: 'o', label: 'nucleus', strong: true }, { text: 'lm', label: 'coda' }] },
  onset: { parts: [{ text: 'h', label: 'onset', strong: true }, { text: 'o', label: 'nucleus' }, { text: 'lm', label: 'coda' }] },
  'open-syllable': { parts: [{ text: 'La', label: 'open', strong: true }, { text: 're', label: 'open', strong: true }, { text: 'do', label: 'open', strong: true }] },
  particle: { parts: [{ text: 'van', label: 'particle', strong: true }, { text: 'Selunna', label: 'place' }] },
  patronymic: { parts: [{ text: 'Teomir', label: "parent's name" }, { text: 'sen', label: 'child of', strong: true }] },
  stem: { parts: [{ text: 'Seluna', label: 'stem', strong: true }, { text: 'holm', label: 'ending' }] },
  suffix: { parts: [{ text: 'Rola', label: 'word' }, { text: 'holm', label: 'suffix', strong: true }] },
  syllable: { parts: [{ text: 'Se', label: 'one' }, { text: 'lun', label: 'two' }, { text: 'na', label: 'three' }] },
  'syllable-shape': { parts: [{ text: 'C', label: 't' }, { text: 'V', label: 'a', strong: true }, { text: 'C', label: 'l' }] },
};
