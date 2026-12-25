---
name: create-shared-schema
description: Add or change a Zod schema, enum or type in packages/shared. Use when a resource or field is needed by both the API and the frontend.
---

# Create a Shared Zod Schema

Reference: `packages/shared/src/schemas/project.schema.ts` and `packages/shared/src/constants/status.ts`.

1. Add enum values as a `const` object with a matching `*_OPTIONS` array in `constants/status.ts`.
2. In `schemas/<resource>.schema.ts` define:
   - `create<Resource>Schema`: what clients send, with readable messages and defaults
   - `update<Resource>Schema`: `create<Resource>Schema.partial()`
   - `<resource>ResponseSchema`: what the API returns, without `deletedAt`
3. Export the types with `z.infer`.
4. Export the file from `schemas/index.ts`.
5. Add a `<resource>.schema.spec.ts` beside it.
6. Run `pnpm test:shared && pnpm typecheck`.

## Validation Checklist

- [ ] Schema file created in `packages/shared/src/schemas/`
- [ ] Constants defined for enum values
- [ ] TypeScript types inferred from schemas
- [ ] Barrel exports updated (schemas/index.ts, constants/index.ts, root index.ts)
- [ ] Create schema has sensible defaults
- [ ] Update schema uses `.partial()`
- [ ] Response schema excludes `deletedAt`
- [ ] Validation messages are user-friendly
- [ ] Schema compiles without errors in both apps
