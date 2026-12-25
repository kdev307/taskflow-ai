import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

/** Next.js points next-env.d.ts at the E2E build folder while it runs. Point it back. */
export default function globalTeardown(): void {
  const file = path.resolve(__dirname, '../next-env.d.ts');
  writeFileSync(file, readFileSync(file, 'utf8').replace('./.next-e2e/', './.next/'));
}
