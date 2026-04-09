import nodemailer from "nodemailer";

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function isMailConfigured(): boolean {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const to = (process.env.CONTACT_INBOX || user)?.trim();
  return Boolean(user && pass && to);
}

export async function sendContactMail(opts: {
  fromName: string;
  fromEmail: string;
  subject: string;
  message: string;
}): Promise<void> {
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const to = (process.env.CONTACT_INBOX || user)?.trim();

  if (!user || !pass || !to) {
    throw new Error("EMAIL_NOT_CONFIGURED");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const text = [
    `Name: ${opts.fromName}`,
    `Reply-To: ${opts.fromEmail}`,
    `Subject: ${opts.subject}`,
    "",
    opts.message,
  ].join("\n");

  const html = `
    <p><strong>Name:</strong> ${escapeHtml(opts.fromName)}</p>
    <p><strong>Reply-To:</strong> <a href="mailto:${escapeHtml(opts.fromEmail)}">${escapeHtml(opts.fromEmail)}</a></p>
    <p><strong>Subject:</strong> ${escapeHtml(opts.subject)}</p>
    <hr />
    <pre style="white-space:pre-wrap;font-family:system-ui,sans-serif;font-size:14px">${escapeHtml(opts.message)}</pre>
  `;

  await transporter.sendMail({
    from: `Portfolio site <${user}>`,
    to,
    replyTo: opts.fromEmail,
    subject: `[Portfolio] ${opts.subject} (from ${opts.fromName})`,
    text,
    html,
  });
}
