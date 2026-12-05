# Roadmap

Names gives a nation one consistent naming language, at names.eurth.org: you set the sounds once, and every place, person and family comes out sounding like the same country. It is door 3 of Eurth's 2026 advent calendar and opens on 12 December 2026 at 00:00 Europe/Brussels.

Three parts: what comes next, what each release added (newest first), and what's not planned.

## Where to pick up

**28 November 2026.** The site is built and meets the handbook of @eurth/style 1.11.0, re-read in full on this day. It passes every check: types (pages and components), 282 tests (the engine's own, the built pages, and the suite's checks, the "Adopted" ones included), the accessibility check on all five pages in both themes, and the smoke test in real Chrome. It is not deployed, and must not be before its door: the launch workflow does that on the evening of 11 December.

What a new session needs to know:

- **The handbook moves.** The nightly run takes each new @eurth/style 1.x by itself, and a release can add duties only a tool can do (1.11.0 did). Before anything else: `git pull`, `npm ci`, then read `node_modules/@eurth/style/roadmap.md` since the version named above, and `HANDBOOK.md`.
- **Use Node 22.23 or later** (CI runs Node 26). Astro refuses older ones.
- **`npm run build` before `npm test`:** the suite's checks and `tests/site.test.ts` read `dist/`.
- **The engine is in `src/names/`**, the generator in `src/tool/Generator.svelte`, the pages in `src/pages/`, and the guide's examples, glossary and sources in `src/content/`. Every page goes through `src/components/Shell.astro`, which gives the suite's `Page` the mark and the tool's lines of "With thanks".
- **The pictures are the tool's own:** `src/names/picture.ts` draws a card of names and a word cut into parts; `src/site/look.ts` gives them the Night colours from the tokens. The mark is `src/assets/mark.svg`, a name tag carrying the yurt; after changing it, run `npm run images`.
- **The profile section follows the handbook, not the brief.** The brief asked for the sound palette, word parts and seed in the `names` section; the handbook says a section is small and its `link` brings the whole design back. So the link carries the palette, the word parts and the seed, and the section holds `link`, `summary`, `language` and, if the person ticks the box, the picked names. Every language fits in a link of under 3,900 characters; a test holds it to that.
- **The brief's "Latinate imperial" preset is called "Stately imperial".** Stijn chose that on 15 November 2026, so that no preset's name leans on a real language. `CLAUDE.md` keeps the brief's wording; don't change the preset back.
- **Never update the snapshot in `tests/__snapshots__/` once the site is live:** it pins the first batch of every preset, and a change there changes every shared link. Until launch it may still be regenerated if a preset is retuned.
- **The property tests use a random seed on every run**, so a run can find a case no run has tried before; the nightly run of 26 November found a one-letter name that way. If one fails, the log gives the seed: `FC_SEED=<seed> npx vitest run tests/properties.test.ts` replays it. On launch night alone the seed is fixed (`tests/setup.ts`), so a newly found corner case can't keep the door shut.
- **No picture of the names to download or copy.** The result is words, so it leaves as a link, a description, Markdown, text, CSV or the language file. The handbook asks for picture downloads only where a tool makes a picture.

Still to confirm with Stijn (none of it blocks the launch):

- **24 at a time** is 8 places, 8 people and 8 surnames.
- **The first page is called "Generator"**, as the brief says; the mock-up's header says "Maker" and has no Presets link.
- **"Lock seed"**, not the mock-up's "Lock sounds". Locked, the seed stays: Generate moves the three columns on under it, and a preset is heard on the same draws.
- **Random** picks another of the eight presets on a seed of its own. It asks first only when the language is one you changed, and "Back to my own language" then brings that one back.
- **The mark** is a name tag carrying the yurt, with a gold string and a gold line where the name goes.
- **A short built-in list of rude words** is filtered from every batch (`src/names/unwanted.ts`, kept in ROT13). The brief didn't ask for it.
- **The guide**: read it once as the person whose name is on it. Its facts are sourced and its examples are tested, but the advice on borrowing from real languages is a matter of judgement.

## Next

- **The launch holds its own door (5 December 2026).** GitHub starts scheduled runs hours late, so `launch.yml` is now scheduled every half hour from noon on 10 December to noon on 12 December, and the suite's doorkeeper (`@eurth/style` 1.16.0) lets the first run that arrives hold the door and open it at 00:00 on the minute. Nothing to do by hand on the night. Still to do once: a rehearsal, `gh workflow run launch.yml -f rehearsal=+4`, which walks the whole path with a pretend door and deploys nothing.
### Before the door (12 December 2026, 00:00 Europe/Brussels)

- **Try it on a real phone and with a screen reader** (VoiceOver): the typing effect, the stars, the "More" sections, Random's question, and the Export card. Also in a live browser: the file downloads and the profile's Load and Save.
- **On 11 December at 22:30 UTC** the launch workflow starts by itself. If it hasn't started by 22:45 UTC, run it by hand (Actions, Launch, Run workflow).
- **After the launch:** delete `.github/workflows/launch.yml`, and move "Built, not yet released" below into a dated release section.

### After launch

