---
name: create-form-component
description: Build a create or edit form with React Hook Form, Zod validation, server errors and toasts. Use when adding or changing a form in apps/web.
---

# Create a Form Component

Reference: `apps/web/src/components/projects/project-form.tsx`, and `components/tasks/task-form.tsx` for
dates and labels.

1. Take an optional record prop. When it is present the form is in edit mode.
2. Call `useForm` with `zodResolver(schema)` from `@taskflow/shared` and set every default value.
3. Bind `Input`, `Textarea` and `Select` with `register`. `Select` is a native select that takes `options`.
4. Give each field a `<label htmlFor>` and show `errors.<field>.message` below it.
5. Submit with `useMutation`, using `apiClient.post` or `apiClient.patch`.
6. On success, invalidate the resource and `dashboard` queries, show a toast and call `onSuccess`.
7. On `ApiError` with `details`, map each one to its field with `setError`. Otherwise show an error toast.
8. Render the form inside the local `Dialog`, controlled by `open` and `onOpenChange`.

## Validation Checklist

- [ ] Zod resolver validates client-side before submit
- [ ] Required fields marked with asterisk (*)
- [ ] Server errors mapped to form fields via `setError`
- [ ] Generic errors shown via toast
- [ ] Submit button disabled during mutation
- [ ] Loading text on submit button
- [ ] Form resets on success
- [ ] Query cache invalidated on success
- [ ] Toast notification on success
- [ ] Dialog closes on success (if in dialog)
