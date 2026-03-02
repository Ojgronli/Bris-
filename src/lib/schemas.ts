import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Navn må være minst 2 tegn"),
  email: z.string().email("Ugyldig e-postadresse"),
  phone: z
    .string()
    .min(8, "Ugyldig telefonnummer")
    .regex(/^[+]?[\d\s-]+$/, "Ugyldig telefonnummer"),
  company: z.string().optional(),
  message: z.string().min(10, "Meldingen må være minst 10 tegn"),
  captchaToken: z.string().min(1, "Vennligst bekreft at du ikke er en robot"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
