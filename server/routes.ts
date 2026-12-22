import type { Express } from "express";
import { createServer, type Server } from "http";
import path from "path";
import { handleChat } from "./chat/handler";
import { handleContact } from "./contact";

const RESUME_PATH = path.resolve(
  import.meta.dirname,
  "..",
  "attached_assets",
  "Manjunath Resume Updated.pdf",
);

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form (on Vercel, api/contact.ts serves this route)
  app.post("/api/contact", async (req, res) => {
    const { status, body } = await handleContact(req.body);
    res.status(status).json(body);
  });

  // Portfolio chatbot (on Vercel, api/chat.ts serves this route)
  app.post("/api/chat", async (req, res) => {
    const { status, body } = await handleChat(req.body, req.ip ?? "unknown");
    res.status(status).json(body);
  });

  // Resume download endpoint
  app.get("/api/resume", (_req, res) => {
    res.download(RESUME_PATH, "Manjunath_BM_Resume.pdf");
  });

  const httpServer = createServer(app);
  return httpServer;
}
