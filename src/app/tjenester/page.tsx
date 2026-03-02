import Link from "next/link";
import type { Metadata } from "next";
import {
  BookOpen,
  FileText,
  Users,
  Zap,
  BarChart3,
  TrendingUp,
  Rocket,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { MotionWrapper, StaggerContainer, StaggerItem } from "@/components/motion-wrapper";
import { FAQSchema, BreadcrumbSchema } from "@/components/schema-org";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { siteConfig, services } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  FileText,
  Users,
  Zap,
  BarChart3,
  TrendingUp,
  Rocket,
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/å/g, "a")
    .replace(/ø/g, "o")
    .replace(/æ/g, "ae")
    .replace(/&/g, "og")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const serviceBullets: Record<string, string[]> = {
  "Bokføring & regnskapsføring": [
    "Avstemming av bank og reskontro",
    "MVA-oppgaver og momsrapportering",
    "Kunde- og leverandørfakturering",
    "Kontroll av bilag og dokumentasjon",
  ],
  "Årsregnskap og skattemelding": [
    "Årsregnskap i henhold til regnskapsloven",
    "Skattemelding til Skatteetaten",
    "Påmelding til Brønnøysund",
    "Fristovervåking og innlevering",
  ],
  "Lønn, A-melding, feriepenger": [
    "Lønnskjøring og lønnsslipper",
    "A-melding til Skatteetaten",
    "Feriepenger og ferieavsetning",
    "Sykepenger og andre ytelser",
  ],
  "Automatisering og integrasjoner": [
    "Integrasjon med Tripletex, Fiken og PowerOffice",
    "Bankavstemming og automatisk matching",
    "Automatisk MVA-oppgjør",
    "API-koblinger og dataflyt",
  ],
  "Tilpasset rapportering og økonomisk rådgivning": [
    "Skreddersydde rapporter og dashboards",
    "KPI-analyser og nøkkeltall",
    "Økonomisk analyse og sparring",
    "Månedlig eller kvartalsvis oppfølging",
  ],
  "Budsjett og prognose": [
    "Årlig budsjett og budsjettkontroll",
    "Cash flow-prognose",
    "Scenarioanalyse og what-if",
    "Sammenligning av faktisk vs. budsjett",
  ],
  "Oppstart av selskap og regnskapsrådgivning": [
    "Valg av selskapsform (AS, ENK, etc.)",
    "Registrering i Brønnøysund",
    "Første årsregnskap og oppsett",
    "Etablering av regnskapsrutiner fra dag én",
  ],
};

const faqItems = [
  {
    question: "Hvilke regnskapstjenester tilbyr Bris Økonomi?",
    answer:
      "Vi tilbyr bokføring, årsregnskap, skattemelding, lønn og A-melding, automatisering, tilpasset rapportering, budsjett og prognose, samt veiledning ved oppstart av selskap. Alle tjenestene tilpasses virksomhetens størrelse og behov.",
  },
  {
    question: "Kan dere overta regnskapet fra vår nåværende regnskapsfører?",
    answer:
      "Ja, vi har god erfaring med overgang fra andre regnskapsførere. Vi tar oss av hele prosessen – fra å hente historiske data til å etablere nye rutiner som passer deres virksomhet. Ta gjerne kontakt for en uforpliktende prat.",
  },
  {
    question: "Hvilke regnskapssystemer jobber dere med?",
    answer:
      "Vi jobber med Tripletex, Fiken, PowerOffice og andre systemer. Vi hjelper dere med å velge og implementere det systemet som passer best for deres virksomhet, og sørger for integrasjoner som effektiviserer arbeidsflyten.",
  },
];

export const metadata: Metadata = {
  title: "Tjenester – Regnskap, lønn og rådgivning",
  description:
    "Se våre tjenester innen regnskap, lønn, skattemelding, automatisering og økonomisk rådgivning. Bris Økonomi AS i Sandefjord.",
  alternates: { canonical: `${siteConfig.url}/tjenester` },
};

