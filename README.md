# AI Study Assistant

AI Study Assistant is a beginner-friendly programming study app. Users can register or log in with Firebase Authentication, ask one programming question, receive an AI answer from OpenAI through a secure Next.js Route Handler, and save the question-answer pair to Firestore for review.

## MVP Features

- Email and password registration
- Login and logout
- Auth state management
- Authenticated AI question endpoint
- One question plus one answer saved as one conversation
- Firestore history list
- Conversation detail page
- Conversation deletion

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Firebase Authentication
- Cloud Firestore
- Firebase Admin SDK
- OpenAI API

## Environment Variables

Create `.env.local` and fill in these values:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

OPENAI_API_KEY=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

Do not prefix `OPENAI_API_KEY`, `FIREBASE_CLIENT_EMAIL`, or `FIREBASE_PRIVATE_KEY` with `NEXT_PUBLIC_`.

For `FIREBASE_PRIVATE_KEY`, keep escaped newlines in the environment value. The server code converts `\\n` into real newlines before initializing Firebase Admin SDK.

## Data Model

Firestore path:

```txt
users/{userId}/conversations/{conversationId}
```

Conversation:

```ts
{
  id: string;
  userId: string;
  title: string;
  question: string;
  answer: string;
  createdAt: Date;
  updatedAt: Date;
}
```

The MVP does not use a `messages` array. Future multi-turn chat can move messages into:

```txt
users/{userId}/conversations/{conversationId}/messages/{messageId}
```

## Secure AI Flow

```txt
Browser
  -> Firebase Client SDK login
  -> currentUser.getIdToken()
  -> POST /api/chat with Authorization: Bearer <token>
Next.js Route Handler
  -> Firebase Admin SDK verifyIdToken()
  -> OpenAI API
  -> JSON response
Browser
  -> Save question and answer to Firestore
```

## Firebase Console Setup

1. Create a Firebase project.
2. Enable Authentication.
3. Enable the Email/Password sign-in provider.
4. Create a Cloud Firestore database.
5. Add a Web App and copy the client config values into `NEXT_PUBLIC_FIREBASE_*`.
6. Create a service account key for Firebase Admin SDK.
7. Copy `project_id`, `client_email`, and `private_key` into the server-side environment variables.
8. Publish the rules in `firestore.rules`.

## OpenAI Setup

1. Create an OpenAI API key.
2. Set it as `OPENAI_API_KEY` in `.env.local`.
3. Keep the key server-only.

## Commands

```sh
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

The development server starts at:

```txt
http://localhost:3000
```
