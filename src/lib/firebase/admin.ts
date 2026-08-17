import "server-only";

import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

function getFirebasePrivateKey() {
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!privateKey) {
    throw new Error("FIREBASE_PRIVATE_KEY is not set.");
  }

  return privateKey.replace(/\\n/g, "\n");
}

export function getAdminAuth() {
  if (getApps().length === 0) {
    const projectId = process.env.FIREBASE_PROJECT_ID;
    const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;

    if (!projectId || !clientEmail) {
      throw new Error("Firebase Admin environment variables are not set.");
    }

    initializeApp({
      credential: cert({
        projectId,
        clientEmail,
        privateKey: getFirebasePrivateKey(),
      }),
    });
  }

  return getAuth();
}
