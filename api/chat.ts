import { handleChat } from "../server/chat/handler.js";

/** Vercel Function. Local development serves the same handler from server/routes.ts. */
export async function POST(request: Request): Promise<Response> {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const { status, body } = await handleChat(await request.json().catch(() => null), ip);
  return Response.json(body, { status });
}
