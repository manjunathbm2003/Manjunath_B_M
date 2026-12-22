import { embed } from "./gemini.js";
import { chunks, type Chunk } from "./knowledge.js";

const TOP_K = 8;
const ALWAYS_INCLUDED = new Set([
  "profile",
  "contact",
  "experience-overview",
  "projects-overview",
]);
const RETRY_EMBEDDING_AFTER_MS = 60_000;

const STOP_WORDS = new Set(
  "a an and any are as at be by can did do does for from has have he her him his how i in is it know me my of on or she tell that the their them they this to was what when where which who will with you your about manjunath".split(
    " ",
  ),
);

function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9+#]+/g) ?? [])
    .filter((w) => !STOP_WORDS.has(w))
    .map((w) => (w.length > 3 ? w.replace(/s$/, "") : w));
}

const documents = chunks.map((c) => `${c.title}\n${c.text}`);
const documentTokens = documents.map(tokenize);
const averageLength =
  documentTokens.reduce((sum, tokens) => sum + tokens.length, 0) / documentTokens.length;

/** BM25: needs no network, so it works when the embedding quota runs out. */
export function keywordScores(query: string): number[] {
  const terms = Array.from(new Set(tokenize(query)));
  return documentTokens.map((tokens) =>
    terms.reduce((score, term) => {
      const tf = tokens.filter((t) => t === term).length;
      if (!tf) return score;
      const df = documentTokens.filter((d) => d.includes(term)).length;
      const idf = Math.log(1 + (documentTokens.length - df + 0.5) / (df + 0.5));
      const norm = 1.2 * (0.25 + (0.75 * tokens.length) / averageLength);
      return score + (idf * tf * 2.2) / (tf + norm);
    }, 0),
  );
}

function cosine(a: number[], b: number[]): number {
  let dot = 0;
  let aa = 0;
  let bb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    aa += a[i] * a[i];
    bb += b[i] * b[i];
  }
  return dot / (Math.sqrt(aa * bb) || 1);
}

// Embedded once per server instance, on the first question.
let documentVectors: Promise<number[][]> | undefined;
let embeddingPausedUntil = 0;

async function vectorScores(query: string): Promise<number[] | undefined> {
  if (Date.now() < embeddingPausedUntil) return undefined;
  try {
    documentVectors ??= embed(documents, "RETRIEVAL_DOCUMENT");
    const [vectors, [queryVector]] = await Promise.all([
      documentVectors,
      embed([query], "RETRIEVAL_QUERY"),
    ]);
    return vectors.map((v) => cosine(v, queryVector));
  } catch (error) {
    console.warn("Chat: embeddings unavailable, using keyword search:", error);
    // Keep document vectors that did load; only drop a failed attempt.
    documentVectors?.catch(() => (documentVectors = undefined));
    embeddingPausedUntil = Date.now() + RETRY_EMBEDDING_AFTER_MS;
    return undefined;
  }
}

export async function retrieve(query: string): Promise<Chunk[]> {
  const scores = (await vectorScores(query)) ?? keywordScores(query);
  const top = chunks
    .map((chunk, i) => ({ chunk, score: scores[i] }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, TOP_K)
    .map((r) => r.chunk);

  // Always in context: greetings, vague questions and "list all…" need them.
  const basics = chunks.filter((c) => ALWAYS_INCLUDED.has(c.id));
  return Array.from(new Set([...basics, ...top]));
}
