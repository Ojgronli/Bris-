import Link from "next/link";
import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

import { MotionWrapper } from "@/components/motion-wrapper";
import { BreadcrumbSchema } from "@/components/schema-org";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { NewsletterForm } from "@/components/newsletter-form";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Kontakt oss – Bris Økonomi AS",
  description:
    "Ta kontakt med Bris Økonomi AS i Sandefjord. Ring 936 20 297 eller send oss en melding via kontaktskjemaet.",
  alternates: { canonical: "https://brisokonomi.no/kontakt" },
};

export default function KontaktPage() {
  const fullAddress = `${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Hjem", url: siteConfig.url },
          { name: "Kontakt", url: `${siteConfig.url}/kontakt` },
        ]}
      />

      {/* Hero Section */}
      <section className="bg-bris-deep py-12 text-white md:py-16">
        <div className="mx-auto w-full max-w-7xl px-6">
          <MotionWrapper>
            <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Kontakt oss
            </h1>
            <p className="max-w-2xl text-lg text-slate-300">
              Vi hører gjerne fra deg. Ta kontakt for en uforpliktende prat om hvordan vi
              kan hjelpe din bedrift.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Two-column layout: ContactForm + Contact info */}
      <section className="py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr,400px] lg:gap-16">
            {/* Left: ContactForm */}
            <MotionWrapper>
              <ContactForm />
            </MotionWrapper>

            {/* Right: Contact info + map placeholder */}
            <div className="space-y-8">
              <MotionWrapper delay={0.1}>
                <Card className="border-bris-gray/20 bg-bris-light shadow-lg">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="flex items-center gap-3 text-bris-deep transition-colors hover:text-bris-blue"
                      >
                        <Mail className="size-5 shrink-0 text-bris-blue" aria-hidden />
                        <span>{siteConfig.email}</span>
                      </a>
                      <a
                        href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                        className="flex items-center gap-3 text-bris-deep transition-colors hover:text-bris-blue"
                      >
                        <Phone className="size-5 shrink-0 text-bris-blue" aria-hidden />
                        <span>{siteConfig.phone}</span>
                      </a>
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-bris-deep transition-colors hover:text-bris-blue"
                      >
                        <MapPin className="size-5 shrink-0 text-bris-blue" aria-hidden />
                        <span>{fullAddress}</span>
                      </a>
                      <div className="flex items-center gap-3 text-bris-deep">
                        <Clock className="size-5 shrink-0 text-bris-blue" aria-hidden />
                        <span>Man–Fre 08:00–16:00</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </MotionWrapper>

              {/* Map placeholder */}
              <MotionWrapper delay={0.15}>
                <div
                  className="aspect-video overflow-hidden rounded-lg border border-bris-gray/20 bg-bris-light"
                  aria-hidden
                >
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-full w-full items-center justify-center text-bris-gray transition-colors hover:text-bris-blue"
                  >
                    <span className="text-sm">Vis kart</span>
                  </a>
                </div>
              </MotionWrapper>
            </div>
          </div>
        </div>
      </section>

      {/* Book møte section */}
      <section id="book-mote" className="bg-bris-light py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <MotionWrapper className="max-w-2xl">
            <h2 className="mb-4 text-3xl font-bold text-bris-deep sm:text-4xl">
              Book et møte
            </h2>
            <p className="mb-6 text-bris-gray">
              Ønsker du å møte oss? Book et uforpliktende møte der vi kan diskutere dine
              behov.
            </p>
            <Button asChild className="bg-bris-blue hover:bg-bris-blue/90">
              <Link href="#">Book møte via Calendly</Link>
            </Button>
          </MotionWrapper>
        </div>
      </section>

      {/* Newsletter section */}
      <section className="py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <MotionWrapper className="mx-auto max-w-xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-bris-deep sm:text-4xl">
              Nyhetsbrev
            </h2>
            <p className="mb-8 text-bris-gray">
              Hold deg oppdatert med nyheter og tips om økonomi og regnskap.
            </p>
            <NewsletterForm />
          </MotionWrapper>
        </div>
      </section>
    </>
  );
}
