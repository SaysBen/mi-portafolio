import type { Metadata, Viewport } from "next";
// Fuentes auto-hospedadas (fontsource): sin llamadas a Google Fonts en build.
import "@fontsource-variable/outfit";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import { SITE_URL, profile, publication, thesis } from "./data";
import Intro from "./Intro";
import RevealObserver from "./RevealObserver";
import "./globals.css";

const title = `${profile.name} | Ingeniero Físico · Ciencia de datos, IA y HPC`;
const description =
  "Ingeniero Físico (UASLP) enfocado en ciencia de datos, programación e IA aplicada. Dos años de cómputo de alto rendimiento en el LNS, tesis y artículo en 2D Materials sobre Sb₂Te₃ por TDDFT.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: profile.name,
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
    knowsAbout: ["Ciencia de datos", "Machine learning", "Computación de alto rendimiento", "DFT", "TDDFT", "Python", "SQL"],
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

// Corre antes del primer pintado (patrón de Next "Preventing flash before hydration").
// data-js habilita los reveals; data-intro="play" solo en la primera visita de la
// sesión y sin "reducir movimiento". Failsafe: sin hidratación en 3.5 s, todo visible.
const bootScript = `(function(){var d=document.documentElement;d.setAttribute("data-js","");var m="skip";try{var r=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(!r&&!sessionStorage.getItem("acg-intro")){m="play";sessionStorage.setItem("acg-intro","1")}}catch(e){}d.setAttribute("data-intro",m);setTimeout(function(){if(!window.__revealReady)d.removeAttribute("data-js")},3500)})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-cycle-500 focus:px-4 focus:py-2 focus:text-ink-950"
        >
          Saltar al contenido
        </a>
        <Intro />
        <RevealObserver />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
