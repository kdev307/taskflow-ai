import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
  test: {
    // Playwright specs live in e2e/ and run with `pnpm test:e2e`
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
