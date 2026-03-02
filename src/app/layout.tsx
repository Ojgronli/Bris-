import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { LocalBusinessSchema } from "@/components/schema-org";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brisokonomi.no"),
  title: {
    default: "Bris Økonomi AS | Godkjent regnskapsselskap i Sandefjord",
    template: "%s | Bris Økonomi AS",
  },
  description:
    "Godkjent regnskapsselskap i Sandefjord. Regnskap, rådgivning, lønn og automatisering for små og mellomstore bedrifter. Din økonomiske medvind.",
  keywords: [
    "regnskapsselskap",
    "Sandefjord",
    "regnskapsfører",
    "bokføring",
    "regnskap",
    "lønn",
    "skattemelding",
    "årsregnskap",
    "økonomisk rådgivning",
    "Vestfold",
    "autorisert regnskapsfører",
  ],
  authors: [{ name: "Bris Økonomi AS" }],
  creator: "Bris Økonomi AS",
  openGraph: {
    type: "website",
    locale: "nb_NO",
    url: "https://brisokonomi.no",
    siteName: "Bris Økonomi AS",
    title: "Bris Økonomi AS | Godkjent regnskapsselskap i Sandefjord",
    description:
      "Godkjent regnskapsselskap i Sandefjord. Regnskap, rådgivning, lønn og automatisering for små og mellomstore bedrifter.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bris Økonomi AS – din økonomiske medvind",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bris Økonomi AS | Godkjent regnskapsselskap i Sandefjord",
    description:
      "Godkjent regnskapsselskap i Sandefjord. Regnskap, rådgivning, lønn og automatisering.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://brisokonomi.no",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nb">
      <body className={`${inter.variable} font-sans antialiased`}>
        <LocalBusinessSchema />
        <Header />
        <main className="min-h-[calc(100vh-4rem)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
