# GitHub Copilot Instructions: {{PROJECT_NAME}}

<!-- Copy this file to .github/copilot-instructions.md in your target project. Replace {{PLACEHOLDERS}} with actual values. -->

## Project Overview

{{PROJECT_NAME}}: {{BACKGROUND}}

Primary users: {{TARGET_USERS}}. Core workflows: {{CORE_WORKFLOWS}}.

For full project context and non-goals, see `AGENTS.md`.

## Architecture

Key directory boundaries (see `docs/development-guidelines.md` for details):

- `src/features/<feature>/`: feature-scoped UI, hooks, queries, mutations, schemas, and tests
- `src/components/`: shared presentational components
- `src/domain/`: pure business logic and domain types
- `src/lib/`: framework adapters, clients, and integrations

## Stack

- {{FRAMEWORK}} · TypeScript strict mode
- Tailwind CSS · Radix UI · shadcn/ui
- TanStack Query / Router / Table where appropriate
- Vitest + Testing Library
- Terraform for infrastructure as code

## Coding Standards

- Avoid `any`; use `unknown` + validation (Zod or framework-native)
- Prefer guard clauses over deep nesting
- Extract data fetching, mutations, and business logic into hooks or domain functions
- Files > ~100 lines should be considered for splitting
- See `docs/development-guidelines.md` for full standards

## Verification Commands

- Install: `{{INSTALL_COMMAND}}`
- Dev server: `{{DEV_COMMAND}}`
- Build: `{{BUILD_COMMAND}}`
- Test: `{{TEST_COMMAND}}`
- Lint: `{{LINT_COMMAND}}`
- Type check: `{{TYPECHECK_COMMAND}}`

## Safety Gates

Ask before: deployment, destructive DB operations, production configuration, security-sensitive changes (auth, payment, secrets), major dependency or framework changes.

Use Terraform for infrastructure changes. Never apply without explicit approval. Never commit `.env` or credentials.
