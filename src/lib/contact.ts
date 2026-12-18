import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const DEFAULT_API_URL = "https://api.visaguardafrica.com";
const TIMEOUT_MS = 15_000;

// Limits leave room for the company line within the API's 5,000 character message cap.
export const CONTACT_LIMITS = { name: 255, company: 200, message: 4700 } as const;

const contactSchema = z.object({
  name: z.string().trim().min(1).max(CONTACT_LIMITS.name),
  company: z.string().trim().max(CONTACT_LIMITS.company),
  email: z.string().trim().email(),
  subject: z.string().trim().min(1).max(255),
  message: z.string().trim().min(1).max(CONTACT_LIMITS.message),
});

export type ContactResult = { ok: true } | { ok: false; reason: "invalid" | "unavailable" };

// Runs on our server because the API only accepts cross-origin calls from known origins.
export const sendContactMessage = createServerFn({ method: "POST" })
  .validator((input: z.input<typeof contactSchema>) => input)
  .handler(async ({ data }): Promise<ContactResult> => {
    const parsed = contactSchema.safeParse(data);
    if (!parsed.success) return { ok: false, reason: "invalid" };

    const { name, company, email, subject, message } = parsed.data;
    const baseUrl = (process.env.VGA_API_URL || DEFAULT_API_URL).replace(/\/+$/, "");

    try {
      const res = await fetch(`${baseUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          // The API has no company field, so it travels with the message.
          message: company ? `Company: ${company}\n\n${message}` : message,
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (res.ok) return { ok: true };
      console.error(`Contact API responded with ${res.status}`);
      return { ok: false, reason: res.status === 422 ? "invalid" : "unavailable" };
    } catch (error) {
      console.error("Contact API request failed", error);
      return { ok: false, reason: "unavailable" };
    }
  });
