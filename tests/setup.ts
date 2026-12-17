/**
 * The property tests make their languages from a random seed, so each run tries cases no run
 * has tried before. That is how the nightly run of 26 November 2026 found a one-letter name.
 * When one fails, its log gives the seed, and FC_SEED replays it:
 *   FC_SEED=1483334534 npx vitest run tests/properties.test.ts
 */
import fc from 'fast-check';

const asked = Number(process.env.FC_SEED);
if (process.env.FC_SEED && Number.isInteger(asked)) fc.configureGlobal({ seed: asked });
