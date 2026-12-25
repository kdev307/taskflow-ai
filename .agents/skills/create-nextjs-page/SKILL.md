---
name: create-nextjs-page
description: Add a Next.js App Router page with server-side data, a client component, and loading and error states. Use when adding a route to apps/web.
---

# Create a Next.js Page

Reference: `apps/web/src/app/projects/`.

1. Create the route folder with:
   - `page.tsx`: Server Component that fetches with `cache: 'no-store'` and returns `null` on failure
   - `<feature>-client.tsx`: Client Component that takes `initialData` and passes it to `useQuery`
   - `loading.tsx`: `Skeleton` layout in the shape of the page
   - `error.tsx`: Client Component with a retry button
2. For `[id]` routes, `params` is a promise in Next.js 15: `const { id } = await params;`.
   Call `notFound()` when the record is missing.
3. Add the route to `navItems` in `components/layout/sidebar.tsx` if it is a main section.
4. Use semantic colour classes and check both light and dark themes.

## Validation Checklist

- [ ] Server Component fetches initial data
- [ ] Client Component handles interactivity
- [ ] loading.tsx with content-shaped skeletons
- [ ] error.tsx with retry button
- [ ] Empty state handled (when data is empty array)
- [ ] Responsive layout (mobile-first)
- [ ] Page title set via metadata export
