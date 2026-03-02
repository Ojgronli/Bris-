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
  { href: "/#velkommen", label: "Velkommen" },
  { href: "/#tjenester", label: "Tjenester" },
  { href: "/#hvorfor-bris", label: "Hvorfor Bris" },
  { href: "/#kontakt", label: "Kontakt" },
] as const;

export const services = [
  {
    title: "Økonomisk rådgivning og sparring",
    description:
      "Vi er din naturlige samtalepartner – genuint opptatt av virksomheten din og hvordan vi kan bidra til vekst og effektiv drift. Sammen tar vi bedre beslutninger.",
    icon: "Lightbulb" as const,
  },
  {
    title: "Løpende regnskapsføring",
    description:
      "Korrekt og oppdatert bokføring tilpasset deres virksomhet. Vi finner rutiner og en arbeidsdeling som passer – slik at dere kan fokusere på kjernevirksomheten.",
    icon: "BookOpen" as const,
  },
  {
    title: "Årsregnskap og skattemelding",
    description:
      "Vi utarbeider årsregnskap og skattemelding i henhold til gjeldende lover og regler, og sørger for at frister overholdes.",
    icon: "FileText" as const,
  },
  {
    title: "Lønn og personaløkonomi",
    description:
      "Komplett lønnsadministrasjon inkludert A-melding, feriepenger, sykepenger og andre ytelser – trygt og korrekt levert.",
    icon: "Users" as const,
  },
  {
    title: "Budsjett, prognose og analyse",
    description:
      "Vi gir deg full oversikt over økonomien gjennom budsjetter, prognoser og analyser som legger grunnlaget for strategiske valg.",
    icon: "BarChart3" as const,
  },
  {
    title: "Effektivisering og rapportering",
    description:
      "Med automatisering, tilpasset rapportering og tett samhandling gjør vi økonomistyring både mer relevant og mindre tidkrevende.",
    icon: "TrendingUp" as const,
  },
] as const;
