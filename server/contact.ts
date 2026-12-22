import { isMailConfigured, sendContactMail } from "./sendContactMail.js";

const MAX = { name: 120, email: 254, subject: 200, message: 8000 };

export interface ContactResult {
  status: number;
  body: { message: string };
}

/** Contact form → email to CONTACT_INBOX (e.g. your Gmail) when SMTP_* env is set */
export async function handleContact(requestBody: unknown): Promise<ContactResult> {
  const input = (requestBody ?? {}) as Record<string, unknown>;
  try {
    const name = String(input.name ?? "").trim();
    const email = String(input.email ?? "").trim();
    const subject = String(input.subject ?? "").trim();
    const message = String(input.message ?? "").trim();

    if (!name || !email || !subject || !message) {
      return {
        status: 400,
        body: {
          message: "All fields are required",
        },
      };
    }

    if (
      name.length > MAX.name ||
      email.length > MAX.email ||
      subject.length > MAX.subject ||
      message.length > MAX.message
    ) {
      return {
        status: 400,
        body: {
          message: "One or more fields are too long",
        },
      };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return {
        status: 400,
        body: {
          message: "Invalid email format",
        },
      };
    }

    if (!isMailConfigured()) {
      console.warn(
        "Contact form: SMTP_USER / SMTP_PASS not set — set them to receive emails.",
      );
      return {
        status: 503,
        body: {
          message:
            "Contact email is not configured on the server yet. Please email directly or try again later.",
        },
      };
    }

    await sendContactMail({ fromName: name, fromEmail: email, subject, message });

    return {
      status: 200,
      body: {
        message: "Message sent successfully",
      },
    };
  } catch (error: unknown) {
    const err = error as Error;
    if (err.message === "EMAIL_NOT_CONFIGURED") {
      return {
        status: 503,
        body: {
          message:
            "Contact email is not configured on the server yet. Please email directly or try again later.",
        },
      };
    }
    console.error("Contact form / mail error:", error);
    return {
      status: 500,
      body: {
        message:
          "Could not send your message. Please try again later or use the email address on this page.",
      },
    };
  }
}
