import Link from "next/link";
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
  Phone,
  Wind,
  Shield,
  HeartHandshake,
  Clock,
  MapPin,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { MotionWrapper, StaggerContainer, StaggerItem } from "@/components/motion-wrapper";
import { FAQSchema, BreadcrumbSchema } from "@/components/schema-org";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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

const faqItems = [
  {
    question: "Hva koster regnskapsføring hos Bris Økonomi?",
    answer:
      "Prisene varierer avhengig av virksomhetens størrelse og kompleksitet. Vi tilbyr tilpassede tilbud basert på deres behov. Ta kontakt for en uforpliktende prat, så finner vi en løsning som passer deres budsjett.",
  },
  {
    question: "Hvilke regnskapssystemer bruker dere?",
    answer:
      "Vi jobber med flere systemer som Tripletex, Fiken og PowerOffice. Vi hjelper dere med å velge og implementere det systemet som passer best for deres virksomhet, og sørger for at alt er korrekt satt opp.",
  },
  {
    question: "Kan dere overta fra vår nåværende regnskapsfører?",
    answer:
      "Ja, vi har god erfaring med overgang fra andre regnskapsførere. Vi tar oss av hele prosessen – fra å hente historiske data til å etablere nye rutiner som passer deres virksomhet.",
  },
  {
    question: "Hvor raskt kan jeg få svar på spørsmål?",
    answer:
      "Vi prioriterer rask respons og god tilgjengelighet. Som en mindre aktør kan vi ofte svare samme dag, og vi ønsker å være deres naturlige samtalepartner for økonomiske spørsmål.",
  },
  {
    question: "Tilbyr dere lønnskjøring?",
    answer:
      "Ja, vi tilbyr komplett lønnsadministrasjon inkludert A-melding til Skatteetaten, feriepenger, sykepenger og andre ytelser. Vi sørger for at alt er i orden og at frister overholdes.",
  },
];

