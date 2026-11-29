"use server"

import nodemailer from 'nodemailer';
import { headers } from 'next/headers';
import { z } from 'zod';

const schema = z.object({
  name: z.string().trim().min(2).max(50),
  email: z.string().trim().email().max(100),
  subject: z.string().trim().min(2).max(50),
  content: z.string().trim().max(200),
});

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Best-effort in-memory rate limit (per server instance): 3 messages / 10 min / IP.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export default async function sendEmail(name: string, from: string, subject: string, content: string) {
  const parsed = schema.safeParse({ name, email: from, subject, content });
  if (!parsed.success) {
    return { success: false, message: "Please check the form fields and try again." };
  }
  const data = parsed.data;

  const h = headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return { success: false, message: "Too many messages. Please try again later." };
  }

  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  try {
    await transport.sendMail({
      from: process.env.SMTP_USER,
      replyTo: { name: data.name.replace(/[\r\n"<>]/g, ""), address: data.email },
      to: process.env.SMTP_USER,
      subject: data.subject.replace(/[\r\n]+/g, " "),
      html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>From:</strong> ${escapeHtml(data.name)} (${escapeHtml(data.email)})</p>
      <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
      <div style="border-top: 1px solid #eee; padding-top: 10px; margin-top: 10px; white-space: pre-wrap;">${escapeHtml(data.content)}</div>
      `,
    });
    return { success: true, message: "Thank you! Your message has been sent successfully." };
  } catch (error) {
    console.error("SMTP error:", error);
    return { success: false, message: "Failed to send your message. Please try again later." };
  }
}
