import type { Metadata, Viewport } from "next";
// Fuentes auto-hospedadas (fontsource): sin llamadas a Google Fonts en build.
import "@fontsource-variable/outfit";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import { SITE_URL, profile, publication, thesis } from "./data";
import "./globals.css";

const title = `${profile.shortName} | Ingeniero Físico · Ciencia de datos, HPC y web`;
const description =
  "Ingeniero Físico (UASLP) que trabaja con ciencia de datos, computación científica y desarrollo web. Tesis y artículo sobre Sb₂Te₃ por TDDFT, proyectos en HPC y sitios en producción con Next.js. Fundador de Uruboros.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: profile.shortName,
    images: [{ url: "/perf.jpg", width: 768, height: 1088, alt: profile.name }],
    locale: "es_MX",
    type: "profile",
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/perf.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0e",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: SITE_URL,
    image: `${SITE_URL}${profile.photo}`,
    email: `mailto:${profile.email}`,
    sameAs: [profile.github, profile.linkedin],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Autónoma de San Luis Potosí" },
    worksFor: { "@type": "Organization", name: "Uruboros", url: "https://uruboros.vercel.app" },
    knowsAbout: ["Ciencia de datos", "Computación de alto rendimiento", "DFT", "TDDFT", "Next.js", "Python"],
  },
  hasPart: [
    {
      "@type": "ScholarlyArticle",
      headline: publication.title,
      isPartOf: { "@type": "Periodical", name: publication.journal },
      datePublished: publication.published,
      sameAs: `https://doi.org/${publication.doi}`,
    },
    {
      "@type": "Thesis",
      name: thesis.title,
      url: `${SITE_URL}${thesis.pdf}`,
      inSupportOf: "Ingeniería Física",
      datePublished: "2026-10",
      sourceOrganization: { "@type": "CollegeOrUniversity", name: "Universidad Autónoma de San Luis Potosí" },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX">
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-cycle-500 focus:px-4 focus:py-2 focus:text-ink-950"
        >
          Saltar al contenido
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