export default function Home() {
  const firstFourServices = services.slice(0, 4);

  return (
    <>
      <BreadcrumbSchema items={[{ name: "Hjem", url: siteConfig.url }]} />
      <FAQSchema items={faqItems} />

      {/* SECTION 1: Hero */}
      <section className="relative min-h-[85vh] overflow-hidden bg-gradient-to-b from-bris-deep to-[#1e293b] py-24">
        {/* Decorative breeze elements */}
        <div
          className="absolute left-[10%] top-[20%] size-32 rounded-full bg-bris-blue/20 blur-3xl animate-breeze"
          aria-hidden
        />
        <div
          className="absolute right-[15%] top-[35%] size-40 rounded-full bg-bris-green/15 blur-3xl animate-breeze-slow"
          aria-hidden
        />
        <div
          className="absolute bottom-[25%] left-[25%] size-24 rounded-full bg-bris-blue/10 blur-2xl animate-breeze"
          aria-hidden
        />
        <div
          className="absolute right-[30%] bottom-[30%] size-36 rounded-full bg-bris-green/10 blur-3xl animate-breeze-slow"
          aria-hidden
        />

        <div className="container relative mx-auto px-4">
          <MotionWrapper className="flex flex-col items-center text-center">
            <div className="mb-6 inline-flex items-center gap-2 text-bris-blue/90">
              <Wind className="size-8 animate-float" aria-hidden />
            </div>
            <h1 className="mb-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              Din økonomiske medvind
            </h1>
            <p className="mb-10 max-w-2xl text-lg text-slate-300 sm:text-xl">
              Vi er et godkjent regnskapsselskap som tilbyr regnskaps- og
              rådgivningstjenester, med fokus på oversikt, enkelhet og trygghet.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="bg-bris-blue hover:bg-bris-blue/90">
                <Link href="/kontakt">Kontakt oss</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-white/80 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/tjenester">Våre tjenester</Link>
              </Button>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* SECTION 2: Trust indicators */}
      <section className="bg-bris-light py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 sm:gap-12">
            <MotionWrapper className="flex items-center gap-3">
              <Shield className="size-6 shrink-0 text-bris-blue" aria-hidden />
              <span className="font-medium text-bris-deep">Godkjent regnskapsselskap</span>
            </MotionWrapper>
            <MotionWrapper delay={0.1} className="flex items-center gap-3">
              <CheckCircle className="size-6 shrink-0 text-bris-green" aria-hidden />
              <span className="font-medium text-bris-deep">
                Statsautorisert regnskapsfører
              </span>
            </MotionWrapper>
            <MotionWrapper delay={0.2} className="flex items-center gap-3">
              <Clock className="size-6 shrink-0 text-bris-blue" aria-hidden />
              <span className="font-medium text-bris-deep">Etablert {siteConfig.established}</span>
            </MotionWrapper>
            <MotionWrapper delay={0.3} className="flex items-center gap-3">
              <MapPin className="size-6 shrink-0 text-bris-green" aria-hidden />
              <span className="font-medium text-bris-deep">{siteConfig.address.city}</span>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* SECTION 3: About preview */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <MotionWrapper className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-bris-deep sm:text-4xl">
              Hvorfor velge Bris Økonomi?
            </h2>
            <p className="mx-auto max-w-2xl text-bris-gray">
              Vi kombinerer faglig dyktighet med personlig oppfølging – slik at dere får
              den støtten dere trenger.
            </p>
          </MotionWrapper>

          <StaggerContainer className="grid gap-8 md:grid-cols-3">
            <StaggerItem>
              <Card className="h-full border-bris-light bg-white shadow-sm transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="mb-2 inline-flex size-12 items-center justify-center rounded-lg bg-bris-blue/10">
                    <HeartHandshake className="size-6 text-bris-blue" aria-hidden />
                  </div>
                  <CardTitle className="text-xl">Personlig oppfølging</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    Det kan være ensomt å lede en liten eller mellomstor bedrift. Derfor
                    ønsker vi å være deres naturlige samtalepartner – tilgjengelige,
                    engasjerte og alltid med blikket på det som betyr noe for dere.
                  </CardDescription>
                </CardContent>
              </Card>
            </StaggerItem>
            <StaggerItem>
              <Card className="h-full border-bris-light bg-white shadow-sm transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="mb-2 inline-flex size-12 items-center justify-center rounded-lg bg-bris-green/10">
                    <Zap className="size-6 text-bris-green" aria-hidden />
                  </div>
                  <CardTitle className="text-xl">Effektiv drift</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    Med automatisering, tilpasset rapportering og tett samhandling gjør vi
                    økonomistyring både mer relevant og mindre tidkrevende.
                  </CardDescription>
                </CardContent>
              </Card>
            </StaggerItem>
            <StaggerItem>
              <Card className="h-full border-bris-light bg-white shadow-sm transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="mb-2 inline-flex size-12 items-center justify-center rounded-lg bg-bris-blue/10">
                    <Shield className="size-6 text-bris-blue" aria-hidden />
                  </div>
                  <CardTitle className="text-xl">Full oversikt</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    Hos Bris Økonomi strekker vi oss langt for å gi deg full oversikt over
                    økonomien. Vi sørger for at du alltid vet hvor du står.
                  </CardDescription>
                </CardContent>
              </Card>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 4: Services preview */}
      <section className="bg-bris-light py-24">
        <div className="container mx-auto px-4">
          <MotionWrapper className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-bris-deep sm:text-4xl">
              Våre tjenester
            </h2>
            <p className="mx-auto max-w-2xl text-bris-gray">
              Fra bokføring til strategisk rådgivning – vi tilbyr det dere trenger for å
              styre virksomheten trygt og effektivt.
            </p>
          </MotionWrapper>

          <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {firstFourServices.map((service) => {
              const IconComponent = iconMap[service.icon];
              return (
                <StaggerItem key={service.title}>
                  <Card className="h-full border-white bg-white shadow-sm transition-shadow hover:shadow-md">
                    <CardHeader>
                      {IconComponent && (
                        <div className="mb-2 inline-flex size-10 items-center justify-center rounded-lg bg-bris-blue/10">
                          <IconComponent className="size-5 text-bris-blue" aria-hidden />
                        </div>
                      )}
                      <CardTitle className="text-lg">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm leading-relaxed">
                        {service.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <MotionWrapper className="mt-12 text-center">
            <Link
              href="/tjenester"
              className="inline-flex items-center gap-2 font-medium text-bris-blue transition-colors hover:text-bris-blue/80"
            >
              Se alle tjenester
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </MotionWrapper>
        </div>
      </section>

      {/* SECTION 5: CTA section */}
      <section className="bg-bris-blue py-24">
        <div className="container mx-auto px-4">
          <MotionWrapper className="text-center">
            <h2 className="mb-6 text-3xl font-bold text-white sm:text-4xl">
              Klar for en enklere hverdag?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-blue-100">
              Sammen finner vi rutiner og en arbeidsdeling som passer deres behov – slik
              at dere kan fokusere på kjernevirksomheten.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="lg" className="bg-white text-bris-blue hover:bg-slate-100">
                <Link href="/kontakt">Ta kontakt</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-white/80 bg-transparent text-white hover:bg-white/20 hover:text-white"
              >
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  <Phone className="size-4" aria-hidden />
                  Ring oss: {siteConfig.phoneDisplay}
                </a>
              </Button>
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* SECTION 6: FAQ */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <MotionWrapper className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-bris-deep sm:text-4xl">
              Ofte stilte spørsmål
            </h2>
            <p className="mx-auto max-w-2xl text-bris-gray">
              Her finner du svar på noen av de vanligste spørsmålene våre kunder stiller.
            </p>
          </MotionWrapper>

          <MotionWrapper>
            <Accordion type="single" collapsible className="mx-auto max-w-3xl">
              {faqItems.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger className="text-left font-medium">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-bris-gray">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </MotionWrapper>
        </div>
      </section>
    </>
  );
}
