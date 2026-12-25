# TaskFlow — Project Status and Tasks

Last updated: 25 December 2026

## Current State

The first version is feature complete against `prd-taskflow.md` and runs in development and in Docker.
It is a single-user app with no login, so it is **not ready to be hosted publicly**.

| Area                              | State                                                          |
| --------------------------------- | -------------------------------------------------------------- |
| Projects, tasks, dashboard, board | Working                                                        |
| Search, filters and sorting       | Working                                                        |
| Light and dark themes             | Working, dark by default                                       |
| Lint and type checks              | Passing                                                        |
| Unit tests                        | Passing: 27 shared, 9 API, 8 frontend                          |
| E2E tests                         | Passing: 9, covering all 7 PRD user flows and the theme toggle |
| Production build and Docker       | Working, checked locally only                                  |
| Hosting and CI                    | Not set up                                                     |

## Pending

### High: needed before public hosting

- [ ] Add authentication, or put the app behind a login proxy
- [ ] Replace the default database credentials in `docker/docker-compose.prod.yml` with secrets
- [ ] Set `WEB_ORIGIN` and `NEXT_PUBLIC_API_URL` for the real addresses in the production compose file
- [ ] Set up HTTPS and database backups

### Medium: quality

- [ ] Add a CI workflow that runs lint, type checks, unit tests, E2E tests and the build
- [ ] Add API controller tests (validation, 404s, query parameters)
- [ ] Add React component tests; this needs a DOM environment such as jsdom
- [ ] Fix the hydration warning on the board, probably by giving `DndContext` a fixed `id`
- [ ] Extend the sidebar background to the full page height on desktop
- [ ] Add a favicon

### Low: maintenance

- [ ] Replace `next lint` with the ESLint CLI before Next.js 16 removes it
- [ ] Move the Prisma settings from `package.json` to a Prisma config file before Prisma 7
- [ ] Stop tracking `apps/web/tsconfig.tsbuildinfo`, a generated file that changes on every type check

### Ideas, not in the PRD

- [ ] Screen to restore soft-deleted projects and tasks
- [ ] Pagination for long task lists
- [ ] Accent colour picker

## Done

- [x] Theme toggle that remembers the choice, with light theme colours fixed
- [x] Kiro files replaced with a tool-neutral agent setup (`AGENTS.md`, `.agents/`)
- [x] README rewritten with product overview, screenshots, theming, testing and deployment
- [x] ESLint configuration fixed; lint passes
- [x] Production build, API startup and Docker images fixed; migrations run on start
- [x] Unit tests added for the API and frontend; `pnpm test` passes
- [x] E2E tests moved to their own ports and database, so they no longer delete development data
