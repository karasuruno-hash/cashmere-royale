import { NextResponse } from "next/server";
import { site } from "@/config/site";

/**
 * Contact form endpoint.
 * Sends the message by e-mail through Resend (https://resend.com) once these
 * environment variables are set in the hosting dashboard (never in code):
 *   RESEND_API_KEY   API key from Resend
 *   CONTACT_TO       the address that receives the messages
 *   CONTACT_FROM     a sender on a domain verified in Resend
 * Without them the form answers "available soon" and nothing is stored.
 */

const hits = new Map<string, number[]>();
const LIMIT = 5; // messages per IP …
const WINDOW = 60 * 60 * 1000; // … per hour

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Bots fill the hidden field; pretend success and drop the message.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const message = clean(body.message, 4000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    return NextResponse.json({ ok: false }, { status: 422 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;
  if (!key || !to || !from) return NextResponse.json({ ok: false }, { status: 503 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Neue Nachricht über ${site.brand.fullName}`,
      text: `Name: ${name}\nE-Mail: ${email}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${escape(name)}<br><strong>E-Mail:</strong> ${escape(email)}</p><p style="white-space:pre-line">${escape(message)}</p>`,
    }),
  });

  return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
}
