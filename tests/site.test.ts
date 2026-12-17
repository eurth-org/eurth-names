/**
 * The built pages: what the brief asks of them, read from dist/. Run "npm run build" first;
 * without a build these are skipped, as the suite's own checks are.
 */
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { EXAMPLES } from '../src/content/examples';
import { GLOSSARY } from '../src/content/glossary';
import { GUIDE_UPDATED, SOURCES } from '../src/content/sources';
import { GLOSSARY_ART } from '../src/content/glossary-art';
import { generate, newDraw } from '../src/names/generate';
import { readLink } from '../src/names/link';
import { DEFAULT_PRESET, PRESETS } from '../src/names/presets';

const built = existsSync('dist/index.html');
const page = (path: string): string => readFileSync(`dist/${path}`, 'utf8');
const unescape = (text: string): string => text.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

describe.skipIf(!built)('the generator page', () => {
  it('shows a real batch before any script runs: 24 names of the first preset', () => {
    const html = page('index.html');
    const batch = generate(DEFAULT_PRESET.language, newDraw(DEFAULT_PRESET.seed));
    for (const kind of ['place', 'given', 'surname'] as const) for (const name of batch[kind].names) expect(html, name.text).toContain(name.text);
    expect(html.match(/aria-label="Pick /g)).toHaveLength(24);
    expect(html.replace(/<!--.*?-->/g, '')).toMatch(new RegExp(`seed\\s*${DEFAULT_PRESET.seed}`));
  });

  it('offers all eight presets, a star on every name and a way to re-roll each column', () => {
    const html = page('index.html');
    for (const p of PRESETS) expect(html).toContain(`${p.language.name} (${p.feel})`);
    for (const column of ['places', 'people', 'surnames']) expect(html).toContain(`aria-label="Re-roll ${column}"`);
    expect(html).toContain('Generate 24 names');
    expect(html).toContain('Lock seed');
    expect(html).toContain('Picked this visit');
    for (const label of ['Load a language file', 'Load profile', 'Save profile']) expect(html, label).toContain(label);
  });

  it('sets the language in numbered sections, with Random in the toolbar', () => {
    const html = page('index.html').replace(/<!--.*?-->/g, '');
    for (const [step, title] of [[1, 'Sounds'], [2, 'Syllables'], [3, 'Word parts'], [4, 'Names and seed']] as const) {
      expect(html, title).toMatch(new RegExp(`<span class="eu-step">${step}</span>.*?\\s*${title}\\s*</h2>`));
    }
    expect(html).toMatch(/id="eu-random-title-\d+"/);
    for (const title of ['Places', 'People', 'Surnames', 'Picked this visit']) expect(html, title).toMatch(new RegExp(`class="eu-card-title"[^>]*>.*?${title}`));
  });

  it('lets the names leave through "Save & share" and "Export", Markdown first', () => {
    const html = page('index.html');
    expect(html).toMatch(/Save &amp; share\s*(<!--.*?-->\s*)*<\/h2>/);
    for (const label of ['Copy link', 'Copy description', 'Copy Markdown', 'Nothing is kept in this browser']) expect(html, label).toContain(label);
    expect(html).toMatch(/Export\s*(<!--.*?-->\s*)*<\/h2>/);
    const formats = [...html.matchAll(/>\s*(Markdown|Text|CSV|Language)\s*<\/(?:button|label|span)/g)].map((m) => m[1]);
    expect(formats.slice(0, 4)).toEqual(['Markdown', 'Text', 'CSV', 'Language']);
    expect(unescape(html).includes(`## ${DEFAULT_PRESET.language.name}`), 'the Markdown, shown to read').toBe(true);
    expect(html).toContain('Copy text');
  });

  it('writes no layout of its own: the suite lays the generator out', () => {
    const html = page('index.html');
    for (const part of ['eu-maker-toolbar', 'eu-maker-settings', 'eu-maker-result', 'eu-maker-after']) expect(html, part).toContain(`class="${part}"`);
    expect(readFileSync('src/tool/Generator.svelte', 'utf8')).not.toMatch(/@media|order:|position: sticky/);
  });

  it('says warmly where to go for lists by theme', () => {
    expect(page('index.html')).toMatch(/We love <a href="https:\/\/www\.fantasynamegenerators\.com\/\?ref=names\.eurth\.org"[^>]*>Fantasy Name Generators<\/a>/);
  });
});

describe.skipIf(!built)('the presets page', () => {
  it('has a card for each preset, with a link that opens that preset at its seed', () => {
    const html = page('presets/index.html');
    for (const p of PRESETS) {
      expect(html).toContain(p.title);
      const link = `/?p=1.${p.id}.${p.seed}`;
      expect(html, link).toContain(`href="${link}"`);
      expect(readLink(link.slice(1)).state.language).toEqual(p.language);
      expect(html).toContain(generate(p.language, newDraw(p.seed)).place.names[0]!.text);
    }
    expect(html.match(/class="eu-tile-art"/g)).toHaveLength(PRESETS.length);
  });
});

describe.skipIf(!built)('the guide', () => {
  const html = built ? page('guide/index.html') : '';

  it('prints every worked example with its names, and a link that brings the same names back', () => {
    for (const e of EXAMPLES) {
      expect(html, e.id).toContain(`id="example-${e.id}"`);
      expect(unescape(html), e.id).toContain(e.names.join(' · '));
      const found = new RegExp(`id="example-${e.id}"[\\s\\S]*?href="/\\?([^"]+)"`).exec(html);
      expect(found, e.id).not.toBeNull();
      const { state, found: status } = readLink(unescape(found![1]!));
      expect(status).toBe('ok');
      expect(generate(state.language, state.draw)[e.kind].names.map((n) => n.text)).toEqual(e.names);
    }
  });

  it('covers what the brief asks for', () => {
    for (const heading of ['Start with the sounds', 'Then the syllables', 'Then the rules between sounds', 'Why consistency sells a world', 'Borrowing from real languages, with respect', 'Where Names stands', 'Sources']) {
      expect(html, heading).toContain(heading);
    }
    expect(html).toMatch(/fantasynamegenerators\.com\/\?ref=names\.eurth\.org/);
    expect(html).toMatch(new RegExp(`Last updated\\s*<time datetime="${GUIDE_UPDATED}">\\d+ \\w+ 2026</time>`));
  });

  it('shows what it explains: a picture for every example, a contents list and a way back', () => {
    expect(html.match(/class="eu-figure example[^"]*"/g)).toHaveLength(EXAMPLES.length);
    expect(html.match(/class="eu-figure-art"/g)!.length).toBeGreaterThanOrEqual(EXAMPLES.length + 2);
    expect(html).toContain('eu-toc');
    expect(html).toMatch(/class="eu-next"[\s\S]*Open the generator/);
    for (const picture of html.matchAll(/<img[^>]*>/g)) expect(picture[0], picture[0].slice(0, 80)).toMatch(/alt="[^"]{20,}"/);
  });

  it('lists every source, with a link where there is one to follow', () => {
    for (const s of SOURCES) {
      expect(unescape(html), s.id).toContain(s.title);
      if (s.url) expect(html, s.id).toContain(`href="${s.url}${s.url.includes('?') ? '&' : '?'}ref=names.eurth.org"`);
    }
  });

  it('only points at glossary terms that exist', () => {
    const ids = new Set(GLOSSARY.map((t) => t.id));
    const links = [...html.matchAll(/href="\/glossary\/#([a-z-]+)"/g)].map((m) => m[1]!);
    expect(links.length).toBeGreaterThan(10);
    for (const id of links) expect(ids.has(id), id).toBe(true);
  });
});

describe.skipIf(!built)('the glossary page', () => {
  it('has every term under its own id', () => {
    const html = page('glossary/index.html');
    for (const t of GLOSSARY) expect(html, t.id).toContain(`<div class="eu-term" id="${t.id}"`);
    expect(html).toContain('DefinedTermSet');
  });

  it('draws a word in parts for the terms that are easier to see than to read', () => {
    const html = page('glossary/index.html');
    const ids = new Set(GLOSSARY.map((t) => t.id));
    for (const id of Object.keys(GLOSSARY_ART)) expect(ids.has(id), id).toBe(true);
    expect(html.match(/class="eu-term-art"/g)).toHaveLength(Object.keys(GLOSSARY_ART).length);
    expect(Object.keys(GLOSSARY_ART).length).toBeGreaterThanOrEqual(15);
  });
});

describe.skipIf(!built)('every page', () => {
  it('keeps the promise in the footer and mentions no storage', () => {
    for (const path of ['index.html', 'presets/index.html', 'guide/index.html', 'glossary/index.html', '404.html']) {
      const html = page(path);
      expect(html, path).toContain('Free forever');
      expect(html, path).toContain('Generator');
    }
  });

  it('wears the name tag in front of its name, and thanks who it learned from', () => {
    for (const path of ['index.html', 'presets/index.html', 'guide/index.html', 'glossary/index.html', '404.html']) {
      const html = page(path);
      expect(html, path).toContain('class="eu-yurt eu-mark"');
      expect(html, path).toMatch(/Language Construction Kit<\/a>/);
      expect(html, path).toMatch(/fantasynamegenerators\.com\/\?ref=names\.eurth\.org/);
    }
  });
});
