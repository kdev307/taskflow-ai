# Component Patterns — TaskFlow

## Server vs Client Component Decision

Use **Server Components** (default) when:

- Fetching data for initial page render
- No interactivity needed (display-only)
- SEO is relevant
- Component doesn't use hooks, state, or browser APIs

Use **Client Components** (`'use client'`) when:

- User interaction (clicks, forms, drag-and-drop)
- Using React hooks (useState, useEffect, useQuery)
- Browser APIs needed
- Real-time updates (TanStack Query polling/refetching)

**Pattern**: Server Component page fetches initial data, passes to Client Component wrappers for interactive sections.

## Data Fetching Pattern

```tsx
// app/projects/page.tsx (Server Component)
import { ProjectsClient } from './projects-client';

export default async function ProjectsPage() {
  // Initial fetch for SSR
  const projects = await fetchProjects();
  return <ProjectsClient initialData={projects} />;
}
```

```tsx
// app/projects/projects-client.tsx (Client Component)
'use client';
import { useQuery } from '@tanstack/react-query';

export function ProjectsClient({ initialData }) {
  const { data } = useQuery({
    queryKey: ['projects'],
    queryFn: fetchProjects,
    initialData,
  });
  // Interactive UI here
}
```

## TanStack Query Conventions

- Query keys: `['resource']` for lists, `['resource', id]` for details
- Use `queryKey` arrays with filter params for filtered lists: `['tasks', { status, priority }]`
- Mutations invalidate related queries on success
- Use optimistic updates for status changes (Kanban drag-and-drop)
- Set `staleTime: 30_000` (30s) for lists, `staleTime: 60_000` for details

## Form Pattern (React Hook Form + Zod)

Use `useForm` with `zodResolver` and a schema from `@taskflow/shared`, and bind fields with `register`.
Copy the structure of `components/projects/project-form.tsx`, which covers create and edit, server
field errors and cache invalidation.

## shadcn/ui Component Usage

- Use shadcn/ui primitives: Button, Input, Textarea, Select, Dialog, AlertDialog, Card, Badge, Skeleton, EmptyState; toasts come from Sonner
- Import from `@/components/ui/...`
- These are lightweight local versions, not the full shadcn/ui set: `Select` is a native `<select>` that takes `options`, and there is no `Form`, `Popover` or `Calendar`
- Extend with custom variants when needed (e.g., priority-colored badges)
- Use `cn()` utility for conditional classNames

## Loading State Pattern

Every route segment has a `loading.tsx`:

```tsx
// app/projects/loading.tsx
import { Skeleton } from '@/components/ui/skeleton';

export default function ProjectsLoading() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-48" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-40" />
        ))}
      </div>
    </div>
  );
}
```

## Error State Pattern

Every route segment has an `error.tsx`:

```tsx
'use client';

export default function ProjectsError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <h2 className="text-lg font-semibold">Something went wrong</h2>
      <p className="text-muted-foreground">{error.message}</p>
      <Button onClick={reset} className="mt-4">
        Try again
      </Button>
    </div>
  );
}
```

## Empty State Pattern

Reusable `EmptyState` component:

```tsx
<EmptyState
  icon={FolderOpen}
  title="No projects yet"
  description="Create your first project to get started"
  action={{ label: 'Create Project', onClick: openCreateDialog }}
/>
```

## Confirmation Pattern (Destructive Actions)

All delete operations use the local `AlertDialog`:

```tsx
<AlertDialog
  open={deleteOpen}
  onOpenChange={setDeleteOpen}
  title="Delete project?"
  description="This will delete the project and all its tasks."
  confirmLabel="Delete Project"
  onConfirm={() => deleteMutation.mutate()}
  isLoading={deleteMutation.isPending}
/>
```

## Toast Feedback

Use Sonner for all mutation feedback:

- Success: `toast.success("Project created successfully")`
- Error: `toast.error("Failed to create project")`
- Position: top-right
- Duration: 4 seconds

## Badge Variants for Status/Priority

```
Status badges:
- TODO → variant="secondary" (gray)
- IN_PROGRESS → variant="default" (accent colour)
- COMPLETED → variant="success" (green)

Priority badges:
- LOW → variant="outline" (subtle)
- MEDIUM → variant="warning" (yellow/amber)
- HIGH → variant="destructive" (red)
```

## Theming

- Colours are CSS variables in `src/styles/globals.css`: `:root` is light, `.dark` is dark
- Use semantic classes (`bg-card`, `text-muted-foreground`, `bg-primary`), never raw hex or `gray-*`
- If a colour has no token, give both variants: `text-amber-800 dark:text-amber-400`
- For SVG and chart props, use `hsl(var(--border))` and similar
- Read or change the theme through `useTheme()` in `src/lib/use-theme.ts`
- Check every UI change in both themes
