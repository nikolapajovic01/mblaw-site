import { after } from "next/server";
import { Resend } from "resend";
import { FIRM } from "@/lib/seo";
import {
  contactEmailHtml,
  contactEmailText,
  contactFieldError,
  parseContactPayload,
} from "@/lib/contact";
import { contactFormType, isTrackingEnabled } from "@/tracking/tracking.config";
import { sanitizeAttribution, sendToEvolio, type EvolioResult } from "@/tracking/server/evolio";
import { reportFormError } from "@/tracking/server/alert";
import { clientIp, isRateLimited } from "@/tracking/server/rate-limit";

export const runtime = "nodejs";

const SITE_ORIGIN = "https://mblaw.rs";

function safePageUrl(value: string) {
  try {
    const url = new URL(value);
    // Path only: a query string could carry personal data.
    return `${url.protocol}//${url.host}${url.pathname}`;
  } catch {
    return `${SITE_ORIGIN}/sr/kontakt`;
  }
}

async function sendEmail(payload: ReturnType<typeof parseContactPayload>, test: boolean) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { ok: false as const, reason: "RESEND_API_KEY missing" };

  const from = process.env.CONTACT_FROM ?? `MB Law <${FIRM.email}>`;
  const to = process.env.CONTACT_TO ?? FIRM.email;

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: payload.email,
      subject: `${test ? "[TEST] " : ""}Upit sa sajta: ${payload.name}`,
      text: contactEmailText(payload),
      html: contactEmailHtml(payload),
      tags: [{ name: "source", value: "website" }],
    });
    return error ? { ok: false as const, reason: `Resend ${error.name}` } : { ok: true as const };
  } catch (error) {
    return { ok: false as const, reason: `Resend ${error instanceof Error ? error.name : "unknown"}` };
  }
}

export async function POST(request: Request) {
  if (isRateLimited(clientIp(request))) {
    return Response.json({ error: "rate" }, { status: 429 });
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const payload = parseContactPayload(raw);

  if (payload.website) {
    return Response.json({ ok: true });
  }

  const field = contactFieldError(payload);
  if (field) {
    return Response.json({ error: field }, { status: 400 });
  }

  const tracking = isTrackingEnabled();
  const formType = contactFormType(payload.areaSlug);

  const evolioTask: Promise<EvolioResult> = tracking
    ? sendToEvolio({
        formType,
        contact: {
          name: payload.name,
          email: payload.email,
          ...(payload.phone ? { phone: payload.phone } : {}),
        },
        // Evolio receives the message; the backend does not store it for now.
        message: payload.message,
        consents: { email: payload.consentEmail, viber: false, sms: false },
        consentText: payload.consentText,
        attribution: sanitizeAttribution(payload.attribution),
        pageUrl: safePageUrl(payload.pageUrl),
      })
    : Promise.resolve({ status: "skipped" });

  const [email, evolio] = await Promise.all([sendEmail(payload, !tracking), evolioTask]);

  const emailFailed = !email.ok;
  const evolioFailed = evolio.status === "failed";

  if (emailFailed || evolioFailed) {
    const where = emailFailed && evolioFailed ? "both" : emailFailed ? "email" : "evolio";
    const detail = [
      emailFailed ? `email: ${email.reason}` : "",
      evolioFailed ? `evolio: ${evolio.reason}` : "",
      `formType: ${formType}`,
    ]
      .filter(Boolean)
      .join("; ");
    after(() => reportFormError(where, detail));
  }

  // The inquiry counts as received if at least one channel took it.
  if (email.ok || evolio.status === "sent") {
    return Response.json({ ok: true, formType });
  }
  return Response.json({ error: "send" }, { status: 500 });
}
