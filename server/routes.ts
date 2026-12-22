import type { Express } from "express";
import { createServer, type Server } from "http";
import path from "path";
import { handleChat } from "./chat/handler";
import { isMailConfigured, sendContactMail } from "./sendContactMail";

const RESUME_PATH = path.resolve(
  import.meta.dirname,
  "..",
  "attached_assets",
  "Manjunath Resume Updated.pdf",
);

const MAX = { name: 120, email: 254, subject: 200, message: 8000 };

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form → email to CONTACT_INBOX (e.g. your Gmail) when SMTP_* env is set
  app.post("/api/contact", async (req, res) => {
    try {
      const name = String(req.body?.name ?? "").trim();
      const email = String(req.body?.email ?? "").trim();
      const subject = String(req.body?.subject ?? "").trim();
      const message = String(req.body?.message ?? "").trim();

      if (!name || !email || !subject || !message) {
        return res.status(400).json({
          message: "All fields are required",
        });
      }

      if (
        name.length > MAX.name ||
        email.length > MAX.email ||
        subject.length > MAX.subject ||
        message.length > MAX.message
      ) {
        return res.status(400).json({
          message: "One or more fields are too long",
        });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          message: "Invalid email format",
        });
      }

      if (!isMailConfigured()) {
        console.warn(
          "Contact form: SMTP_USER / SMTP_PASS not set — configure .env to receive emails.",
        );
        return res.status(503).json({
          message:
            "Contact email is not configured on the server yet. Please email directly or try again later.",
        });
      }

      await sendContactMail({ fromName: name, fromEmail: email, subject, message });

      res.status(200).json({
        message: "Message sent successfully",
      });
    } catch (error: unknown) {
      const err = error as Error;
      if (err.message === "EMAIL_NOT_CONFIGURED") {
        return res.status(503).json({
          message:
            "Contact email is not configured on the server yet. Please email directly or try again later.",
        });
      }
      console.error("Contact form / mail error:", error);
      res.status(500).json({
        message: "Could not send your message. Please try again later or use the email address on this page.",
      });
    }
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