- **A table for the sounds:** a row a sound with sliders for its weight and how it leans at the start and end of a word, beside the short written form. Today those are typed (`t*20`, `ng^0`, `h$0`).
- **More of what a nation names:** rivers and mountains with endings of their own, a demonym from the nation's name, and a ruler's regnal name.
- **A neighbour:** a second language derived from the first by a few sound changes, for the nation across the border.
- **Nicknames** as a fourth surname pattern, from a small set of meanings (the tall, the red, the younger).
- **Stress and pronunciation:** mark the stressed syllable, and a rough guide to saying each name.
- **Send to another tool:** open Cities or Dynasty with names from the picked list, once those tools read the profile's `names` section.

## Built, not yet released

Built on 14 and 15 November 2026, and brought up to the handbook of @eurth/style 1.11.0 on 28 November. This becomes the first release's section when the site launches.

- **The language model:** consonants and vowels with weights and leanings (never, seldom, as usual, often at the start and end of a word), syllable shapes with weights, banned clusters, stem lengths, place endings, given-name endings by gender or none, and three surname patterns. Every list has a short written form ("p t*14 ng^0", "CV*60 CVC", "-sen mac- van_") that the text boxes, the link and the exported file share.
- **Names from a seed:** 8 places, 8 people and 8 surnames from a generator of our own, the same in every browser. Each column has its own stream, so re-rolling one leaves the other two alone.
- **Every name has at least two letters,** counted as a reader counts them: a letter with its marks is one.
- **Banned clusters never appear:** kept out while a word is built and checked again on every finished name, endings and affixes included. Property-tested on thousands of made-up languages.
- **Two rules beyond the brief, to keep ban lists short:** vowels only meet between syllables when the language says so; and a sound that never starts a word always follows a vowel, while one that never ends a word is always followed by one. Clusters such as "br" and "rd" are typed as sounds and stay where they belong.
- **Joins that read naturally:** where an ending that starts with a vowel meets a stem that ends in one, the stem gives way (Kitu and -ia make Kitia).
- **Surnames three ways:** from a parent's name, from a place, or from a trade, where each language has its own word for each of 18 trades.
- **Eight presets by feel:** Soft and coastal, Hard highland, Long-vowelled steppe, Stately imperial, Hushed forest, Dry desert, Open island, Clustered north.
- **Checks while you edit:** what stops a language making names, and what is quietly left out.
- **Saving and sharing:** the link, the profile's `names` section, the language as a JSON file that loads back in, the list as Markdown, text and CSV, and a written description.
- **The planet:** a name that spells "Eurth" or "wurld" is spotted, for the gold star.
- **The generator page:** the language in four numbered cards (Sounds, Syllables, Word parts, Name and seed) with the finer points behind "More"; a toolbar with Generate, Random and Lock seed; a card each for places, people and surnames, eight names apiece with a re-roll on each; notes on the language as you edit it.
- **Random:** another preset on a seed of its own. It asks once before replacing a language you changed.
- **Picks:** a star on every name, a picked list for the visit with Copy list and Clear. Nothing is stored.
- **"Save & share" and "Export":** the share row with Copy link, Share, Copy description and Copy Markdown, and the profile's Load and Save beside it; under it, the names as Markdown, text or CSV and the language as a file, to read, copy or download.
- **A mark of its own:** a name tag carrying the Eurth yurt, in front of the name on every page, as the favicon and home-screen icon, and on the sharing image.
- **A new batch types itself in,** letter by letter, in under half a second, with two soft keys if sound is on; all at once for reduced motion. Screen readers hear one line for the batch.
- **The guide:** how naming languages work (sounds, syllables, the rules between them, word parts, why consistency sells a world, borrowing with respect), with ten worked examples that the tests run and eleven sources. Each example is a picture of its names that opens in the generator; a contents list sits beside the text. A warm word and a link for Fantasy Name Generators.
- **A glossary** of 49 terms, twenty of them with a word cut into its parts, and **a presets page** with a tile for each preset: a picture of its names that opens it in the generator.
- **Pictures the tool draws itself:** a card of names and a word in labelled boxes, made at build time from the generator's own output, each with a description as its alt text.
- **Thanks, in the footer of every page:** to Mark Rosenfelder's Language Construction Kit and to Fantasy Name Generators.
- **About, in the tool's own words** (2 December 2026, with @eurth/style 1.15.1): the suite's About window, behind the About pill, the "?" button and the ? key on every page, now says what Names does in two paragraphs of its own, where the search description stood in. Names has no keyboard shortcuts of its own, so the window lists only the suite's two.
- **The shell, the offline copy, the security headers and the launch workflow** from @eurth/style (1.11.0 on 28 November 2026) and its starter template.

## Releases

None yet.

## Not planned

- **Endless lists by theme.** Fantasy Name Generators does that, and does it well. Names makes one language and everything a nation needs from it.
- **Presets named after real languages or peoples.** Presets are described by how they feel. The guide covers how to borrow real patterns with respect.
- **A full constructed language** (grammar, vocabulary, sound changes over time). Names stops at names.
- **Accounts, or languages kept on a server.** A language lives in its link or its file; picks last for the visit.
