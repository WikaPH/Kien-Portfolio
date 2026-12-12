import nodemailer from "nodemailer";
import { cleanInquiry, inquiryMail, inquiryProblem } from "../src/lib/inquiry.js";

/**
 * Sends the contact form to Kien's inbox over Wika's Google Workspace SMTP. Nothing is stored.
 *
 * Settings (same names as Wika-Landing): SMTP_USER, SMTP_PASSWORD (an app password), MAIL_FROM_ADDRESS,
 * and optionally SMTP_HOST, SMTP_PORT and CONTACT_TO. Without them it answers 503 and the form offers
 * the visitor a ready-written email instead.
 */
const env = process.env;
const TO = env.CONTACT_TO ?? "kienleriss28@gmail.com";

const json = (status: number, body: Record<string, unknown>) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

/** Five messages per visitor every ten minutes. Kept in memory, so it slows a spammer down rather than stopping one. */
const WINDOW = 10 * 60_000;
const LIMIT = 5;
const seen = new Map<string, number[]>();
const tooMany = (ip: string, now = Date.now()) => {
  for (const [k, t] of seen) if (now - t[t.length - 1] > WINDOW) seen.delete(k);
  const recent = (seen.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return true;
  seen.set(ip, [...recent, now]);
  return false;
};

const sameSite = (request: Request) => {
  const origin = request.headers.get("origin");
  try {
    return !!origin && new URL(origin).host === (request.headers.get("x-forwarded-host") ?? request.headers.get("host"));
  } catch {
    return false;
  }
};

const handle = async (request: Request) => {
  if (request.method !== "POST") return json(405, { error: "method" });
  if (!sameSite(request)) return json(403, { error: "origin" });

  const body = await request.text();
  if (body.length > 20_000) return json(413, { error: "size" });
  let raw: Record<string, unknown>;
  try {
    raw = JSON.parse(body);
  } catch {
    return json(400, { error: "json" });
  }

  // A field people never see. A bot that fills it in is told everything went well.
  if (raw?.leave_blank) return json(200, { ok: true });

  const inquiry = cleanInquiry(raw);
  const field = inquiryProblem(inquiry);
  if (field) return json(422, { error: "field", field });

  if (!env.SMTP_USER || !env.SMTP_PASSWORD) return json(503, { error: "setup" });
  if (tooMany(request.headers.get("x-real-ip") ?? "unknown")) return json(429, { error: "busy" });

  const port = Number(env.SMTP_PORT ?? 587);
  const mailer = nodemailer.createTransport({
    host: env.SMTP_HOST ?? "smtp.gmail.com",
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    // Google shows app passwords with spaces that are not part of them.
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD.replace(/\s+/g, "") },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 12_000,
  });
  try {
    await mailer.sendMail({
      from: { name: "kienserapio.com", address: env.MAIL_FROM_ADDRESS ?? env.SMTP_USER },
      to: TO,
      replyTo: { name: inquiry.name, address: inquiry.email },
      ...inquiryMail(inquiry),
    });
    return json(200, { ok: true });
  } catch (e) {
    // The reason only: never the message, the visitor or the settings.
    console.error("contact: send failed", (e as { code?: string }).code ?? "unknown");
    return json(502, { error: "send" });
  } finally {
    mailer.close();
  }
};

export default { fetch: handle };
