"use server";

import { contactFormSchema, type ContactFormData } from "@/lib/schemas";
import { rateLimit } from "@/lib/rate-limit";

type ActionResult = {
  success: boolean;
  message: string;
};

export async function submitContactForm(data: ContactFormData): Promise<ActionResult> {
  // Validate with zod
  const parsed = contactFormSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, message: "Ugyldig data. Vennligst sjekk skjemaet." };
  }

  // Rate limit by email
  const { success: allowed } = rateLimit(parsed.data.email);
  if (!allowed) {
    return { success: false, message: "For mange henvendelser. Vennligst prøv igjen senere." };
  }

  // Verify Turnstile CAPTCHA
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    try {
      const verifyResponse = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: parsed.data.captchaToken,
        }),
      });
      const verifyResult = await verifyResponse.json();
      if (!verifyResult.success) {
        return { success: false, message: "CAPTCHA-verifisering feilet. Prøv igjen." };
      }
    } catch {
      return { success: false, message: "Kunne ikke verifisere CAPTCHA. Prøv igjen." };
    }
  }

  // Send email using Resend or Nodemailer
  try {
    const resendApiKey = process.env.RESEND_API_KEY;

    if (resendApiKey) {
      const { Resend } = await import("resend");
      const resend = new Resend(resendApiKey);
      await resend.emails.send({
        from: process.env.EMAIL_FROM || "noreply@brisokonomi.no",
        to: process.env.EMAIL_TO || "post@brisokonomi.no",
        subject: `Ny henvendelse fra ${parsed.data.name}`,
        html: buildEmailHtml(parsed.data),
      });
    } else {
      const nodemailer = await import("nodemailer");
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || "noreply@brisokonomi.no",
        to: process.env.EMAIL_TO || "post@brisokonomi.no",
        subject: `Ny henvendelse fra ${parsed.data.name}`,
        html: buildEmailHtml(parsed.data),
      });
    }

    return { success: true, message: "Takk for din henvendelse! Vi tar kontakt så snart som mulig." };
  } catch {
    console.error("Failed to send email");
    return { success: false, message: "Noe gikk galt. Vennligst prøv igjen eller kontakt oss direkte." };
  }
}

function buildEmailHtml(data: ContactFormData): string {
  return `
    <h2>Ny henvendelse fra kontaktskjema</h2>
    <p><strong>Navn:</strong> ${data.name}</p>
    <p><strong>E-post:</strong> ${data.email}</p>
    <p><strong>Telefon:</strong> ${data.phone}</p>
    ${data.company ? `<p><strong>Bedrift:</strong> ${data.company}</p>` : ""}
    <p><strong>Melding:</strong></p>
    <p>${data.message.replace(/\n/g, "<br>")}</p>
  `;
}
