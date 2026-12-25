# TaskFlow — Task Management Application

TaskFlow is a web app for planning projects and tracking their tasks. It gives one person a clear view of
what needs doing, what is in progress and what is finished, as a dashboard, a searchable list or a
drag-and-drop board.

![TaskFlow dashboard in the dark theme](docs/screenshots/dashboard-dark.png)

**Contents:** [Overview](#product-overview) · [Screenshots](#screenshots) · [Features](#features) ·
[Tech stack](#tech-stack) · [Architecture](#architecture) · [Quick start](#quick-start) ·
[Theming](#theming) · [Scripts](#scripts-reference) · [API](#api-endpoints) · [Data model](#data-model) ·
[Testing](#testing) · [AI agents](#ai-agent-setup) · [Deployment](#deployment) ·
[Known issues](#known-issues) · [Contributing](#contributing)

---

## Product Overview

Work is organised in two levels: **projects**, and the **tasks** inside them. Every task belongs to one
project and has a status, a priority and, if useful, a due date and labels.

| Page            | Route           | What you can do there                                             |
| --------------- | --------------- | ----------------------------------------------------------------- |
| Dashboard       | `/`             | See totals, charts, recent tasks and tasks due in the next 7 days |
| Projects        | `/projects`     | Browse projects with their progress; create, edit and delete them |
| Project details | `/projects/:id` | See one project's progress and tasks, and add tasks to it         |
| Tasks           | `/tasks`        | Search, filter and sort every task                                |
| Task details    | `/tasks/:id`    | See everything about a task, change its status, edit or delete it |
| Board           | `/tasks/board`  | Drag tasks between To Do, In Progress and Completed               |

### Current Scope

TaskFlow is built for a **single user**. It has no login, user accounts or permissions, so anyone who can
reach the app or its API can read and change everything. Do not expose it to the internet as it is.

The full requirements are in [`prd-taskflow.md`](prd-taskflow.md).

---

## Screenshots

|                     | Light                                                                      | Dark                                                                     |
| ------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Dashboard**       | ![Dashboard, light theme](docs/screenshots/dashboard-light.png)            | ![Dashboard, dark theme](docs/screenshots/dashboard-dark.png)            |
| **Projects**        | ![Projects, light theme](docs/screenshots/projects-light.png)              | ![Projects, dark theme](docs/screenshots/projects-dark.png)              |
| **Project details** | ![Project details, light theme](docs/screenshots/project-detail-light.png) | ![Project details, dark theme](docs/screenshots/project-detail-dark.png) |
| **Tasks**           | ![Tasks, light theme](docs/screenshots/tasks-light.png)                    | ![Tasks, dark theme](docs/screenshots/tasks-dark.png)                    |
| **Task details**    | ![Task details, light theme](docs/screenshots/task-detail-light.png)       | ![Task details, dark theme](docs/screenshots/task-detail-dark.png)       |
| **Board**           | ![Board, light theme](docs/screenshots/board-light.png)                    | ![Board, dark theme](docs/screenshots/board-dark.png)                    |
| **New project**     | ![New project, light theme](docs/screenshots/new-project-dialog-light.png) | ![New project, dark theme](docs/screenshots/new-project-dialog-dark.png) |
| **Mobile menu**     | ![Mobile menu, light theme](docs/screenshots/mobile-nav-light.png)         | ![Mobile menu, dark theme](docs/screenshots/mobile-nav-dark.png)         |

---

## Features

### Core Functionality

- **Projects**: Active, Completed or Archived, with task counts and progress; create, view, edit, soft-delete (with cascade to tasks)
- **Tasks**: Full CRUD with title, description, project, status, priority, due date, labels
- **Dashboard**: Project/task statistics, completion rate, status charts, recent tasks, tasks due in the next 7 days
- **Kanban Board**: Drag-and-drop between To Do / In Progress / Completed columns, filters by project and priority, and a status dropdown on each card
- **Task List**: Search by title, filter by project/status/priority, sort by created, updated or due date, or priority
- **Soft Delete**: Records marked with `deletedAt` timestamp, never hard-deleted (there is no restore screen yet)

### UX Features

- Light and dark themes with an emerald accent (toggle in the sidebar; dark by default, choice is remembered)
- Responsive layout (desktop sidebar, mobile hamburger drawer)
- Loading skeletons for every page
- Error boundaries with retry buttons
- Empty states with call-to-action buttons
- Toast notifications (top-right) for all mutations
- Confirmation dialogs for destructive actions
- URL-based filter state (shareable/bookmarkable)
- Inline status change on task details (no save button needed)
- Optimistic updates on Kanban drag-and-drop

### Backend Features

- Zod validation (shared schemas used by both frontend and backend)
- Standard response envelope: `{ data, meta: { timestamp } }`
- Consistent error format: `{ error: { statusCode, message, details? } }`
- Swagger/OpenAPI docs at `/api/docs`
- Soft delete with cascade (project → tasks)
- Search, filter, sort via query parameters
- UUID primary keys, automatic timestamps

---

## Tech Stack

| Layer          | Technology                                                                                                              |
| -------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Frontend       | Next.js 15 (App Router), React 19, TanStack Query, React Hook Form, dnd-kit, Recharts, Tailwind CSS, shadcn/ui patterns |
| Backend        | NestJS 10, Prisma ORM, PostgreSQL 16, Swagger/OpenAPI                                                                   |
| Shared         | Zod schemas, TypeScript types, constants (`@taskflow/shared`)                                                           |
| Monorepo       | Turborepo, pnpm workspaces                                                                                              |
| Testing        | Vitest (unit), Playwright (E2E)                                                                                         |
| Infrastructure | Docker Compose, Husky, lint-staged, conventional commits                                                                |
| Dev Tooling    | ESLint 9 (flat config), Prettier, commitlint                                                                            |

---

## Architecture

```
Frontend (Next.js :3000)
    ↓ REST API calls
Backend (NestJS :3001)
    ↓ Prisma ORM
Database (PostgreSQL :5434)
```

### Monorepo Structure

```
taskflow/
├── apps/
│   ├── web/                    # Next.js frontend (App Router)
│   │   ├── src/app/            # Pages (Dashboard, Projects, Tasks, Board)
│   │   ├── src/components/     # UI components (shadcn/ui patterns)
│   │   ├── src/lib/            # API client, providers, utilities
│   │   ├── e2e/                # Playwright E2E tests
│   │   └── playwright.config.ts
│   └── api/                    # NestJS backend
│       ├── src/modules/        # Feature modules (projects, tasks, dashboard)
│       ├── src/common/         # Pipes, filters, interceptors
│       ├── src/prisma/         # PrismaService + soft delete helpers
│       └── prisma/             # Schema, migrations, seed
├── packages/
│   └── shared/                 # Shared Zod schemas, types, constants
├── docker/                     # Docker configs (dev + production)
├── postman/                    # Generated OpenAPI spec
├── docs/screenshots/           # Screenshots used in this README
├── AGENTS.md                   # Instructions for AI coding agents
├── .agents/                    # Agent rules, skills and MCP example
└── .husky/                     # Git hooks
```

---

## Quick Start

### Prerequisites

- **Node.js** >= 20
- **pnpm** >= 9 (`npm install -g pnpm`)
- **Docker** (for PostgreSQL)

### First-Time Setup

```bash
# Clone and enter the project
git clone <repository-url> taskflow-ai
cd taskflow-ai

# Create the environment files (Prisma reads the one in apps/api)
cp .env.example .env
cp .env.example apps/api/.env

# Run the full setup (install deps, start DB, migrate, seed)
pnpm run setup
```

Use `pnpm run setup`, not `pnpm setup`, which is a built-in pnpm command. The same goes for `doctor`.

This does:

1. `pnpm install` — installs all dependencies
2. `pnpm db:start` — starts PostgreSQL in Docker (port 5434)
3. `pnpm db:generate` — generates Prisma client
4. `pnpm db:migrate` — applies database migrations
5. `pnpm db:seed` — seeds 3 projects + 18 tasks

### Start Development

```bash
# Start all services (DB must be running)
pnpm dev
```

This starts:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Swagger Docs**: http://localhost:3001/api/docs

### Verify Everything Works

```bash
pnpm run doctor
```

---

## Theming

Switch between light and dark with the sun/moon button at the top of the sidebar. On mobile, open the menu
first. Dark is the default, and your choice is saved in the browser.

### Changing the Colours

The colour theme is a set of CSS variables in `apps/web/src/styles/globals.css`: `:root` holds the light
theme and `.dark` the dark one. To change the accent from emerald to blue, for example, edit two variables
in each block:

```css
:root {
  --primary: 221 83% 53%;
  --ring: 221 83% 53%;
}

.dark {
  --primary: 217 91% 65%;
  --ring: 217 91% 65%;
}
```

Buttons, links, active navigation, progress bars and focus rings all follow. Colours that carry meaning do
not, and are set separately:

- Chart colours: `apps/web/src/components/dashboard/dashboard-charts.tsx`
- Dashboard icons: `apps/web/src/app/dashboard-client.tsx`
- Priority and completed badges: `apps/web/src/components/ui/badge.tsx`

---

## Scripts Reference

### Development

| Script         | Description                             |
| -------------- | --------------------------------------- |
| `pnpm dev`     | Start all apps concurrently (API + Web) |
| `pnpm dev:api` | Start only the NestJS API               |
| `pnpm dev:web` | Start only the Next.js frontend         |

### Build

| Script              | Description              |
| ------------------- | ------------------------ |
| `pnpm build`        | Build all packages       |
| `pnpm build:api`    | Build only the API       |
| `pnpm build:web`    | Build only the frontend  |
| `pnpm build:shared` | Build the shared package |

### Code Quality

| Script              | Description                        |
| ------------------- | ---------------------------------- |
| `pnpm lint`         | Run ESLint across all packages     |
| `pnpm typecheck`    | TypeScript type-check all packages |
| `pnpm format`       | Format all files with Prettier     |
| `pnpm format:check` | Check formatting without fixing    |

### Testing

| Script                 | Description                                                  |
| ---------------------- | ------------------------------------------------------------ |
| `pnpm test`            | Run all unit tests                                           |
| `pnpm test:shared`     | Run shared package schema tests                              |
| `pnpm test:api`        | Run API unit tests                                           |
| `pnpm test:web`        | Run frontend unit tests                                      |
| `pnpm test:e2e`        | Run Playwright E2E tests (headless), see [Testing](#testing) |
| `pnpm test:e2e:headed` | Run E2E tests with visible browser                           |

### Database

| Script                  | Description                                 |
| ----------------------- | ------------------------------------------- |
| `pnpm db:start`         | Start PostgreSQL container                  |
| `pnpm db:stop`          | Stop PostgreSQL container                   |
| `pnpm db:restart`       | Restart PostgreSQL                          |
| `pnpm db:migrate`       | Run pending Prisma migrations               |
| `pnpm db:migrate:reset` | **Wipes the DB** and re-runs all migrations |
| `pnpm db:seed`          | Seed database with demo data                |
| `pnpm db:studio`        | Open Prisma Studio (visual DB editor)       |
| `pnpm db:generate`      | Regenerate Prisma client                    |
| `pnpm db:push`          | Push schema changes without migration       |

### Infrastructure

| Script              | Description                      |
| ------------------- | -------------------------------- |
| `pnpm infra:up`     | Start all infrastructure (DB)    |
| `pnpm infra:down`   | Stop all infrastructure          |
| `pnpm infra:status` | Show running TaskFlow containers |
| `pnpm infra:logs`   | Tail PostgreSQL container logs   |

### Docker (Production)

| Script                  | Description                            |
| ----------------------- | -------------------------------------- |
| `pnpm docker:dev`       | Start dev DB container                 |
| `pnpm docker:prod`      | Build & start full stack in containers |
| `pnpm docker:prod:down` | Stop production containers             |
| `pnpm docker:prod:logs` | Tail production container logs         |

### Setup & Maintenance

| Script             | Description                                           |
| ------------------ | ----------------------------------------------------- |
| `pnpm run setup`   | Full first-time setup (install + DB + migrate + seed) |
| `pnpm setup:clean` | Wipe DB volume and re-setup from scratch              |
| `pnpm run doctor`  | Health check (tools, DB, types, ports)                |
| `pnpm clean`       | Remove all node_modules and build outputs             |
| `pnpm clean:turbo` | Remove Turbo cache                                    |
| `pnpm reset`       | Clean + reinstall dependencies                        |

### Services

| Script                 | Description                            |
| ---------------------- | -------------------------------------- |
| `pnpm services:start`  | Start DB and show connection info      |
| `pnpm services:stop`   | Stop all services                      |
| `pnpm services:status` | Show running containers + ports in use |

### OpenAPI / Postman

| Script                  | Description                                    |
| ----------------------- | ---------------------------------------------- |
| `pnpm generate:openapi` | Generate OpenAPI spec → `postman/openapi.json` |

---

## API Endpoints

Base URL: `http://localhost:3001`. Interactive docs are at `/api/docs`.

Successful responses look like `{ "data": ..., "meta": { "timestamp": "..." } }`. Errors look like
`{ "error": { "statusCode": 400, "message": "...", "details": [{ "field": "name", "message": "..." }] } }`.

```bash
curl -X POST http://localhost:3001/api/projects \
  -H 'Content-Type: application/json' \
  -d '{"name": "Website Redesign"}'
```

### Health

| Method | Path          | Description  |
| ------ | ------------- | ------------ |
| GET    | `/api/health` | Health check |

### Projects

| Method | Path                | Description                           |
| ------ | ------------------- | ------------------------------------- |
| POST   | `/api/projects`     | Create project                        |
| GET    | `/api/projects`     | List all projects (with task counts)  |
| GET    | `/api/projects/:id` | Get project details (with tasks)      |
| PATCH  | `/api/projects/:id` | Update project                        |
| DELETE | `/api/projects/:id` | Soft-delete project (+ cascade tasks) |

### Tasks

| Method | Path                    | Description                       |
| ------ | ----------------------- | --------------------------------- |
| POST   | `/api/tasks`            | Create task                       |
| GET    | `/api/tasks`            | List tasks (search, filter, sort) |
| GET    | `/api/tasks/:id`        | Get task details                  |
| PATCH  | `/api/tasks/:id`        | Update task                       |
| PATCH  | `/api/tasks/:id/status` | Update task status only           |
| DELETE | `/api/tasks/:id`        | Soft-delete task                  |

**Query Parameters** for `GET /api/tasks`:

- `search` — partial title match (case-insensitive)
- `projectId` — filter by project UUID
- `status` — `TODO`, `IN_PROGRESS`, `COMPLETED`
- `priority` — `LOW`, `MEDIUM`, `HIGH`
- `sortBy` — `createdAt`, `updatedAt`, `dueDate`, `priority`
- `sortOrder` — `asc`, `desc`

### Dashboard

| Method | Path             | Description                         |
| ------ | ---------------- | ----------------------------------- |
| GET    | `/api/dashboard` | Stats, recent tasks, upcoming tasks |

---

## Data Model

### Project

| Field       | Type        | Required | Description                               |
| ----------- | ----------- | -------- | ----------------------------------------- |
| id          | UUID        | auto     | Primary key                               |
| name        | string(255) | yes      | Project name                              |
| description | text        | no       | Project description (max 1000 characters) |
| status      | enum        | yes      | ACTIVE, COMPLETED, ARCHIVED               |
| createdAt   | datetime    | auto     | Creation timestamp                        |
| updatedAt   | datetime    | auto     | Last update timestamp                     |
| deletedAt   | datetime    | auto     | Soft-delete timestamp (null = active)     |

### Task

| Field       | Type        | Required | Description                                |
| ----------- | ----------- | -------- | ------------------------------------------ |
| id          | UUID        | auto     | Primary key                                |
| title       | string(255) | yes      | Task title                                 |
| description | text        | no       | Detailed description (max 2000 characters) |
| projectId   | UUID (FK)   | yes      | Belongs to a project                       |
| status      | enum        | yes      | TODO, IN_PROGRESS, COMPLETED               |
| priority    | enum        | yes      | LOW, MEDIUM, HIGH                          |
| dueDate     | datetime    | no       | Due date                                   |
| labels      | string[]    | no       | Tags/labels (max 10)                       |
| createdAt   | datetime    | auto     | Creation timestamp                         |
| updatedAt   | datetime    | auto     | Last update timestamp                      |
| deletedAt   | datetime    | auto     | Soft-delete timestamp                      |

---

## Environment Variables

Copy `.env.example` to both `.env` and `apps/api/.env`, and adjust if needed. The frontend uses
`http://localhost:3001` unless you set `NEXT_PUBLIC_API_URL` in `apps/web/.env`.

```env
# Database (PostgreSQL via Docker)
DATABASE_URL=postgresql://taskflow:taskflow@localhost:5434/taskflow?schema=public

# API
API_PORT=3001
API_URL=http://localhost:3001
WEB_ORIGIN=http://localhost:3000

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001
```

---

## Testing

| Suite          | Command         | Covers                                                      |
| -------------- | --------------- | ----------------------------------------------------------- |
| All unit tests | `pnpm test`     | Shared schemas, API services, frontend API client and theme |
| E2E            | `pnpm test:e2e` | The 7 user flows in the PRD, and the theme toggle           |

E2E tests need the PostgreSQL container running (`pnpm db:start`). They start their own API and frontend on
ports 3101 and 3100 and create a separate `taskflow_test` database, so your development data is safe and
`pnpm dev` can keep running. To use another database, set `E2E_DATABASE_URL`; its name must end in `_test`.

Playwright needs a browser. Either install one with
`pnpm --filter @taskflow/web exec playwright install chromium`, or use your own Chrome:

```bash
PLAYWRIGHT_CHANNEL=chrome pnpm test:e2e
```

---

## AI Agent Setup

The project includes instructions for AI coding agents. They are plain Markdown and not tied to one tool:

| Path                          | Purpose                                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------------------------ |
| `AGENTS.md`                   | Starting point: layout, commands, safety rules and what to do after each kind of change          |
| `.agents/rules/`              | Six guides: coding, structure, API, database, components and theming, testing                    |
| `.agents/skills/`             | Eight step-by-step skills: schemas, API modules, pages, forms, lists, Kanban, E2E tests, commits |
| `.agents/mcp.example.json`    | Optional MCP servers (Docker, PostgreSQL, Postman), off by default                               |
| `CLAUDE.md`, `.claude/skills` | Point Claude Code to the same files                                                              |

For a tool that does not read `AGENTS.md` by itself, point it to that file.

---

## Deployment

### Production Docker

```bash
# Build and start all containers
pnpm docker:prod

# Access:
# - Frontend: http://localhost:3000
# - API: http://localhost:3001
# - Swagger: http://localhost:3001/api/docs
```

The production Docker setup includes:

- PostgreSQL 16 with persistent volume
- NestJS API (multi-stage build, separate image)
- Next.js frontend (standalone output, separate image)
- Database migrations applied each time the API starts
- Health checks and dependency ordering
- Internal network for service communication

### Manual Deployment

1. Build: `pnpm build`
2. Apply migrations: `pnpm --filter @taskflow/api exec prisma migrate deploy`
3. Start API: `cd apps/api && node dist/main.js`
4. Start Web from the standalone build, which needs the static files copied in:

   ```bash
   cd apps/web
   cp -r .next/static .next/standalone/apps/web/.next/
   cp -r public .next/standalone/apps/web/
   PORT=3000 node .next/standalone/apps/web/server.js
   ```

Set these for your environment:

| Variable              | When                | Purpose                                                                            |
| --------------------- | ------------------- | ---------------------------------------------------------------------------------- |
| `DATABASE_URL`        | Runtime, API        | PostgreSQL connection                                                              |
| `WEB_ORIGIN`          | Runtime, API        | Frontend address allowed to call the API; defaults to `http://localhost:3000`      |
| `NEXT_PUBLIC_API_URL` | **Build time**, web | API address used by the browser; rebuild after changing it                         |
| `API_URL`             | Runtime, web        | Optional API address for server-side requests, such as `http://api:3001` in Docker |

---

## Known Issues

**Deployment**

- `docker/docker-compose.prod.yml` contains default database credentials. Change them before real use.

**Interface**

- The board logs a hydration warning in development. It does not affect use.
- On desktop, the sidebar background ends partway down the page.
- There is no favicon.

Planned work is tracked in [`tasks.md`](tasks.md).

---

## Contributing

### Git Workflow

- Conventional commits enforced: `feat:`, `fix:`, `docs:`, `chore:`, etc.
- Pre-commit: ESLint + Prettier via lint-staged
- Pre-push: TypeScript type-check across all workspaces
- Branch from `main`, create PRs for review

### Adding a New Feature

1. Define Zod schema in `packages/shared/src/schemas/`
2. Create NestJS module in `apps/api/src/modules/`
3. Create Next.js page in `apps/web/src/app/`
4. Add E2E test in `apps/web/e2e/tests/`
5. Check UI changes in both light and dark themes
6. Run `pnpm lint && pnpm typecheck && pnpm test` before committing

---

## License

Private project — not licensed for redistribution.
