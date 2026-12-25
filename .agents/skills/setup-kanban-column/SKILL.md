---
name: setup-kanban-column
description: Change the drag-and-drop task board built with dnd-kit, including columns, cards and optimistic status updates. Use for any work on /tasks/board.
---

# Work on the Kanban Board

Reference: `apps/web/src/app/tasks/board/` (`kanban-board.tsx`, `kanban-column.tsx`, `task-card.tsx`).

1. `kanban-board.tsx` owns `DndContext`, the sensors, `DragOverlay` and the status mutation.
2. Each column is a `useDroppable` whose `id` is a task status, so a drop's `over.id` is the new status.
3. Each card is a `useDraggable` whose `id` is the task ID.
4. The mutation calls `PATCH /api/tasks/:id/status` and is optimistic: `onMutate` cancels queries and saves
   the previous data, `onError` restores it, `onSettled` invalidates `tasks`, `dashboard` and `projects`.
5. Use the full key `['tasks', 'board', queryString]` when reading or writing the cache.
6. Keep the status dropdown on each card, so the board works without dragging.
7. To add a column, first add the status to the shared constants, Prisma enum and status badges.

## Validation Checklist

- [ ] DndContext wraps all columns
- [ ] Columns are droppable (useDroppable)
- [ ] Cards are draggable (useDraggable)
- [ ] DragOverlay shows card preview while dragging
- [ ] Optimistic update on drop (instant visual feedback)
- [ ] Rollback on API error
- [ ] Dropdown fallback on each card (accessibility)
- [ ] Keyboard sensor enabled
- [ ] Visual feedback: column highlights when dragging over
- [ ] Mobile: horizontal scroll layout
- [ ] Filter bar above board
- [ ] Dashboard/project stats invalidated on status change
