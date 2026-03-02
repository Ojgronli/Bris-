"use client";

import { useEffect, useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { contactFormSchema, type ContactFormData } from "@/lib/schemas";
import { submitContactForm } from "@/app/kontakt/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: string | HTMLElement,
        options: {
          sitekey: string;
          callback?: (token: string) => void;
          "error-callback"?: () => void;
          "expired-callback"?: () => void;
          theme?: "light" | "dark" | "auto";
          size?: "normal" | "compact" | "flexible";
        }
      ) => string;
      remove: (widgetId: string) => void;
    };
  }
}

const TURNSTILE_SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

export function ContactForm() {
  const [resultMessage, setResultMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [captchaResetKey, setCaptchaResetKey] = useState(0);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
    setError,
    clearErrors,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
      captchaToken: "",
    },
  });

  const captchaCallback = useCallback(
    (token: string) => {
      setValue("captchaToken", token);
      clearErrors("captchaToken");
    },
    [setValue, clearErrors]
  );

  useEffect(() => {
    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    if (!siteKey) return;

    const container = document.getElementById("turnstile-container");
    if (!container) return;

    const loadScript = (): Promise<void> => {
      return new Promise((resolve, reject) => {
        if (window.turnstile) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.src = TURNSTILE_SCRIPT_URL;
        script.async = true;
        script.defer = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("Failed to load Turnstile script"));
        document.head.appendChild(script);
      });
    };

    let widgetId: string | null = null;

    loadScript().then(() => {
      if (window.turnstile && container) {
        widgetId = window.turnstile.render("#turnstile-container", {
          sitekey: siteKey,
          callback: captchaCallback,
          "error-callback": () => setValue("captchaToken", ""),
          "expired-callback": () => setValue("captchaToken", ""),
          theme: "light",
        });
      }
    });

    return () => {
      if (widgetId && window.turnstile) {
        window.turnstile.remove(widgetId);
      }
    };
  }, [captchaCallback, captchaResetKey]);

  const onSubmit = async (data: ContactFormData) => {
    setResultMessage(null);
    const result = await submitContactForm(data);
    setResultMessage({ type: result.success ? "success" : "error", text: result.message });
    if (result.success) {
      reset();
      setValue("captchaToken", "");
      setCaptchaResetKey((k) => k + 1);
    }
  };

  return (
    <Card className="border-bris-gray/20 bg-bris-light shadow-lg">
      <CardHeader>
        <CardTitle className="text-bris-deep text-xl">Kontakt oss</CardTitle>
        <CardDescription className="text-bris-gray">
          Fyll ut skjemaet under, så tar vi kontakt så snart som mulig.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit, (err) => {
            if (err.captchaToken) {
              setError("captchaToken", { message: err.captchaToken.message });
            }
          })}
          className="space-y-6"
        >
          {resultMessage && (
            <div
              role="alert"
              className={`rounded-md px-4 py-3 text-sm ${
                resultMessage.type === "success"
                  ? "bg-bris-green/10 text-bris-green border border-bris-green/20"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {resultMessage.text}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Navn</Label>
              <Input
                id="name"
                placeholder="Ditt fulle navn"
                {...register("name")}
                aria-invalid={!!errors.name}
                className="border-bris-gray/30 focus:border-bris-blue focus:ring-bris-blue/30"
              />
              {errors.name && (
                <p className="text-sm text-red-600" role="alert">
                  {errors.name.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-post</Label>
              <Input
                id="email"
                type="email"
                placeholder="din@epost.no"
                {...register("email")}
                aria-invalid={!!errors.email}
                className="border-bris-gray/30 focus:border-bris-blue focus:ring-bris-blue/30"
              />
              {errors.email && (
                <p className="text-sm text-red-600" role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="phone">Telefon</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+47 123 45 678"
                {...register("phone")}
                aria-invalid={!!errors.phone}
                className="border-bris-gray/30 focus:border-bris-blue focus:ring-bris-blue/30"
              />
              {errors.phone && (
                <p className="text-sm text-red-600" role="alert">
                  {errors.phone.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Bedrift (valgfritt)</Label>
              <Input
                id="company"
                placeholder="Bedriftsnavn"
                {...register("company")}
                className="border-bris-gray/30 focus:border-bris-blue focus:ring-bris-blue/30"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Melding</Label>
            <Textarea
              id="message"
              placeholder="Skriv din melding her..."
              rows={5}
              {...register("message")}
              aria-invalid={!!errors.message}
              className="border-bris-gray/30 focus:border-bris-blue focus:ring-bris-blue/30 min-h-[120px]"
            />
            {errors.message && (
              <p className="text-sm text-red-600" role="alert">
                {errors.message.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <div id="turnstile-container" />
            {errors.captchaToken && (
              <p className="text-sm text-red-600" role="alert">
                {errors.captchaToken.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-bris-blue hover:bg-bris-blue/90 text-white w-full sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Sender...
              </>
            ) : (
              "Send henvendelse"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
