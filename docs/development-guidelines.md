# Development Guidelines

Use this document for engineering rules that are too detailed for `AGENTS.md`.

## Repository Structure

- `src/app`: Next.js App Router pages, layouts, and route handlers.
- `src/features/<feature>`: feature-scoped UI, hooks, prompts, and Firestore services.
- `src/components/ui`: shared presentational UI components.
- `src/lib`: Firebase, Firebase Admin, OpenAI, and small framework adapters.
- `src/types`: shared domain and API types.
- `docs`: specs, decisions, runbooks, and project notes.
- `skills`: reusable Codex workflows for this repository.

Prefer grouping files by feature when files change together. Separate view, data access, types, and integration boundaries when it improves readability without creating tiny files.

## Technology Defaults

- Next.js App Router, React, and TypeScript strict mode.
- Tailwind CSS for styling.
- Firebase Authentication for email/password registration, login, logout, and auth state.
- Cloud Firestore for user-owned conversation history.
- Firebase Admin SDK only in server-side code for ID token verification.
- OpenAI API only from Next.js Route Handlers.
- Avoid adding libraries beyond the approved stack unless the user explicitly approves them.

## Design

- Use `DESIGN.md`, copied from `awesome-design-md/design-md/claude/DESIGN.md`, as the visual source of truth.
- Prefer the Claude-inspired warm canvas, coral primary CTA, dark product/code surfaces, 8px buttons/inputs, 12px cards, generous spacing, and readable editorial typography.
- Keep the app quiet, focused, and study-oriented. Avoid marketing hero pages and decorative clutter.

## Development Workflow

1. Confirm and refine the spec before implementation when requirements are unclear.
2. Implement the minimum code needed for the approved MVP.
3. Keep authentication, server-only secrets, and Firestore ownership checks explicit.
4. Verify with lint, type-check, and build before handoff.
5. Commit only when requested.

For documentation-only edits, use the smallest sensible subset of this flow.

## Coding Standards

- Follow KISS and YAGNI.
- Avoid `any`; prefer explicit types or `unknown` plus validation.
- Use clear names: components in PascalCase, hooks as `useX`, utilities as verb/noun phrases.
- Keep React components readable. Avoid both tiny over-splitting and giant all-in-one components.
- Use comments sparingly, mainly to explain why a security or data-flow choice exists.
- Do not import server-only modules into Client Components.
- Do not expose `OPENAI_API_KEY`, `FIREBASE_CLIENT_EMAIL`, or `FIREBASE_PRIVATE_KEY` to the browser.

## Testing and Verification

Run these commands before handoff after program code changes:

- Install: `npm install`
- Development server: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Type check: `npm run typecheck`

## Safety Gates

Ask for explicit confirmation before deployment, production configuration, destructive commands, non-local migrations, security-sensitive changes beyond the approved auth design, payment changes, major dependencies, framework changes, or irreversible Git operations.

Never print secrets. Never commit `.env.local` or credentials.

## Definition of Done

- Approved MVP behavior is implemented with minimal, maintainable code.
- `/api/chat` verifies Firebase ID tokens before calling OpenAI.
- OpenAI and Firebase Admin secrets remain server-only.
- Firestore history uses `users/{userId}/conversations/{conversationId}`.
- Relevant loading, error, empty, and success states are present.
- `npm run lint`, `npm run typecheck`, and `npm run build` pass, or failures are reported with cause.
