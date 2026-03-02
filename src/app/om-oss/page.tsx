import Link from "next/link";
import type { Metadata } from "next";
import { User, Award, Calendar, Building, MapPin, Headphones, Heart, BarChart3 } from "lucide-react";

import { MotionWrapper, StaggerContainer, StaggerItem } from "@/components/motion-wrapper";
import { BreadcrumbSchema } from "@/components/schema-org";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Om oss – Bris Økonomi AS",
  description:
    "Bli kjent med Bris Økonomi AS. Godkjent regnskapsselskap i Sandefjord, ledet av statsautorisert regnskapsfører Dag Are Hedberg.",
  alternates: { canonical: "https://brisokonomi.no/om-oss" },
};

export default function OmOssPage() {
  const fullAddress = `${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}`;
  const postalAddress = `${siteConfig.postalAddress.line}, ${siteConfig.postalAddress.street}, ${siteConfig.postalAddress.postalCode} ${siteConfig.postalAddress.city}`;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Hjem", url: siteConfig.url },
          { name: "Om oss", url: `${siteConfig.url}/om-oss` },
        ]}
      />

      {/* Hero Section */}
      <section className="bg-bris-deep py-12 text-white md:py-16">
        <div className="mx-auto w-full max-w-7xl px-6">
          <MotionWrapper>
            <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Om Bris Økonomi
            </h1>
            <p className="max-w-2xl text-lg text-slate-300">
              Godkjent regnskapsselskap i Sandefjord – din naturlige samtalepartner for
              økonomi.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[1fr,340px] lg:gap-16">
            {/* Left column: Main text */}
            <MotionWrapper className="space-y-6">
              <p className="leading-relaxed text-bris-gray">
                Vi er et godkjent regnskapsselskap som tilbyr regnskaps- og
                rådgivningstjenester, med fokus på oversikt, enkelhet og trygghet. Sammen
                finner vi rutiner og en arbeidsdeling som passer deres behov – slik at
                dere kan fokusere på kjernevirksomheten.
              </p>
              <p className="leading-relaxed text-bris-gray">
                Vi er genuint opptatt av deres virksomhet og hvordan vi kan bidra til
                vekst og effektiv drift. Med automatisering, tilpasset rapportering og
                tett samhandling gjør vi økonomistyring både mer relevant og mindre
                tidkrevende.
              </p>
              <p className="leading-relaxed text-bris-gray">
                Det kan være ensomt å lede en liten eller mellomstor bedrift. Derfor
                ønsker vi å være deres naturlige samtalepartner – tilgjengelige,
                engasjerte og alltid med blikket på det som betyr noe for dere.
              </p>
              <p className="leading-relaxed text-bris-gray">
                Hos Bris Økonomi strekker vi oss langt for å gi deg full oversikt over
                økonomien.
              </p>
            </MotionWrapper>

            {/* Right column: Info card */}
            <MotionWrapper delay={0.1}>
              <Card className="sticky top-24 border-bris-gray/20 bg-bris-light shadow-lg">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <User className="mt-0.5 size-5 shrink-0 text-bris-blue" aria-hidden />
                      <div>
                        <p className="text-sm font-medium text-bris-gray">Daglig leder</p>
                        <p className="font-semibold text-bris-deep">{siteConfig.founder}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Award className="mt-0.5 size-5 shrink-0 text-bris-blue" aria-hidden />
                      <div>
                        <p className="text-sm font-medium text-bris-gray">Tittel</p>
                        <p className="font-semibold text-bris-deep">
                          {siteConfig.founderTitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Calendar className="mt-0.5 size-5 shrink-0 text-bris-blue" aria-hidden />
                      <div>
                        <p className="text-sm font-medium text-bris-gray">Etablert</p>
                        <p className="font-semibold text-bris-deep">
                          {siteConfig.established}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Building className="mt-0.5 size-5 shrink-0 text-bris-blue" aria-hidden />
                      <div>
                        <p className="text-sm font-medium text-bris-gray">Org.nr.</p>
                        <p className="font-semibold text-bris-deep">{siteConfig.orgNr}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 size-5 shrink-0 text-bris-blue" aria-hidden />
                      <div>
                        <p className="text-sm font-medium text-bris-gray">
                          Forretningsadresse
                        </p>
                        <p className="font-semibold text-bris-deep">{fullAddress}</p>
                        <p className="mt-1 text-sm text-bris-gray">Postadresse</p>
                        <p className="text-bris-deep">{postalAddress}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-bris-light py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <MotionWrapper className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-bris-deep sm:text-4xl">
              Våre verdier
            </h2>
          </MotionWrapper>

          <StaggerContainer className="grid gap-8 md:grid-cols-3">
            <StaggerItem>
              <Card className="h-full border-bris-gray/20 bg-white shadow-sm transition-shadow hover:shadow-md">
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-bris-blue/10">
                    <Headphones className="size-6 text-bris-blue" aria-hidden />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-bris-deep">
                    Tilgjengelighet
                  </h3>
                  <p className="text-bris-gray">
                    Vi ønsker å være deres naturlige samtalepartner. Du får rask respons
                    og en dedikert kontaktperson som kjenner virksomheten din.
                  </p>
                </CardContent>
              </Card>
            </StaggerItem>
            <StaggerItem>
              <Card className="h-full border-bris-gray/20 bg-white shadow-sm transition-shadow hover:shadow-md">
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-bris-green/10">
                    <Heart className="size-6 text-bris-green" aria-hidden />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-bris-deep">
                    Engasjement
                  </h3>
                  <p className="text-bris-gray">
                    Vi er genuint opptatt av deres virksomhet og hvordan vi kan bidra til
                    vekst. Med blikket på det som betyr noe for dere.
                  </p>
                </CardContent>
              </Card>
            </StaggerItem>
            <StaggerItem>
              <Card className="h-full border-bris-gray/20 bg-white shadow-sm transition-shadow hover:shadow-md">
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-bris-blue/10">
                    <BarChart3 className="size-6 text-bris-blue" aria-hidden />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-bris-deep">Oversikt</h3>
                  <p className="text-bris-gray">
                    Vi strekker oss langt for å gi deg full oversikt over økonomien. Med
                    tilpasset rapportering og tett samhandling gjør vi økonomistyring
                    relevant og oversiktlig.
                  </p>
                </CardContent>
              </Card>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-bris-blue py-16">
        <div className="mx-auto w-full max-w-7xl px-6">
          <MotionWrapper className="text-center">
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
              La oss ta en prat
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-lg text-blue-100">
              Har du spørsmål eller ønsker å høre mer om hvordan vi kan hjelpe? Ta
              kontakt for en uforpliktende samtale.
            </p>
            <Button asChild size="lg" className="bg-white text-bris-blue hover:bg-slate-100">
              <Link href="/kontakt">Kontakt oss</Link>
            </Button>
          </MotionWrapper>
        </div>
      </section>
    </>
  );
}
