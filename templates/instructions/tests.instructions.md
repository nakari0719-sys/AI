---
applyTo: "**/*.test.ts,**/*.test.tsx,**/*.spec.ts,**/*.spec.tsx"
---

# Test Conventions

- Framework: Vitest + Testing Library
- Colocate tests next to the subject: `foo.ts` → `foo.test.ts`
- Cover acceptance criteria, boundary values, error paths, and important regressions
- Test user-observable behavior, not internal implementation details
- Prefer `userEvent` over `fireEvent` for interaction tests
- Mock only at system boundaries (external APIs, databases, auth providers)
- Do not weaken, skip, or delete tests to make a suite pass without explicit approval
- Write tests before implementation for new features (TDD)
