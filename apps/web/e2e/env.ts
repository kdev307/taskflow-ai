/**
 * E2E tests delete data, so they use their own ports and database, never the development ones.
 */
export const E2E_WEB_URL = 'http://localhost:3100';
export const E2E_API_URL = 'http://localhost:3101';
export const E2E_DATABASE_URL =
  process.env.E2E_DATABASE_URL ||
  'postgresql://taskflow:taskflow@localhost:5434/taskflow_test?schema=public';

const databaseName = new URL(E2E_DATABASE_URL).pathname.slice(1);
if (!databaseName.endsWith('_test')) {
  throw new Error(`E2E database name must end in "_test", but got "${databaseName}"`);
}
