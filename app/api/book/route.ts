import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import { bookingSchema, bookingSummaryLines, type BookingInput } from "@/lib/booking-schema";
import { rateLimit } from "@/lib/rate-limit";
import { fillTemplate } from "@/lib/utils";

/**
 * POST /api/book
 * 1. Rate-limit per IP (5 requests / 10 minutes)
 * 2. Honeypot: bots that fill the hidden field get a fake success
 * 3. Validate with the same zod schema as the form
 * 4. Email the clinic via Resend, or log to the console when keys are missing
 */

const LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildEmail(data: BookingInput) {
  const lines = bookingSummaryLines(data);
  const subject = fillTemplate(siteConfig.booking.emailSubject, { name: data.name });
  const text = lines.join("\n");
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6">${lines
    .map((line) => {
      const [label, ...rest] = line.split(": ");
      return `<p style="margin:0 0 8px"><strong>${escapeHtml(label)}:</strong> ${escapeHtml(rest.join(": "))}</p>`;
    })
    .join("")}</div>`;
  return { subject, text, html };
}

export async function POST(request: Request) {
  const { errors } = siteConfig.booking;

  const limit = rateLimit(clientIp(request), LIMIT);
  if (!limit.allowed) {
    return Response.json(
      { ok: false, message: errors.tooManyRequests },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: errors.generic }, { status: 400 });
  }

  // Honeypot filled → pretend it worked so the bot moves on.
  if (
    typeof body === "object" &&
    body !== null &&
    "website" in body &&
    typeof body.website === "string" &&
    body.website.length > 0
  ) {
    return Response.json({ ok: true });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      fieldErrors[field] ??= issue.message;
    }
    return Response.json({ ok: false, message: errors.generic, fieldErrors }, { status: 400 });
  }

  const email = buildEmail(parsed.data);
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_TO_EMAIL;

  if (!apiKey || !to) {
    // Graceful fallback for local development and demos without email set up.
    console.log(
      `[booking] Email not configured. Request received:\n${email.subject}\n${email.text}`,
    );
    return Response.json({ ok: true });
  }

  try {
    const resend = new Resend(apiKey);
    const from =
      process.env.BOOKING_FROM_EMAIL || `${siteConfig.clinic.name} <onboarding@resend.dev>`;
    const { error } = await resend.emails.send({
      from,
      to,
      subject: email.subject,
      text: email.text,
      html: email.html,
      ...(parsed.data.email ? { replyTo: parsed.data.email } : {}),
    });
    if (error) throw new Error(error.message);
  } catch (error) {
    console.error("[booking] Failed to send email", error);
    return Response.json({ ok: false, message: errors.generic }, { status: 502 });
  }

  return Response.json({ ok: true });
}
