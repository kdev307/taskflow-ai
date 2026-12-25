---
name: create-nestjs-crud-module
description: Add a NestJS feature module with CRUD endpoints, Zod validation, Swagger docs and soft delete. Use when adding a new API resource.
---

# Create a NestJS CRUD Module

Reference: `apps/api/src/modules/projects/`. Read `.agents/rules/api-conventions.md` and
`.agents/rules/database-conventions.md` first.

1. Add the schemas to `packages/shared` (see the `create-shared-schema` skill).
2. Add the Prisma model with `id`, `createdAt`, `updatedAt` and `deletedAt`, then create a migration.
3. Create `<resource>.module.ts`, `<resource>.controller.ts` and `<resource>.service.ts`.
4. Controller:
   - `@ApiTags`, plus `@ApiOperation` and `@ApiResponse` on every method
   - `@Body(new ZodValidationPipe(schema))` and `@Param('id', ParseUUIDPipe)`
   - Return plain data; `TransformInterceptor` adds the envelope
5. Service:
   - Spread `notDeleted` into every read; nothing filters deleted rows automatically
   - Throw `NotFoundException` for missing records
   - Delete by setting `deletedAt`, and cascade to children in a transaction
6. Register the module in `app.module.ts`.
7. Run `pnpm generate:openapi`.

## Validation Checklist

- [ ] Module registered in AppModule
- [ ] All endpoints have Swagger decorators
- [ ] Zod validation pipe on all body/query inputs
- [ ] Soft delete instead of hard delete
- [ ] Cascade soft delete if applicable
- [ ] NotFoundException for missing resources
- [ ] Integration tests for all endpoints
