# AGENTS.md: AI Study Assistant

Keep this file short. Detailed coding rules, workflow, and verification commands belong in `docs/development-guidelines.md`.

## Project Profile

- Project name: AI Study Assistant
- Background: Programming beginners often need clear explanations, small code examples, and a place to revisit past questions while learning. This app provides an AI learning assistant focused on understanding and review rather than a generic chat clone.
- Business goal: Help beginner and early-stage programmers ask questions, receive beginner-friendly Japanese answers, and save each question-answer pair for later review.
- Primary users: Programming beginners and early learners studying React, TypeScript, errors, and code-reading basics.
- Core workflows: Register or log in with email and password; ask one programming-learning question; receive an AI answer; save and review past conversations; delete unneeded history.
- Success metrics: A user can safely ask an authenticated AI question, receive a useful answer, and revisit or delete their own saved history.
- Non-goals: Voice input, image input, file upload, quizzes, flashcards, social features, model switching, RAG, vector databases, billing, Stripe, admin screens, and multi-turn chat are out of scope for the MVP.

## Codex Operating Notes

- Use the project profile above as the source of truth for product and business context.
- Follow the approved MVP design: one question plus one AI answer equals one conversation.
- Keep OpenAI and Firebase Admin secrets server-only. Never expose them through `NEXT_PUBLIC_`.
- Use Firebase Authentication ID tokens for `/api/chat`; unauthenticated requests must return `401 Unauthorized`.
- Use `users/{userId}/conversations/{conversationId}` for Firestore history.
- Keep code beginner-readable: clear names, modest file sizes, useful TypeScript types, and minimal abstraction.
- Use `awesome-design-md/design-md/claude/DESIGN.md` as the visual design reference.

## References

- `DESIGN.md`: selected Claude-inspired visual design guide.
- `docs/development-guidelines.md`: development workflow, coding standards, testing, verification, safety gates, and PR expectations.
- `skills/project-setup/SKILL.md`: use when project setup guidance needs to change.
- `skills/refactoring/SKILL.md`: use for behavior-preserving refactoring.
- `skills/beginner-study/SKILL.md`: use to create beginner-friendly HTML study material for implemented work.
