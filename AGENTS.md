# AGENTS.md

Instructions for AI coding agents working on TaskFlow, a single-user project and task manager.
See `README.md` for the product, `prd-taskflow.md` for the full requirements and `tasks.md` for the
current state and pending work.

## Layout

- `apps/web`: Next.js 15 frontend, port 3000
- `apps/api`: NestJS 10 and Prisma API, port 3001
- `packages/shared`: Zod schemas, types and constants used by both
- PostgreSQL 16 runs in Docker on port 5434

`web` and `api` never import from each other. Anything they share goes in `packages/shared`.

## Commands

```bash
pnpm db:start        # start PostgreSQL
pnpm dev             # start API and web
pnpm lint            # ESLint, also run by the web build
pnpm typecheck       # type-check every package
pnpm test            # all unit tests
pnpm test:e2e        # E2E tests, on their own ports and database
```

## Safety

- E2E tests delete every project before each test. They use a separate `taskflow_test` database; never
  point them at another one or remove the name check in `apps/web/e2e/env.ts`.
- `pnpm db:migrate:reset` and `pnpm run setup:clean` wipe the database. Ask first.
- Never commit `.env` files or API keys.

## Rules

Read the ones that apply before making changes:

- [Coding standards](.agents/rules/coding-standards.md)
- [Monorepo structure](.agents/rules/monorepo-structure.md)
- [API conventions](.agents/rules/api-conventions.md)
- [Database conventions](.agents/rules/database-conventions.md)
- [Component patterns and theming](.agents/rules/component-patterns.md)
- [Testing standards](.agents/rules/testing-standards.md)

## Skills

Step-by-step guides for common tasks are in `.agents/skills/<name>/SKILL.md`:

- `create-shared-schema`
- `create-nestjs-crud-module`
- `create-nextjs-page`
- `create-form-component`
- `create-list-with-filters`
- `setup-kanban-column`
- `create-e2e-test`
- `commit-changes`

## After You Change

| Changed                         | Then                                                                                                                        |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `packages/shared/src/schemas/`  | Run `pnpm typecheck` and `pnpm test:shared`                                                                                 |
| `apps/api/prisma/schema.prisma` | Run `pnpm db:generate`, create a migration with `pnpm db:migrate`, check the shared schemas and the seed script still match |
| A `*.controller.ts` file        | Check Swagger decorators and `ZodValidationPipe`, then run `pnpm generate:openapi`                                          |
| `postman/openapi.json`          | Re-import it into Postman if you use a collection                                                                           |
| A component                     | Check labels and roles, and look at it in both light and dark themes                                                        |

## Commits

Use conventional commits (`feat:`, `fix:`, `docs:` and so on). Commit or push only when asked, and add no
co-author lines. Follow the `commit-changes` skill.

## MCP Servers

`.agents/mcp.example.json` lists optional Docker, PostgreSQL and Postman servers. None are enabled by
default. Check each package is one you trust before copying it into your tool's MCP config.
