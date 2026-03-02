import Link from "next/link";
import type { Metadata } from "next";
import {
  Lightbulb,
  BookOpen,
  FileText,
  Users,
  BarChart3,
  TrendingUp,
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
  Lightbulb,
  BookOpen,
  FileText,
  Users,
  BarChart3,
  TrendingUp,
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
  "Økonomisk rådgivning og sparring": [
    "Strategisk rådgivning tilpasset din virksomhet",
    "Fast samtalepartner for økonomiske beslutninger",
    "Analyse og innsikt for vekst og effektiv drift",
    "Tett oppfølging – tilgjengelig og engasjert",
  ],
  "Løpende regnskapsføring": [
    "Avstemming av bank og reskontro",
    "MVA-oppgaver og momsrapportering",
    "Kontroll av bilag og dokumentasjon",
    "Tilpassede rutiner og arbeidsdeling",
  ],
  "Årsregnskap og skattemelding": [
    "Årsregnskap i henhold til regnskapsloven",
    "Skattemelding til Skatteetaten",
    "Innsending til Brønnøysundregistrene",
    "Fristovervåking og rettidig innlevering",
  ],
  "Lønn og personaløkonomi": [
    "Lønnskjøring og lønnsslipper",
    "A-melding til Skatteetaten",
    "Feriepenger og ferieavsetning",
    "Sykepenger og andre ytelser",
  ],
  "Budsjett, prognose og analyse": [
    "Årlig budsjett og budsjettkontroll",
    "Cash flow-prognose og likviditetsstyring",
    "Scenarioanalyse og what-if",
    "Sammenligning av faktisk mot budsjett",
  ],
  "Effektivisering og rapportering": [
    "Automatisering av regnskapsprosesser",
    "Skreddersydde rapporter og dashboards",
    "KPI-analyser og nøkkeltall",
    "Månedlig eller kvartalsvis oppfølging",
  ],
};

const faqItems = [
  {
    question: "Hvilke tjenester tilbyr Bris Økonomi?",
    answer:
      "Vi tilbyr økonomisk rådgivning, løpende regnskapsføring, årsregnskap og skattemelding, lønnsadministrasjon, budsjett og prognose, samt effektivisering og tilpasset rapportering. Alle tjenestene tilpasses virksomhetens størrelse og behov.",
  },
  {
    question: "Kan dere overta regnskapet fra vår nåværende regnskapsfører?",
    answer:
      "Ja, vi har god erfaring med overgang fra andre regnskapsførere. Vi tar oss av hele prosessen – fra å hente historiske data til å etablere nye rutiner som passer deres virksomhet. Ta gjerne kontakt for en uforpliktende prat.",
  },
  {
    question: "Hva skiller Bris Økonomi fra andre regnskapsførere?",
    answer:
      "Vi er genuint opptatt av deres virksomhet og ønsker å være en naturlig samtalepartner – ikke bare en som fører tall. Med fokus på økonomisk rådgivning, tilpasset rapportering og tett samhandling gjør vi økonomistyring mer relevant og mindre tidkrevende.",
  },
];

export const metadata: Metadata = {
  title: "Tjenester – Økonomisk rådgivning og regnskap",
  description:
    "Økonomisk rådgivning, regnskap, lønn og tilpasset rapportering for små og mellomstore bedrifter. Bris Økonomi AS i Sandefjord – din økonomiske medvind.",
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
        <div className="mx-auto w-full max-w-7xl px-6">
          <MotionWrapper className="text-center">
            <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Bris Økonomi AS – din økonomiske medvind
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-slate-300">
              Vi er et godkjent regnskapsselskap med fokus på oversikt, enkelhet og
              trygghet. Sammen finner vi rutiner som passer – slik at dere kan fokusere
              på kjernevirksomheten.
            </p>
          </MotionWrapper>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-bris-light py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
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
        <div className="mx-auto w-full max-w-7xl px-6">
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
        <div className="mx-auto w-full max-w-7xl px-6">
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
