# GitHub Copilot Instructions: AI Study Assistant

## Project Overview

AI Study Assistant helps programming beginners ask AI questions, receive beginner-friendly Japanese explanations, and save each question-answer pair for review.

Primary users: beginner and early-stage programmers. Core workflows: email/password auth, ask one AI study question, save the answer, browse history, view details, and delete history.

For full project context and non-goals, see `AGENTS.md`.

## Architecture

- `src/app/`: App Router pages and route handlers
- `src/features/<feature>/`: feature-scoped components, hooks, prompts, and services
- `src/components/ui/`: shared UI components
- `src/lib/`: Firebase Client SDK, Firebase Admin SDK, and OpenAI integration boundaries
- `src/types/`: shared domain and API types

## Stack

- Next.js App Router, React, TypeScript strict mode
- Tailwind CSS
- Firebase Authentication and Cloud Firestore
- Firebase Admin SDK for server-side ID token verification
- OpenAI API from server-side Route Handlers only

## Coding Standards

- Avoid `any`; use explicit types or `unknown` plus validation.
- Do not import server-only modules into Client Components.
- Keep `OPENAI_API_KEY`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY` server-only.
- Use `users/{userId}/conversations/{conversationId}` for Firestore history.
- MVP conversation shape is one question plus one answer. Do not add `messages` arrays.

## Verification Commands

- Install: `npm install`
- Dev server: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Type check: `npm run typecheck`

## Safety Gates

Ask before deployment, destructive DB operations, production configuration, security-sensitive changes beyond the approved MVP auth flow, major dependency or framework changes, and irreversible Git operations.
