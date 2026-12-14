import { person } from "@/data/portfolio";

/**
 * Contact form handler. Sends through Resend when RESEND_API_KEY is set
 * (CONTACT_TO defaults to the email in data/portfolio.ts, CONTACT_FROM to Resend's test sender).
 * Without a key it answers 501 and the form falls back to the visitor's mail app.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().slice(0, 200);
  const message = String(body.message ?? "").trim().slice(0, 5000);
  if (body.company) return Response.json({ ok: true }); // honeypot: pretend it worked
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 2) {
    return Response.json({ error: "Please fill in your name, a valid email and a message." }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ error: "Mail is not configured" }, { status: 501 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? person.email],
      reply_to: email,
      subject: `Portfolio: hello from ${name}`,
      text: `${message}\n\n— ${name} <${email}>`,
    }),
  });
  if (!res.ok) return Response.json({ error: "Could not send right now." }, { status: 502 });
  return Response.json({ ok: true });
}