export default function TjenesterPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Hjem", url: siteConfig.url },
          { name: "Tjenester", url: `${siteConfig.url}/tjenester` },
        ]}
      />
      <FAQSchema items={faqItems} />

      {/* Hero Section */}
      <section className="bg-bris-deep py-16 text-white md:py-20">
        <div className="container mx-auto px-4">
          <MotionWrapper className="text-center">
            <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Våre tjenester
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-slate-300">
              Vi tilbyr et bredt spekter av regnskaps- og rådgivningstjenester tilpasset
              små og mellomstore bedrifter.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-bris-light py-20">
        <div className="container mx-auto px-4">
          <StaggerContainer className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const IconComponent = iconMap[service.icon];
              const slug = slugify(service.title);
              const bullets = serviceBullets[service.title] ?? [];

              return (
                <StaggerItem key={service.title}>
                  <Card
                    id={slug}
                    className="h-full border-white bg-white shadow-sm transition-shadow hover:shadow-md"
                  >
                    <CardHeader>
                      {IconComponent && (
                        <div className="mb-3 inline-flex size-12 items-center justify-center rounded-lg bg-bris-blue/10">
                          <IconComponent
                            className="size-6 text-bris-blue"
                            aria-hidden
                          />
                        </div>
                      )}
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <CardDescription className="text-base leading-relaxed">
                        {service.description}
                      </CardDescription>
                      {bullets.length > 0 && (
                        <ul className="space-y-2">
                          {bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-start gap-2 text-sm text-bris-gray"
                            >
                              <CheckCircle
                                className="mt-0.5 size-4 shrink-0 text-bris-green"
                                aria-hidden
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </CardContent>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <MotionWrapper className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-bris-deep sm:text-4xl">
              Slik jobber vi
            </h2>
            <p className="mx-auto max-w-2xl text-bris-gray">
              Vi følger en enkel og transparent prosess for å sikre at du får den støtten
              du trenger.
            </p>
          </MotionWrapper>

          <div className="grid gap-12 md:grid-cols-3">
            <MotionWrapper className="text-center">
              <div className="mb-4 inline-flex size-14 items-center justify-center rounded-full bg-bris-blue/10 text-2xl font-bold text-bris-blue">
                1
              </div>
              <h3 className="mb-2 text-xl font-semibold text-bris-deep">Bli kjent</h3>
              <p className="text-bris-gray">
                Vi starter med å forstå virksomheten din, behovene og målene. En god
                dialog er grunnlaget for et godt samarbeid.
              </p>
            </MotionWrapper>
            <MotionWrapper delay={0.1} className="text-center">
              <div className="mb-4 inline-flex size-14 items-center justify-center rounded-full bg-bris-blue/10 text-2xl font-bold text-bris-blue">
                2
              </div>
              <h3 className="mb-2 text-xl font-semibold text-bris-deep">Tilpasse</h3>
              <p className="text-bris-gray">
                Vi tilpasser tjenestene og rutinene til din virksomhet. Ingen
                én-løsning-passer-alle – vi finner det som fungerer for deg.
              </p>
            </MotionWrapper>
            <MotionWrapper delay={0.2} className="text-center">
              <div className="mb-4 inline-flex size-14 items-center justify-center rounded-full bg-bris-blue/10 text-2xl font-bold text-bris-blue">
                3
              </div>
              <h3 className="mb-2 text-xl font-semibold text-bris-deep">Levere</h3>
              <p className="text-bris-gray">
                Vi leverer regnskap, rapporter og rådgivning i tide. Du får oversikt og
                trygghet, slik at du kan fokusere på kjernevirksomheten.
              </p>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-bris-blue py-20">
        <div className="container mx-auto px-4">
          <MotionWrapper className="text-center">
            <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
              Klar for å komme i gang?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-blue-100">
              Ta kontakt for en uforpliktende prat – vi hjelper deg gjerne med å finne
              løsningen som passer din virksomhet.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-white text-bris-blue hover:bg-slate-100"
            >
              <Link href="/kontakt" className="inline-flex items-center gap-2">
                Kontakt oss
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </Button>
          </MotionWrapper>
        </div>
      </section>
    </>
  );
}
