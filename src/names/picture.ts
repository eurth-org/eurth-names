/**
 * The pictures Names draws: a card of names, and a word cut into its parts. The written pages
 * (guide, glossary, presets) and the sharing image show what they explain with these, so a
 * picture always holds names the generator really makes.
 *
 * Plain SVG as text, with no page in it. A picture can't use custom properties, so its colours
 * come in as plain values (a Look), which the site reads from @eurth/style's tokens.
 */

export interface Look {
  /** Behind everything. */
  ground: string;
  /** The card the names sit on. */
  card: string;
  ink: string;
  muted: string;
  /** Hairlines between rows. */
  line: string;
  /** The edge of a box. */
  edge: string;
  /** A part that is pointed out, and the letters on it. */
  highlight: string;
  onHighlight: string;
  /** Font families, as CSS writes them. */
  sans: string;
  mono: string;
}

export interface NamesCard {
  /** The language's name, or what the card shows: "Soft and coastal". */
  title: string;
  /** One line under the title, in the short written form: "l m n r s · a e i o u". */
  note?: string;
  columns: { heading: string; names: readonly string[] }[];
}

export const NAMES_PICTURE = { width: 600, height: 400 } as const;
export const PARTS_PICTURE = { width: 600, height: 300 } as const;

/** Rows of names a card has room for. */
export const CARD_ROWS = 4;

const esc = (text: string): string => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const count = (text: string): number => Array.from(text).length;
/** Roughly how wide a line of text is, in the device's own sans: a little over half its size a letter. */
const fits = (text: string, size: number, room: number): number => Math.min(size, Math.floor((room / (Math.max(1, count(text)) * 0.6)) * 10) / 10);
const cut = (text: string, most: number): string => (count(text) > most ? `${Array.from(text).slice(0, most - 1).join('')}…` : text);

