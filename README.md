# Bris Økonomi AS – Nettside

Profesjonell nettside for Bris Økonomi AS, et godkjent regnskapsselskap i Sandefjord.

## Tech Stack

- **Framework:** Next.js 15 (App Router) med TypeScript
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Ikoner:** Lucide React
- **Animasjoner:** Framer Motion
- **Skjema:** React Hook Form + Zod validering
- **E-post:** Resend eller Nodemailer (Server Actions)
- **CAPTCHA:** Cloudflare Turnstile
- **SEO:** Schema.org JSON-LD, Open Graph, sitemap, robots.txt

## Kom i gang

### 1. Installer avhengigheter

```bash
npm install
```

### 2. Sett opp miljøvariabler

```bash
cp .env.example .env.local
```

Fyll inn verdiene i `.env.local`:

| Variabel | Beskrivelse |
|---|---|
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key |
| `RESEND_API_KEY` | Resend API-nøkkel (anbefalt for e-post) |
| `EMAIL_FROM` | Avsender e-postadresse |
| `EMAIL_TO` | Mottaker e-postadresse |

Alternativt kan SMTP brukes (se `.env.example`).

### 3. Kjør utviklingsserver

```bash
npm run dev
```

Åpne [http://localhost:3000](http://localhost:3000).

### 4. Bygg for produksjon

```bash
npm run build
npm start
```

## Deploy til Vercel

1. Push koden til et Git-repo (GitHub, GitLab, Bitbucket)
2. Gå til [vercel.com](https://vercel.com) og importer prosjektet
3. Legg til miljøvariablene under **Settings → Environment Variables**
4. Deploy!

Vercel gir automatisk HTTPS, CDN, og serverless functions.

## Prosjektstruktur

```
src/
├── app/
│   ├── layout.tsx          # Root layout med header/footer
│   ├── page.tsx            # Forsiden
│   ├── tjenester/page.tsx  # Tjenester
│   ├── om-oss/page.tsx     # Om oss
│   ├── kontakt/
│   │   ├── page.tsx        # Kontakt
│   │   └── actions.ts      # Server Action for skjema
│   ├── personvern/page.tsx # Personvernerklæring
│   ├── not-found.tsx       # 404-side
│   ├── sitemap.ts          # Automatisk sitemap
│   └── robots.ts           # robots.txt
├── components/
│   ├── ui/                 # shadcn/ui komponenter
│   ├── header.tsx          # Navigasjon
│   ├── footer.tsx          # Footer
│   ├── contact-form.tsx    # Kontaktskjema
│   ├── motion-wrapper.tsx  # Framer Motion wrappers
│   └── schema-org.tsx      # JSON-LD structured data
└── lib/
    ├── constants.ts        # Konfigurasjon og data
    ├── schemas.ts          # Zod valideringsskjemaer
    ├── rate-limit.ts       # Rate limiting
    └── utils.ts            # Utility-funksjoner
```

## Sikkerhet

- Server Actions med Zod-validering
- Rate limiting på kontaktskjema (5 per minutt per e-post)
- Cloudflare Turnstile CAPTCHA
- Security headers (CSP, HSTS, X-Frame-Options m.m.)
- Ingen klient-side hemmeligheter
- HTTPS-only (Vercel default)

## Lisens

© 2026 Bris Økonomi AS. Alle rettigheter reservert.
