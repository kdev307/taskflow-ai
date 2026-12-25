---
name: create-e2e-test
description: Write a Playwright end-to-end test for a user flow. Use when adding or changing E2E coverage in apps/web/e2e.
---

# Create a Playwright E2E Test

Reference: `apps/web/e2e/tests/user-flows.spec.ts` and `apps/web/e2e/fixtures/api-helper.ts`.

`ApiHelper.cleanup()` deletes every project, so E2E runs use their own ports and `taskflow_test` database.
Read `.agents/rules/testing-standards.md` first.

1. Seed data with `ApiHelper` instead of clicking through the UI.
2. Prefer `getByRole` and `getByLabel`, scoped to the form or dialog when labels repeat.
3. Assert with `await expect(...)`, which retries, instead of fixed sleeps.
4. Keep read-only tests in their own file without `cleanup()`, as `theme.spec.ts` does.

## Validation Checklist

- [ ] Each test seeds what it needs and does not rely on other tests
- [ ] Selectors match exactly one element
- [ ] No arbitrary sleeps
- [ ] URLs come from `e2e/env.ts`, not hardcoded
