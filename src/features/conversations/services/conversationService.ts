import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase/firestore";
import type { Conversation, NewConversationInput } from "@/types/conversation";

type FirestoreConversation = {
  userId: string;
  title: string;
  question: string;
  answer: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
};

export async function saveConversation(userId: string, input: NewConversationInput) {
  const conversationsRef = collection(db, "users", userId, "conversations");
  const title = createTitle(input.question);

  await addDoc(conversationsRef, {
    userId,
    title,
    question: input.question,
    answer: input.answer,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function getConversations(userId: string): Promise<Conversation[]> {
  const conversationsRef = collection(db, "users", userId, "conversations");
  const conversationsQuery = query(conversationsRef, orderBy("updatedAt", "desc"), limit(50));
  const snapshot = await getDocs(conversationsQuery);

  return snapshot.docs.map((conversationDoc) =>
    toConversation(conversationDoc.id, conversationDoc.data() as FirestoreConversation),
  );
}

export async function getConversation(userId: string, conversationId: string): Promise<Conversation | null> {
  const conversationRef = doc(db, "users", userId, "conversations", conversationId);
  const snapshot = await getDoc(conversationRef);

  if (!snapshot.exists()) {
    return null;
  }

  return toConversation(snapshot.id, snapshot.data() as FirestoreConversation);
}

export async function deleteConversation(userId: string, conversationId: string) {
  const conversationRef = doc(db, "users", userId, "conversations", conversationId);
  await deleteDoc(conversationRef);
}

function toConversation(id: string, data: FirestoreConversation): Conversation {
  return {
    id,
    userId: data.userId,
    title: data.title,
    question: data.question,
    answer: data.answer,
    createdAt: data.createdAt?.toDate() ?? new Date(),
    updatedAt: data.updatedAt?.toDate() ?? new Date(),
  };
}

function createTitle(question: string) {
  const singleLineQuestion = question.replace(/\s+/g, " ").trim();
  return singleLineQuestion.length > 40 ? `${singleLineQuestion.slice(0, 40)}...` : singleLineQuestion;
}
