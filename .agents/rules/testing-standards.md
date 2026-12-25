# Testing Standards — TaskFlow

## Current State

| Layer            | Tool                      | Location                           |
| ---------------- | ------------------------- | ---------------------------------- |
| Shared schemas   | Vitest                    | `packages/shared/src/**/*.spec.ts` |
| Backend services | Jest                      | `apps/api/src/**/*.spec.ts`        |
| Frontend         | Vitest (Node environment) | `apps/web/src/**/*.test.{ts,tsx}`  |
| E2E              | Playwright                | `apps/web/e2e/tests/*.spec.ts`     |

Controllers and React components have no unit tests yet. Component tests need a DOM environment such as
jsdom, which is not installed.

## E2E Isolation

`ApiHelper.cleanup()` deletes every project before each test. To keep development data safe, the settings in
`apps/web/e2e/env.ts` give E2E runs their own API (3101), frontend (3100) and `taskflow_test` database.

- Never hardcode ports 3000 or 3001 in E2E code; import the URLs from `e2e/env.ts`
- Keep the check that the database name ends in `_test`
- Keep `reuseExistingServer: false`

## What to Test

- **Services:** business logic, soft delete, cascade, missing records. Mock `PrismaService`.
- **Controllers:** success, validation errors (400), not found (404), query parameters. Use supertest.
- **Components:** user interaction, validation messages, loading, error and empty states.
- **Schemas:** required fields, limits, enum values, defaults.
- **E2E:** the seven user flows in section 28 of `prd-taskflow.md`. No mocks.

## Conventions

- Backend and shared tests are `*.spec.ts`; frontend tests are `*.test.tsx`; all sit beside their source
- Each E2E test seeds its own data with `ApiHelper` and does not depend on other tests
- Scope selectors to a form or dialog, since button labels repeat across the page
- Wait for expected state with `expect(...)`, not fixed sleeps