const open = (width: number, height: number, look: Look): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="${esc(look.sans)}"><rect width="${width}" height="${height}" fill="${look.ground}"/>`;

/** A card of names: a title, an optional line about the language, and one to three columns. */
export function namesPicture(card: NamesCard, look: Look): string {
  const { width, height } = NAMES_PICTURE;
  const pad = 36;
  const columns = card.columns.slice(0, 3).filter((c) => c.names.length > 0);
  const gap = 28;
  const room = columns.length > 0 ? (width - pad * 2 - 24 * 2 - gap * (columns.length - 1)) / columns.length : 0;
  const top = card.note ? 150 : 124;
  const step = (height - top - pad - 34) / CARD_ROWS;

  let body = `<rect x="${pad}" y="${pad}" width="${width - pad * 2}" height="${height - pad * 2}" rx="12" fill="${look.card}"/>`;
  body += `<text x="${pad + 24}" y="${pad + 44}" font-size="${fits(card.title, 26, width - pad * 2 - 48)}" font-weight="700" fill="${look.ink}">${esc(card.title)}</text>`;
  if (card.note) body += `<text x="${pad + 24}" y="${pad + 72}" font-size="15" font-family="${esc(look.mono)}" fill="${look.muted}">${esc(cut(card.note, 56))}</text>`;

  columns.forEach((column, c) => {
    const x = pad + 24 + c * (room + gap);
    const names = column.names.slice(0, CARD_ROWS);
    const size = Math.min(...names.map((name) => fits(name, 28, room)));
    body += `<text x="${x}" y="${top}" font-size="14" font-weight="700" letter-spacing="1.2" fill="${look.muted}">${esc(column.heading.toUpperCase())}</text>`;
    names.forEach((name, r) => {
      const y = top + 14 + r * step;
      body += `<line x1="${x}" y1="${y}" x2="${x + room}" y2="${y}" stroke="${look.line}" stroke-width="2"/>`;
      body += `<text x="${x}" y="${y + step * 0.68}" font-size="${size}" fill="${look.ink}">${esc(name)}</text>`;
    });
  });
  return `${open(width, height, look)}${body}</svg>`;
}

/** What a card of names shows, in words: the picture's alt text. */
export function namesPictureAlt(card: NamesCard): string {
  // A column without a heading carries on from the one before it.
  const lists: { heading: string; names: string[] }[] = [];
  for (const column of card.columns.slice(0, 3)) {
    const names = column.names.slice(0, CARD_ROWS);
    const last = lists[lists.length - 1];
    if (column.heading === '' && last) last.names.push(...names);
    else if (names.length > 0) lists.push({ heading: column.heading, names: [...names] });
  }
  const said = lists.map((l) => `${l.heading === '' ? '' : `${l.heading}: `}${l.names.join(' · ')}`);
  return `${card.title}${card.note ? ` (${card.note})` : ''}. ${said.join('. ')}.`;
}

/** Splits one list of names over two columns, for a card that shows a single kind. */
export function inTwo(heading: string, names: readonly string[]): NamesCard['columns'] {
  const shown = names.slice(0, CARD_ROWS * 2);
  if (shown.length <= CARD_ROWS) return [{ heading, names: shown }];
  return [
    { heading, names: shown.slice(0, CARD_ROWS) },
    { heading: '', names: shown.slice(CARD_ROWS) },
  ];
}

export interface Part {
  /** The letters in the box. */
  text: string;
  /** A word under the box: "onset", "ending". */
  label?: string;
  /** The part being pointed out. */
  strong?: boolean;
}

/** A word cut into labelled boxes, with the finished word under them when the parts change on joining. */
export function partsPicture(parts: readonly Part[], look: Look, result = ''): string {
  const { width, height } = PARTS_PICTURE;
  const shown = parts.slice(0, 6);
  const letters = shown.reduce((sum, p) => sum + Math.max(2, count(p.text)), 0);
  const gap = 12;
  const size = Math.min(64, Math.floor((width - 72 - gap * (shown.length - 1)) / (letters * 0.62 + shown.length * 0.7)));
  const box = (p: Part): number => Math.max(2, count(p.text)) * size * 0.62 + size * 0.7;
  const total = shown.reduce((sum, p) => sum + box(p), 0) + gap * (shown.length - 1);
  const high = size * 1.6;
  const top = result ? 40 : (height - high - 34) / 2;

  let body = '';
  let x = (width - total) / 2;
  for (const p of shown) {
    const wide = box(p);
    body += `<rect x="${x.toFixed(1)}" y="${top}" width="${wide.toFixed(1)}" height="${high.toFixed(1)}" rx="12" fill="${p.strong ? look.highlight : look.card}" stroke="${p.strong ? look.highlight : look.edge}" stroke-width="2"/>`;
    body += `<text x="${(x + wide / 2).toFixed(1)}" y="${(top + high * 0.68).toFixed(1)}" font-size="${size}" font-weight="${p.strong ? 700 : 400}" text-anchor="middle" fill="${p.strong ? look.onHighlight : look.ink}">${esc(p.text)}</text>`;
    if (p.label) body += `<text x="${(x + wide / 2).toFixed(1)}" y="${(top + high + 28).toFixed(1)}" font-size="${fits(p.label, 18, wide + gap - 4)}" text-anchor="middle" fill="${look.muted}">${esc(p.label)}</text>`;
    x += wide + gap;
  }
  if (result) body += `<text x="${width / 2}" y="${height - 44}" font-size="${fits(result, 44, width - 72)}" font-weight="700" text-anchor="middle" fill="${look.ink}">${esc(result)}</text>`;
  return `${open(width, height, look)}${body}</svg>`;
}

/** What a word in boxes shows, in words. */
export function partsPictureAlt(parts: readonly Part[], result = ''): string {
  const said = parts.slice(0, 6).map((p) => `"${p.text}"${p.label ? ` (${p.label})` : ''}`);
  return `${said.join(', ')}${result ? `: together, ${result}` : ''}.`;
}

/** A picture as an address an <img> can show. */
export const pictureUrl = (svg: string): string => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
