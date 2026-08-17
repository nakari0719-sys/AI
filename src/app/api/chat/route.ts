import { NextResponse } from "next/server";
import { createStudyAssistantPrompt } from "@/features/chat/lib/createStudyAssistantPrompt";
import { getAdminAuth } from "@/lib/firebase/admin";
import { getOpenAIClient } from "@/lib/openai/client";
import type { ChatApiError, ChatApiResponse } from "@/types/chat";

const maxQuestionLength = 2000;

export async function POST(request: Request) {
  const token = getBearerToken(request.headers.get("authorization"));

  if (!token) {
    return jsonError("ログインが必要です。", 401);
  }

  if (!hasFirebaseAdminConfig()) {
    return jsonError("Firebase Admin SDKの設定が未完了です。", 500);
  }

  try {
    await getAdminAuth().verifyIdToken(token);
  } catch {
    return jsonError("認証情報を確認できませんでした。", 401);
  }

  const body = await parseJson(request);
  if (!body.ok) {
    return jsonError("JSONの形式が正しくありません。", 400);
  }

  const question = getQuestion(body.value);
  if (!question.ok) {
    return jsonError(question.message, 400);
  }

  try {
    const client = getOpenAIClient();
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: createStudyAssistantPrompt(question.value),
        },
      ],
      max_tokens: 900,
      temperature: 0.4,
    });

    const answer = completion.choices[0]?.message.content?.trim();

    if (!answer) {
      return jsonError("AI回答を取得できませんでした。", 500);
    }

    return NextResponse.json<ChatApiResponse>({ answer });
  } catch (caughtError) {
    console.error("OpenAI API request failed:", getSafeErrorSummary(caughtError));
    return jsonError(getOpenAIErrorMessage(caughtError), getOpenAIErrorStatus(caughtError));
  }
}

function getBearerToken(authorizationHeader: string | null) {
  if (!authorizationHeader?.startsWith("Bearer ")) {
    return null;
  }

  return authorizationHeader.slice("Bearer ".length).trim();
}

function hasFirebaseAdminConfig() {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY,
  );
}

async function parseJson(request: Request): Promise<{ ok: true; value: unknown } | { ok: false }> {
  try {
    return { ok: true, value: await request.json() };
  } catch {
    return { ok: false };
  }
}

function getQuestion(body: unknown): { ok: true; value: string } | { ok: false; message: string } {
  if (!isRecord(body) || typeof body.question !== "string") {
    return { ok: false, message: "questionは文字列で送信してください。" };
  }

  const question = body.question.trim();

  if (!question) {
    return { ok: false, message: "質問を入力してください。" };
  }

  if (question.length > maxQuestionLength) {
    return { ok: false, message: "質問は2000文字以内で入力してください。" };
  }

  return { ok: true, value: question };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function jsonError(message: string, status: number) {
  return NextResponse.json<ChatApiError>({ error: message }, { status });
}

function getOpenAIErrorMessage(error: unknown) {
  if (!isRecord(error)) {
    return "OpenAI APIの呼び出しに失敗しました。";
  }

  if (error.code === "credit_balance_exhausted" || error.type === "insufficient_quota") {
    return "OpenAI APIのクレジットが不足しています。OpenAIのBilling設定を確認してください。";
  }

  if (error.status === 401) {
    return "OpenAI API Keyを確認してください。";
  }

  if (error.status === 429) {
    return "OpenAI APIの利用制限に達しました。少し時間をおいて再試行してください。";
  }

  return "OpenAI APIの呼び出しに失敗しました。";
}

function getOpenAIErrorStatus(error: unknown) {
  if (isRecord(error) && typeof error.status === "number") {
    return error.status;
  }

  return 500;
}

function getSafeErrorSummary(error: unknown) {
  if (!isRecord(error)) {
    return { message: "Unknown error" };
  }

  return {
    name: typeof error.name === "string" ? error.name : undefined,
    message: typeof error.message === "string" ? error.message : undefined,
    status: typeof error.status === "number" ? error.status : undefined,
    code: typeof error.code === "string" ? error.code : undefined,
    type: typeof error.type === "string" ? error.type : undefined,
  };
}
