import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.{js,ts}'],
    // Fixes the property tests' seed on launch night only: see the file.
    setupFiles: ['tests/setup.ts'],
    // The property tests make thousands of languages; leave them room on a busy machine.
    testTimeout: 60_000,
  },
});
