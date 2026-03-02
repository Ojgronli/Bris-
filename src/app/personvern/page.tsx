import type { Metadata } from "next";
import { BreadcrumbSchema } from "@/components/schema-org";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Personvernerklæring",
  description:
    "Personvernerklæring for Bris Økonomi AS. Les om hvordan vi behandler dine personopplysninger.",
  alternates: { canonical: "https://brisokonomi.no/personvern" },
};

export default function PersonvernPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Hjem", url: `${siteConfig.url}` },
          { name: "Personvern", url: `${siteConfig.url}/personvern` },
        ]}
      />

      {/* Hero Section */}
      <section className="bg-bris-deep py-12 text-white">
        <div className="mx-auto w-full max-w-7xl px-6">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Personvernerklæring
          </h1>
          <p className="mt-2 text-slate-300">Sist oppdatert: 1. mars 2026</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="mx-auto w-full max-w-3xl px-6">
          <div className="space-y-10 text-bris-deep">
            <section>
              <h2 className="mb-4 text-xl font-semibold text-bris-deep">
                1. Behandlingsansvarlig
              </h2>
              <p className="leading-relaxed text-bris-gray">
                Bris Økonomi AS er behandlingsansvarlig for personopplysningene vi
                samler inn og behandler.
              </p>
              <ul className="mt-3 list-inside list-disc space-y-1 text-bris-gray">
                <li>Organisasjonsnummer: 935 497 310</li>
                <li>Adresse: Storgata 5, 3210 Sandefjord</li>
                <li>E-post: post@brisokonomi.no</li>
              </ul>
            </section>

            <Separator className="bg-bris-light" />

            <section>
              <h2 className="mb-4 text-xl font-semibold text-bris-deep">
                2. Hvilke personopplysninger vi samler inn
              </h2>
              <p className="mb-3 leading-relaxed text-bris-gray">
                Vi samler inn følgende typer personopplysninger:
              </p>
              <ul className="list-inside list-disc space-y-2 text-bris-gray">
                <li>
                  <strong>Kontaktskjema:</strong> Navn, e-post, telefon, firma og
                  melding når du sender inn henvendelse via vårt kontaktskjema
                </li>
                <li>
                  <strong>Nettstedbruk:</strong> Informasjonskapsler (cookies) og
                  analysedata for å forstå hvordan nettstedet brukes
                </li>
                <li>
                  <strong>IP-adresse:</strong> Automatisk registrert ved besøk på
                  nettstedet
                </li>
              </ul>
            </section>

            <Separator className="bg-bris-light" />

            <section>
              <h2 className="mb-4 text-xl font-semibold text-bris-deep">
                3. Formål med behandlingen
              </h2>
              <p className="mb-3 leading-relaxed text-bris-gray">
                Vi behandler personopplysninger for følgende formål:
              </p>
              <ul className="list-inside list-disc space-y-2 text-bris-gray">
                <li>Å svare på henvendelser og tilby våre tjenester</li>
                <li>Å levere regnskaps- og rådgivningstjenester</li>
                <li>Å forbedre nettstedet og brukeropplevelsen</li>
                <li>Å oppfylle juridiske forpliktelser</li>
              </ul>
            </section>

            <Separator className="bg-bris-light" />

            <section>
              <h2 className="mb-4 text-xl font-semibold text-bris-deep">
                4. Rettslig grunnlag
              </h2>
              <p className="mb-3 leading-relaxed text-bris-gray">
                Behandlingen av personopplysninger er basert på følgende rettslige
                grunnlag i henhold til GDPR art. 6:
              </p>
              <ul className="list-inside list-disc space-y-2 text-bris-gray">
                <li>
                  <strong>Samtykke (art. 6(1)(a)):</strong> For valgfrie cookies og
                  markedsføring
                </li>
                <li>
                  <strong>Avtale (art. 6(1)(b)):</strong> For å utføre tjenester du
                  har inngått avtale om
                </li>
                <li>
                  <strong>Berettiget interesse (art. 6(1)(f)):</strong> For
                  nettstedanalyse og forbedring av våre tjenester
                </li>
                <li>
                  <strong>Rettslig forpliktelse (art. 6(1)(c)):</strong> For
                  bokføring og skattemessige forpliktelser
                </li>
              </ul>
            </section>

            <Separator className="bg-bris-light" />

            <section>
              <h2 className="mb-4 text-xl font-semibold text-bris-deep">
                5. Informasjonskapsler (cookies)
              </h2>
              <p className="mb-4 leading-relaxed text-bris-gray">
                Vi bruker informasjonskapsler for å forbedre nettstedet og
                brukeropplevelsen. Oversikt over cookies vi bruker:
              </p>

              <div className="overflow-hidden rounded-lg border border-bris-light">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-bris-light">
                      <th className="px-4 py-3 text-left font-semibold text-bris-deep">
                        Cookie / Tjeneste
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-bris-deep">
                        Formål
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-bris-deep">
                        Varighet
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-bris-light">
                    <tr>
                      <td className="px-4 py-3 font-medium text-bris-deep">
                        Nødvendige (sesjon, CAPTCHA)
                      </td>
                      <td className="px-4 py-3 text-bris-gray">
                        Sikrer grunnleggende funksjonalitet, sikkerhet og
                        beskyttelse mot spam
                      </td>
                      <td className="px-4 py-3 text-bris-gray">Sesjon / variabel</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-bris-deep">
                        Google Analytics (_ga, _gid)
                      </td>
                      <td className="px-4 py-3 text-bris-gray">
                        Analyse av nettstedbruk med anonymisert IP-adresse
                      </td>
                      <td className="px-4 py-3 text-bris-gray">Opptil 2 år</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-bris-deep">
                        Meta Pixel (_fbp)
                      </td>
                      <td className="px-4 py-3 text-bris-gray">
                        Markedsføring og retargeting – kun ved samtykke
                      </td>
                      <td className="px-4 py-3 text-bris-gray">Opptil 90 dager</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <Separator className="bg-bris-light" />

            <section>
              <h2 className="mb-4 text-xl font-semibold text-bris-deep">
                6. Deling av personopplysninger
              </h2>
              <p className="mb-3 leading-relaxed text-bris-gray">
                Vi kan dele personopplysninger med følgende tredjeparter:
              </p>
              <ul className="list-inside list-disc space-y-2 text-bris-gray">
                <li>
                  <strong>Hosting:</strong> Vercel (nettstedshosting)
                </li>
                <li>
                  <strong>E-posttjenester:</strong> For å sende og motta
                  henvendelser
                </li>
                <li>
                  <strong>Analyse:</strong> Google Analytics (anonymisert data)
                </li>
                <li>
                  <strong>Markedsføring:</strong> Meta (kun ved samtykke)
                </li>
              </ul>
              <p className="mt-4 leading-relaxed text-bris-gray">
                Vi selger aldri personopplysninger til tredjeparter.
              </p>
            </section>

            <Separator className="bg-bris-light" />

            <section>
              <h2 className="mb-4 text-xl font-semibold text-bris-deep">
                7. Lagringstid
              </h2>
              <ul className="list-inside list-disc space-y-2 text-bris-gray">
                <li>
                  <strong>Kontaktskjema:</strong> Opptil 12 måneder etter
                  henvendelsen er avsluttet
                </li>
                <li>
                  <strong>Regnskapsdata:</strong> I henhold til Bokføringsloven
                  (minst 5 år)
                </li>
                <li>
                  <strong>Cookies:</strong> Varierer etter cookietype (se tabell
                  over)
                </li>
              </ul>
            </section>

            <Separator className="bg-bris-light" />

            <section>
              <h2 className="mb-4 text-xl font-semibold text-bris-deep">
                8. Dine rettigheter
              </h2>
              <p className="mb-3 leading-relaxed text-bris-gray">
                I henhold til GDPR har du følgende rettigheter:
              </p>
              <ul className="list-inside list-disc space-y-2 text-bris-gray">
                <li>
                  <strong>Innsyn:</strong> Retten til å få informasjon om hvilke
                  personopplysninger vi behandler
                </li>
                <li>
                  <strong>Retting:</strong> Retten til å få rettet uriktige eller
                  ufullstendige opplysninger
                </li>
                <li>
                  <strong>Sletting:</strong> Retten til å få slettet
                  personopplysninger under visse betingelser
                </li>
                <li>
                  <strong>Begrensning:</strong> Retten til å begrense behandlingen
                  i visse situasjoner
                </li>
                <li>
                  <strong>Dataportabilitet:</strong> Retten til å få utlevert
                  dataene dine i et strukturert format
                </li>
                <li>
                  <strong>Innsigelse:</strong> Retten til å protestere mot
                  behandling basert på berettiget interesse
                </li>
              </ul>
              <p className="mt-4 leading-relaxed text-bris-gray">
                Du kan utøve rettighetene dine ved å kontakte oss på
                post@brisokonomi.no. Du har også rett til å klage til
                Datatilsynet.
              </p>
            </section>

            <Separator className="bg-bris-light" />

            <section>
              <h2 className="mb-4 text-xl font-semibold text-bris-deep">
                9. Sikkerhet
              </h2>
              <p className="leading-relaxed text-bris-gray">
                Vi tar personvern på alvor og implementerer tiltak for å beskytte
                dine personopplysninger. Dette inkluderer kryptering med SSL/TLS,
                tilgangskontroll og regelmessige gjennomganger av
                sikkerhetsrutiner.
              </p>
            </section>

            <Separator className="bg-bris-light" />

            <section>
              <h2 className="mb-4 text-xl font-semibold text-bris-deep">
                10. Endringer i personvernerklæringen
              </h2>
              <p className="leading-relaxed text-bris-gray">
                Vi kan oppdatere denne personvernerklæringen fra tid til annen.
                Endringer vil bli publisert på denne siden med oppdatert dato. Vi
                oppfordrer deg til å gjennomgå erklæringen jevnlig. Sist oppdatert:
                1. mars 2026.
              </p>
            </section>

            <Separator className="bg-bris-light" />

            <section>
              <h2 className="mb-4 text-xl font-semibold text-bris-deep">
                11. Kontakt
              </h2>
              <p className="leading-relaxed text-bris-gray">
                Har du spørsmål om personvern eller ønsker å utøve dine rettigheter,
                ta gjerne kontakt:
              </p>
              <ul className="mt-3 list-inside list-disc space-y-1 text-bris-gray">
                <li>E-post: post@brisokonomi.no</li>
                <li>Bris Økonomi AS</li>
                <li>Storgata 5, 3210 Sandefjord</li>
              </ul>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
