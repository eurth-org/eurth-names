import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.{js,ts}'],
    // Replays a property test's seed when asked to: see the file.
    setupFiles: ['tests/setup.ts'],
    // The property tests make thousands of languages; leave them room on a busy machine.
    testTimeout: 60_000,
  },
});
