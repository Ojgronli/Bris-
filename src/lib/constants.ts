export const siteConfig = {
  name: "Bris Økonomi AS",
  description:
    "Godkjent regnskapsselskap i Sandefjord. Regnskap, rådgivning, lønn og automatisering for små og mellomstore bedrifter.",
  url: "https://brisokonomi.no",
  email: "post@brisokonomi.no",
  phone: "+47 936 20 297",
  phoneDisplay: "936 20 297",
  orgNr: "935 497 310 MVA",
  address: {
    street: "Storgata 5",
    postalCode: "3210",
    city: "Sandefjord",
    country: "NO",
  },
  postalAddress: {
    line: "c/o Dag Are Hedberg",
    street: "Ringveien 43",
    postalCode: "3226",
    city: "Sandefjord",
  },
  founder: "Dag Are Hedberg",
  founderTitle: "Statsautorisert regnskapsfører",
  established: "2025",
  geo: {
    latitude: 59.1314,
    longitude: 10.2267,
  },
} as const;

export const navLinks = [
  { href: "/", label: "Hjem" },
  { href: "/tjenester", label: "Tjenester" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export const services = [
  {
    title: "Bokføring & regnskapsføring",
    description:
      "Løpende bokføring og regnskapsføring tilpasset din virksomhet. Vi sørger for at alt er korrekt og oppdatert, slik at du har full kontroll.",
    icon: "BookOpen" as const,
  },
  {
    title: "Årsregnskap og skattemelding",
    description:
      "Vi utarbeider årsregnskap og skattemelding i henhold til gjeldende lover og regler, og sørger for at frister overholdes.",
    icon: "FileText" as const,
  },
  {
    title: "Lønn, A-melding, feriepenger",
    description:
      "Komplett lønnsadministrasjon inkludert A-melding til Skatteetaten, feriepenger, sykepenger og andre ytelser.",
    icon: "Users" as const,
  },
  {
    title: "Automatisering og integrasjoner",
    description:
      "Vi hjelper deg med å automatisere regnskapsprosesser gjennom integrasjoner med Tripletex, Fiken, PowerOffice og andre systemer.",
    icon: "Zap" as const,
  },
  {
    title: "Tilpasset rapportering og økonomisk rådgivning",
    description:
      "Skreddersydde rapporter og analyser som gir deg innsikt i virksomhetens økonomi. Vi er din sparringspartner for bedre beslutninger.",
    icon: "BarChart3" as const,
  },
  {
    title: "Budsjett og prognose",
    description:
      "Vi hjelper deg med å lage budsjetter og prognoser som gir deg kontroll over fremtiden og grunnlag for strategiske valg.",
    icon: "TrendingUp" as const,
  },
  {
    title: "Oppstart av selskap og regnskapsrådgivning",
    description:
      "Veiledning og bistand ved oppstart av nytt selskap – fra valg av selskapsform til etablering av gode rutiner fra dag én.",
    icon: "Rocket" as const,
  },
] as const;
