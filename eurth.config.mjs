// What this tool is called and where it lives. Read at build time only: astro.config.mjs, the
// frontmatter of .astro pages, tests and tools/. Never import this from a Svelte component or a
// <script>: it pulls in the list of every Eurth tool, and browser code must not carry that
// (HANDBOOK.md, Launch). Hand the component what it needs as props instead.
import { defineSite } from '@eurth/style/build';
import { lineGrid3 } from '@eurth/style/line';

export const site = defineSite({
  // The subdomain, and the tool's id in @eurth/style's tools.json.
  id: 'names',
  name: 'Names',
  url: 'https://names.eurth.org',
  // "<Name>: free online <thing> maker for worldbuilders"
  title: 'Names: free online naming language maker for worldbuilders',
  description: 'A free name generator for worldbuilders that starts from a sound system: set the sounds once, and every place, person and family sounds like the same nation. No account needed.',
  tagline: 'One naming language per nation',
  // What the About window says Names does (HANDBOOK.md, Shell). Names has no keyboard shortcuts of
  // its own, so there is no "keys".
  about: [
    "Set a nation's sounds once: its consonants and vowels, its syllable shapes and a few place endings. Names then makes 24 names at a time from them, eight places, eight people and eight surnames, so the capital, the queen and the fishing village sound like the same country.",
    'Start from one of eight presets, described by feel, or type your own sounds. A cluster you ban never turns up in a name, and the notes say what to loosen when a language is too tight. Star the names you like; take the lot away as Markdown, text or CSV.',
  ],
  pages: [
    { href: '/', label: 'Generator' },
    // Not one of the pages every tool has, so it brings its own icon (HANDBOOK.md, Shell).
    { href: '/presets/', label: 'Presets', icon: lineGrid3 },
    { href: '/guide/', label: 'Guide' },
    { href: '/glossary/', label: 'Glossary' },
  ],
  repo: 'https://github.com/eurth-org/eurth-names',
  ogAlt: 'Names, a naming language maker by Eurth, at names.eurth.org: a name tag carrying the Eurth yurt, beside two columns of place names and given names that sound like one place.',
  // A new batch types itself in with two soft keys, so the footer offers the sound switch.
  sound: true,
});
