---
name: create-list-with-filters
description: Build a searchable, filterable, sortable list whose state lives in the URL. Use when adding or changing a list view in apps/web.
---

# Create a List with Filters

Reference: `apps/web/src/app/tasks/tasks-client.tsx`.

1. Read filter values from `useSearchParams`; update them with `router.push(..., { scroll: false })`.
2. Keep the search box in local state and write it to the URL after 300ms without typing.
3. Build a query string from the filters, then use it in both the request and the query key:
   `useQuery({ queryKey: ['tasks', queryString], ... })`.
4. Use `initialData` only when no filters are set.
5. Render filters with the native `Select` and its `options` prop; an empty value means "all".
6. Use `EmptyState`, with different text for "nothing yet" and "no matches".
7. Validate the same parameters in the API with a shared query schema.

## Validation Checklist

- [ ] Filters stored in URL search params (shareable/bookmarkable)
- [ ] Search is debounced (300ms)
- [ ] Filters are combinable (AND logic)
- [ ] Sort toggles between asc/desc
- [ ] TanStack Query key includes all filter params
- [ ] Loading skeleton matches content shape
- [ ] Empty state differs based on whether filters are active
- [ ] Clear filters button when filters are active
- [ ] Responsive filter bar (stacks on mobile)
- [ ] Click on item navigates to detail page
