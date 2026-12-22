const BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";
const EMBED_MODEL = "gemini-embedding-001";
const EMBED_DIMENSIONS = 768;

/** Quotas are per model, so the second model also covers the first one's limit. */
const CHAT_MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];

export class GeminiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

async function post<T>(path: string, body: unknown, timeoutMs: number): Promise<T> {
  const res = await fetch(`${BASE_URL}/${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY?.trim() ?? "",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) {
    const detail = (await res.text()).slice(0, 300);
    throw new GeminiError(res.status, `Gemini ${path}: ${res.status} ${detail}`);
  }
  return (await res.json()) as T;
}

export async function embed(
  texts: string[],
  taskType: "RETRIEVAL_DOCUMENT" | "RETRIEVAL_QUERY",
): Promise<number[][]> {
  const data = await post<{ embeddings: { values: number[] }[] }>(
    `${EMBED_MODEL}:batchEmbedContents`,
    {
      requests: texts.map((text) => ({
        model: `models/${EMBED_MODEL}`,
        content: { parts: [{ text }] },
        embedContentConfig: { taskType, outputDimensionality: EMBED_DIMENSIONS },
      })),
    },
    5_000,
  );
  return data.embeddings.map((e) => e.values);
}

export async function generate(system: string, messages: ChatMessage[]): Promise<string> {
  const override = process.env.GEMINI_CHAT_MODEL?.trim();
  const models = override ? [override, ...CHAT_MODELS] : CHAT_MODELS;
  let lastError: unknown;

  for (const model of models) {
    try {
      const data = await post<{
        candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
      }>(
        `${model}:generateContent`,
        {
          systemInstruction: { parts: [{ text: system }] },
          contents: messages.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          })),
          generationConfig: { maxOutputTokens: 1024 },
        },
        12_000,
      );
      const text = data.candidates?.[0]?.content?.parts
        ?.filter((p) => !p.thought)
        .map((p) => p.text ?? "")
        .join("")
        .trim();
      if (text) return text;
      lastError = new GeminiError(502, `Gemini ${model}: empty answer`);
    } catch (error) {
      lastError = error;
      // A bad or blocked key fails the same way on every model.
      if (error instanceof GeminiError && [401, 403].includes(error.status)) break;
    }
  }
  throw lastError;
}
