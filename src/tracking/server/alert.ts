import { Resend } from "resend";

// One alert per 15 minutes per server instance, so an outage does not flood the inbox.
const ALERT_INTERVAL_MS = 15 * 60 * 1000;
let lastAlertAt = 0;

/**
 * Logs a form delivery problem without personal data and emails ALERT_EMAIL.
 * `detail` must never contain names, emails, phone numbers or message text.
 */
export async function reportFormError(where: "email" | "evolio" | "both", detail: string) {
  console.error(`[kontakt] delivery failed (${where}): ${detail}`);

  const to = process.env.ALERT_EMAIL;
  const apiKey = process.env.RESEND_API_KEY;
  const now = Date.now();
  if (!to || !apiKey || now - lastAlertAt < ALERT_INTERVAL_MS) return;
  lastAlertAt = now;

  const env = process.env.VERCEL_ENV ?? "local";
  try {
    await new Resend(apiKey).emails.send({
      from: process.env.CONTACT_FROM ?? "MB Law <office@mblaw.rs>",
      to,
      subject: `${env === "production" ? "" : "[TEST] "}Upozorenje: kontakt forma mblaw.rs (${where})`,
      text: [
        `Greška pri slanju upita sa sajta mblaw.rs.`,
        `Deo: ${where}`,
        `Detalj: ${detail}`,
        `Okruženje: ${env}`,
        `Vreme: ${new Date(now).toISOString()}`,
        ``,
        `Sledeće upozorenje najranije za 15 minuta.`,
      ].join("\n"),
    });
  } catch (error) {
    console.error("[kontakt] alert email failed", error instanceof Error ? error.name : "unknown");
  }
}
