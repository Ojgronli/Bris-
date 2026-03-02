import {
  Lightbulb,
  BookOpen,
  FileText,
  Users,
  BarChart3,
  TrendingUp,
  Shield,
  HeartHandshake,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { BreadcrumbSchema } from "@/components/schema-org";
import { MotionWrapper, StaggerContainer, StaggerItem } from "@/components/motion-wrapper";
import { siteConfig, services } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  Lightbulb,
  BookOpen,
  FileText,
  Users,
  BarChart3,
  TrendingUp,
};

const valueProps = [
  {
    icon: Shield,
    title: "Godkjent og autorisert",
    text: "Statsautorisert regnskapsfører – trygg og korrekt leveranse hver gang.",
  },
  {
    icon: HeartHandshake,
    title: "Din naturlige samtalepartner",
    text: "Tilgjengelig og engasjert – alltid med blikket på det som betyr noe for deg.",
  },
  {
    icon: CheckCircle,
    title: "Full oversikt",
    text: "Automatisering og tilpasset rapportering gjør økonomistyring enklere og mer relevant.",
  },
];

export default function Home() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Hjem", url: siteConfig.url }]} />

      {/* Hero */}
      <section id="velkommen" className="scroll-mt-16 bg-bris-deep py-24 sm:py-32">
        <div className="mx-auto w-full max-w-7xl px-6">
          <MotionWrapper>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-bris-green">
              Godkjent regnskapsselskap · Sandefjord
            </p>
            <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Bris Økonomi AS – din økonomiske medvind
            </h1>
            <p className="mb-10 max-w-xl text-lg leading-relaxed text-slate-300">
              Vi hjelper små og mellomstore bedrifter med regnskap, lønn og
              rådgivning – slik at du kan fokusere på det du er best på.
            </p>
            <a
              href="#kontakt"
              className="inline-block rounded-lg bg-bris-blue px-7 py-3.5 font-semibold text-white transition-colors hover:bg-bris-blue/90"
            >
              Ta kontakt
            </a>
          </MotionWrapper>
        </div>
      </section>

      {/* Tjenester */}
      <section id="tjenester" className="scroll-mt-16 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-6">
          <MotionWrapper className="mb-12">
            <h2 className="mb-3 text-2xl font-bold text-bris-deep sm:text-3xl">
              Tjenester
            </h2>
            <p className="max-w-2xl text-bris-gray">
              Fra økonomisk rådgivning til løpende regnskap – vi tilpasser oss
              deres behov.
            </p>
          </MotionWrapper>

          <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <StaggerItem key={service.title}>
                  <div className="flex h-full flex-col gap-3 rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                    {Icon && (
                      <div className="inline-flex size-10 items-center justify-center rounded-lg bg-bris-blue/10">
                        <Icon className="size-5 text-bris-blue" aria-hidden />
                      </div>
                    )}
                    <h3 className="font-semibold text-bris-deep">{service.title}</h3>
                    <p className="text-sm leading-relaxed text-bris-gray">
                      {service.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Hvorfor Bris */}
      <section id="hvorfor-bris" className="scroll-mt-16 bg-bris-light py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-6">
          <MotionWrapper className="mb-12">
            <h2 className="mb-3 text-2xl font-bold text-bris-deep sm:text-3xl">
              Hvorfor Bris Økonomi
            </h2>
            <p className="max-w-2xl text-bris-gray">
              Et lite selskap med stor faglighet – vi bryr oss genuint om
              virksomheten din.
            </p>
          </MotionWrapper>

          <StaggerContainer className="grid gap-8 sm:grid-cols-3">
            {valueProps.map((vp) => (
              <StaggerItem key={vp.title}>
                <div className="flex flex-col gap-3">
                  <div className="inline-flex size-12 items-center justify-center rounded-full bg-white shadow-sm">
                    <vp.icon className="size-6 text-bris-blue" aria-hidden />
                  </div>
                  <h3 className="font-semibold text-bris-deep">{vp.title}</h3>
                  <p className="text-sm leading-relaxed text-bris-gray">{vp.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Kontakt */}
      <section id="kontakt" className="scroll-mt-16 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-6">
          <MotionWrapper className="mb-10">
            <h2 className="mb-3 text-2xl font-bold text-bris-deep sm:text-3xl">
              Kontakt oss
            </h2>
            <p className="max-w-xl text-bris-gray">
              Ta kontakt for en uforpliktende prat – vi svarer raskt.
            </p>
          </MotionWrapper>

          <MotionWrapper delay={0.1} className="grid gap-4 sm:grid-cols-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-bris-blue/10">
                <Mail className="size-5 text-bris-blue" aria-hidden />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-bris-gray">E-post</p>
                <p className="truncate font-medium text-bris-deep">{siteConfig.email}</p>
              </div>
            </a>

            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-bris-green/10">
                <Phone className="size-5 text-bris-green" aria-hidden />
              </div>
              <div>
                <p className="text-xs text-bris-gray">Telefon</p>
                <p className="font-medium text-bris-deep">{siteConfig.phoneDisplay}</p>
              </div>
            </a>

            <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-bris-blue/10">
                <MapPin className="size-5 text-bris-blue" aria-hidden />
              </div>
              <div>
                <p className="text-xs text-bris-gray">Adresse</p>
                <p className="font-medium text-bris-deep">
                  {siteConfig.address.street},{" "}
                  {siteConfig.address.postalCode} {siteConfig.address.city}
                </p>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </section>
    </>
  );
}
