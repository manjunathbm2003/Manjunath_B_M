import { handleContact } from "../server/contact.js";

/** Vercel Function. Local development serves the same handler from server/routes.ts. */
export async function POST(request: Request): Promise<Response> {
  const { status, body } = await handleContact(await request.json().catch(() => null));
  return Response.json(body, { status });
}
