import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Platform, Automation & AI Engineering`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "Gaurav Anand",
    "platform engineering",
    "DevOps",
    "CI/CD",
    "GitHub Actions",
    "build infrastructure",
    "agentic AI",
    "AI engineering",
    "Python",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: `${site.name} — Platform, Automation & AI Engineering`,
    description: site.description,
    locale: "en_GB",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} — Engineering platforms. Automating complexity. Exploring intelligence.` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Platform, Automation & AI Engineering`,
    description: site.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#f4f2ed" },
    { media: "(prefers-color-scheme: light)", color: "#f4f2ed" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Applies the saved theme before first paint to avoid a flash. Light is the default.
const themeScript = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.remove('light')}catch(e){}`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Engineering professional — platform, automation and AI",
  worksFor: { "@type": "Organization", name: "Morgan Stanley" },
  knowsAbout: ["Platform engineering", "CI/CD", "DevOps", "Python", "AI engineering", "Machine learning"],
  sameAs: [site.links.linkedin, site.links.github].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`light ${sans.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* If JavaScript is unavailable, show all content instead of leaving entrance animations hidden. */}
        <noscript>
          <style>{`[style*="opacity"],[style*="transform"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-dvh font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Providers>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
