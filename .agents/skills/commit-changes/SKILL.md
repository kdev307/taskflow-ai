---
name: commit-changes
description: Commit work in this repository using its commit pattern. Use when asked to commit, split changes into commits, or push.
---

# Commit Changes

Commit or push only when the user asks. Work on `taskflow/dev` or a feature branch, not `main`.

## Before Committing

1. Run `pnpm lint`, `pnpm typecheck` and `pnpm test`. Run `pnpm test:e2e` after UI or API changes.
   Run E2E by itself, because it temporarily changes `next-env.d.ts`.
2. Review `git status` and `git diff`. Leave out `.env` files, secrets and generated changes to
   `apps/web/tsconfig.tsbuildinfo` and `apps/web/next-env.d.ts`.
3. Update `tasks.md` if the work finishes or adds a task.

## Splitting

- One purpose per commit: do not mix a feature, a fix and unrelated docs
- Keep tests in the same commit as the code they cover
- Order commits so each one passes lint; tooling and build fixes go first
- Stage files by name instead of using `git add .`

## Message

```
<type>: <summary in the imperative, lower case, no full stop>

- <what changed and why, one point per line>
```

- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`, `build`
- Keep the subject and every body line within 100 characters
- Skip the body when the subject says everything
- Use the configured git identity, and add no `Co-Authored-By` or "Generated with" lines

Example:

```
feat: add light and dark theme toggle

- Add a sidebar toggle that remembers the choice and loads without a flash
- Make charts, badges and native controls follow the theme
```

## Hooks

- `pre-commit` runs ESLint and Prettier on staged files and may reformat them
- `commit-msg` checks the message with commitlint
- `pre-push` type-checks every package

If a hook fails, fix the cause. Do not skip it with `--no-verify`.

## Pushing

1. Run `git fetch` and check the remote branch has no commits you are missing.
2. Push the current branch with `git push`. Never force-push unless the user asks.
