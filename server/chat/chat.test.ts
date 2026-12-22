import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { handleChat } from "./handler.js";
import { chunks } from "./knowledge.js";
import { keywordScores, retrieve } from "./retrieve.js";

const realFetch = globalThis.fetch;
let calls: { url: string; body: any }[] = [];

/** Embeddings fail, so these tests cover the keyword path unless they override it. */
function mockGemini(respond: (url: string, body: any) => Response) {
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    const body = JSON.parse(String(init.body));
    calls.push({ url, body });
    return respond(url, body);
  }) as typeof fetch;
}
const answer = (text: string) =>
  Response.json({ candidates: [{ content: { parts: [{ text }] } }] });
const ask = (content: string, ip = content) =>
  handleChat({ messages: [{ role: "user", content }] }, ip);

beforeEach(() => {
  calls = [];
  process.env.GEMINI_API_KEY = "test-key";
});
afterEach(() => {
  globalThis.fetch = realFetch;
});

test("semantic search ranks by embedding similarity", async () => {
  mockGemini((_url, body) =>
    Response.json({
      embeddings: body.requests.map((r: any) => ({
        values: /iot|glove/i.test(r.content.parts[0].text) ? [1, 0] : [0, 1],
      })),
    }),
  );
  const ids = (await retrieve("gloves")).map((c) => c.id);
  const gloves = chunks.find((c) => c.title.includes("Smart Hand Gloves"))!;
  assert.ok(ids.includes(gloves.id));
  assert.ok(ids.includes("projects-overview"), "overviews are always included");
  assert.equal(calls[0].body.requests.length, chunks.length);
});

for (const [question, id] of [
  ["Which college did he study at?", "education"],
  ["Any certifications?", "certifications"],
  ["Does he know Docker?", "skills-3"],
  ["What did he do at Yolabs?", "experience-2-1"],
]) {
  test(`keyword search: "${question}" finds ${id}`, () => {
    const scores = keywordScores(question);
    const top = chunks
      .map((c, i) => ({ id: c.id, score: scores[i] }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((c) => c.id);
    assert.ok(top.includes(id), top.join(", "));
  });
}

test("answers with retrieved context when embeddings are down", async () => {
  mockGemini((url) => (url.includes("embed") ? new Response("", { status: 429 }) : answer("Hi")));
  const result = await ask("Which college did he study at?");
  assert.deepEqual(result, { status: 200, body: { reply: "Hi" } });
  assert.match(calls.at(-1)!.body.systemInstruction.parts[0].text, /Vidyavardhaka/);
});

test("falls back to the second model", async () => {
  mockGemini((url) =>
    url.includes("3.5-flash-lite") ? new Response("", { status: 429 }) : answer("Backup"),
  );
  assert.deepEqual((await ask("fallback")).body, { reply: "Backup" });
});

test("reports quota, bad key and missing key without leaking details", async () => {
  mockGemini(() => new Response("secret detail", { status: 429 }));
  assert.equal((await ask("quota")).status, 429);
  mockGemini(() => new Response("secret detail", { status: 403 }));
  const denied = await ask("denied");
  assert.equal(denied.status, 502);
  assert.doesNotMatch(JSON.stringify(denied.body), /secret/);
  delete process.env.GEMINI_API_KEY;
  assert.equal((await ask("no key")).status, 503);
});

test("rejects malformed input before calling Gemini", async () => {
  mockGemini(() => answer("x"));
  for (const body of [null, {}, { messages: [] }, { messages: [null] }, { messages: [{ role: "system", content: "x" }] }]) {
    assert.equal((await handleChat(body, "bad")).status, 400);
  }
  assert.equal((await ask("x".repeat(501))).status, 400);
  assert.equal(calls.length, 0);
});

test("limits each visitor to 10 questions a minute", async () => {
  mockGemini(() => answer("ok"));
  for (let i = 0; i < 10; i++) assert.equal((await ask("hi", "1.2.3.4")).status, 200);
  assert.equal((await ask("hi", "1.2.3.4")).status, 429);
  assert.equal((await ask("hi", "5.6.7.8")).status, 200);
});
