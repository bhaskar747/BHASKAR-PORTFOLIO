"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);
const TO_EMAIL = "c.bhaskarreddy03@gmail.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContactEmail(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!name || !email || !message) {
    return { ok: false, error: "All fields are required." };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: "Invalid email address." };
  }

  try {
    await resend.emails.send({
      from: "Portfolio <noreply@resend.dev>",
      to: TO_EMAIL,
      replyTo: email,
      subject: `Contact form: ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    });
    return { ok: true };
  } catch {
    return { ok: false, error: "Failed to send email. Please try again later." };
  }
}
