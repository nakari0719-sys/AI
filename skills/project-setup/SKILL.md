# Project Setup Skill

Use this skill when a repository is empty or lacks enough project-specific guidance for Codex to work safely and autonomously.

## Goal

Gather the information required to create a concise project-specific `AGENTS.md` for product and business context, then place detailed engineering rules in `docs/development-guidelines.md`.

## When to Use

- The repository is empty.
- `AGENTS.md` does not exist or is generic.
- The project stack, requirements, constraints, or verification commands are unclear.
- The user asks to initialize Codex, project rules, or agent guidance.

## Inputs to Collect

Ask the user for the following information. Do not invent answers for unknown business, security, deployment, or data requirements.

### Product Context

- Project name.
- Background and motivation.
- Target users and primary personas.
- Core user workflows.
- Non-goals and out-of-scope items.

### Requirements

- Functional requirements.
- Acceptance criteria for the first milestone.
- Empty, loading, error, and success states.
- Accessibility and responsive design expectations.
- Localization or timezone requirements.

### Constraints

- Required framework and runtime.
- Package manager.
- Browser and device support.
- API, database, authentication, payment, analytics, or external service constraints.
- Security, privacy, data retention, compliance, and deployment constraints.
- Performance targets.

### Development Standards

- Preferred stack: Next.js/React, TypeScript, Tailwind CSS, Radix UI, shadcn/ui, TanStack libraries, Vitest.
- Directory structure preferences.
- Naming conventions.
- Testing strategy.
- Build, start, lint, type-check, format, and test commands.
- Commit and PR expectations.

## Workflow

1. Inspect the repository for existing files and conventions.
2. If the repository is empty or underspecified, ask the project setup questions from `resources/project-questionnaire.md`.
3. Summarize the understood spec and list open questions.
4. Wait for explicit user approval before creating or replacing `AGENTS.md`.
5. Create or update `AGENTS.md` using `resources/agents-template.md`.
6. Create or update `docs/development-guidelines.md` using `resources/development-guidelines-template.md`.
7. Include TODO markers only where the user explicitly has not decided.
8. Verify the generated files are internally consistent and do not include invented requirements.
9. Report the created guidance and remaining decisions.

## Output

- A short project-specific `AGENTS.md` at the repository root.
- A detailed `docs/development-guidelines.md` for coding rules, workflow, verification, and safety gates.
- Optional `docs/project-brief.md` if the user wants a longer product-focused document.
- A short summary of unresolved questions and recommended next steps.

## Guardrails

- Do not scaffold application code until the user approves the spec.
- Do not choose deployment, database, authentication, payment, or analytics services without confirmation.
- Do not add secrets or real credentials.
- Do not overwrite existing project-specific guidance without preserving relevant rules.