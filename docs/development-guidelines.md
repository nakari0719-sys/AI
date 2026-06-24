# Development Guidelines

Use this document for engineering rules that are too detailed for `AGENTS.md`.

## Repository Structure

- `src/app` or `src/routes`: routing, pages, layouts, server actions, route handlers.
- `src/features/<feature>`: feature-scoped UI, hooks, queries, mutations, schemas, and tests.
- `src/components`: reusable presentational components shared across features.
- `src/lib`: framework adapters, clients, configuration, and integration boundaries.
- `src/domain` or `src/model`: domain types, pure business logic, and invariants.
- `src/shared`: small cross-cutting helpers, constants, and utilities.
- `tests` or colocated `*.test.ts(x)`: integration and unit tests.
- `docs`: specs, decisions, runbooks, and project notes.
- `skills`: reusable Codex workflows for this repository.

Prefer grouping files by feature when files change together. Separate View, logic, types, schemas, data access, and common helpers when it improves readability and testability.

## Technology Defaults

- TypeScript with strict type checking.
- React or Next.js for web applications.
- Terraform for infrastructure as code when infrastructure resources are required.
- Tailwind CSS for styling.
- Radix UI and shadcn/ui where appropriate.
- TanStack Query, Router, Table, or related libraries when they fit the problem.
- Vitest and Testing Library for unit/component tests.
- `ts-pattern` for complex branching when it improves clarity.

Ask before adding major dependencies, changing frameworks, replacing architecture, or introducing paid/external services.

## Development Workflow

1. Confirm and refine the spec: restate the request, surface ambiguities and missing cases, and ask before guessing.
2. Wait for explicit approval before moving on.
3. Write tests first for acceptance criteria, boundary values, and error paths.
4. Implement the minimum code that makes the tests pass.
5. Verify with relevant build, start, Vitest, lint, type-check, and framework checks. Investigate every failure.
6. Run a code review after writing or changing program code. Fix review findings that should be addressed before handoff.
7. For infrastructure changes that affect deployment or cloud resources, run security checks before handoff.
8. Fix what verification, code review, or security checks surfaced. If the fix changes scope, return to step 1.
9. Commit only when requested. Split commits by feature, fix, or refactor.

For small mechanical changes or documentation-only edits, apply the smallest sensible subset of this flow while still verifying the result.

## Coding Standards

- Follow KISS, SOLID, and YAGNI.
- Prefer guard clauses, small functions, and pure business logic.
- Avoid files growing beyond roughly 100 lines without considering extraction or refactoring.
- Avoid `any`; prefer `unknown` plus validation.
- Validate external input with schemas such as Zod or framework-native validation.
- Use clear names: components in PascalCase, hooks as `useX`, utilities as verb/noun phrases, tests mirroring the subject.
- Keep view components mostly presentational. Move data fetching, mutations, and complex logic into hooks, feature services, or domain modules.

## Testing and Verification

- Cover acceptance criteria, boundary values, error paths, and important regressions.
- Test pure logic with unit tests and user behavior with component/integration tests.
- Do not weaken, skip, or delete tests to make verification pass unless explicitly approved.
- For Terraform changes, run relevant formatting, validation, planning, linting, and security checks such as `terraform fmt`, `terraform validate`, `terraform plan`, `tflint`, or `tfsec` when available.

Update these commands after the project is initialized:

- Install: TODO, for example `pnpm install`.
- Development server: TODO, for example `pnpm dev`.
- Build: TODO, for example `pnpm build`.
- Test: TODO, for example `pnpm test` or `pnpm vitest run`.
- Lint: TODO, for example `pnpm lint`.
- Type check: TODO, for example `pnpm typecheck`.
- Format check: TODO, for example `pnpm format:check`.

## Safety Gates

Ask for explicit confirmation before deployment, production configuration, destructive commands, non-local migrations, security-sensitive changes, auth changes, payment changes, major dependencies, framework changes, or irreversible Git operations.

Use Terraform for infrastructure changes unless the user explicitly chooses another tool. Do not apply infrastructure changes, deploy resources, or run commands against production-like environments without approval.

Never print secrets. Never commit `.env` files or credentials.

## Definition of Done

- Accepted spec is implemented with minimal, maintainable code.
- Relevant tests and verification commands pass, or unrelated failures are reported.
- Program code has been reviewed and actionable review findings have been addressed.
- Infrastructure changes that affect deployment or cloud resources have passed relevant security checks, or unavailable checks are reported.
- Accessibility, error states, and edge cases are considered for user-facing work.
- No unrelated changes are included.
- Required approvals are obtained.