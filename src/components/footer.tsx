import Link from "next/link";
import { Mail, Phone, MapPin, Wind } from "lucide-react";
import { siteConfig, navLinks, services } from "@/lib/constants";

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

const serviceLinks = services.map((s) => ({
  href: `/tjenester#${slugify(s.title)}`,
  label: s.title,
}));

export function Footer() {
  return (
    <footer className="bg-bris-deep text-white">
      <div className="container px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-1.5">
              <Wind className="size-5 text-bris-green" aria-hidden />
              <span className="text-lg font-semibold">
                <span className="text-bris-blue">Bris</span>
                <span className="text-white"> Økonomi</span>
              </span>
            </Link>
            <p className="text-sm text-white/80">{siteConfig.description}</p>
            <p className="text-xs text-white/60">Org.nr. {siteConfig.orgNr}</p>
          </div>

          {/* Tjenester */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/90">
              Tjenester
            </h3>
            <ul className="space-y-2">
              {serviceLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/80 transition-colors hover:text-bris-green"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sider */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/90">
              Sider
            </h3>
            <ul className="space-y-2">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/80 transition-colors hover:text-bris-green"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/personvern"
                  className="text-sm text-white/80 transition-colors hover:text-bris-green"
                >
                  Personvern
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/90">
              Kontakt
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-bris-green"
                >
                  <Mail className="size-4 shrink-0 text-bris-green" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-bris-green"
                >
                  <Phone className="size-4 shrink-0 text-bris-green" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <address className="not-italic">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(
                      `${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 text-sm text-white/80 transition-colors hover:text-bris-green"
                  >
                    <MapPin className="mt-0.5 size-4 shrink-0 text-bris-green" />
                    <span>
                      {siteConfig.address.street}
                      <br />
                      {siteConfig.address.postalCode} {siteConfig.address.city}
                    </span>
                  </a>
                </address>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-8 sm:flex-row">
          <p className="text-sm text-white/60">
            © 2026 {siteConfig.name}. Alle rettigheter reservert.
          </p>
          <Link
            href="/personvern"
            className="text-sm text-white/60 transition-colors hover:text-bris-green"
          >
            Personvern
          </Link>
        </div>
      </div>
    </footer>
  );
}
