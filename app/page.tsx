import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, Download, FileText, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Header from "./Header";
import AsciiBlackHole from "./AsciiBlackHole";
import {
  profile,
  thesis,
  publication,
  webProjects,
  researchProjects,
  experience,
  skillGroups,
  education,
  languages,
  type Project,
} from "./data";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function SectionHead({ n, label, title, intro }: { n: string; label: string; title: ReactNode; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <span className="eyebrow">
        {n} / {label}
      </span>
      <h2 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-tighter text-white md:text-6xl">{title}</h2>
      {intro && <p className="mt-5 max-w-xl text-ink-300">{intro}</p>}
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[11px] text-ink-300">{children}</span>
  );
}

function ExtLink({ href, children, primary }: { href: string; children: ReactNode; primary?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        primary
          ? "inline-flex items-center gap-1.5 rounded-full bg-cycle-500 px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-cycle-400"
          : "inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300"
      }
    >
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

/* Brecha vs strain: solo los dos extremos reportados en la tesis (la tendencia es casi lineal). */
function GapChart() {
  return (
    <figure className="rounded-2xl border border-white/10 bg-ink-950/60 p-5">
      <svg viewBox="0 0 320 170" className="h-auto w-full" role="img" aria-labelledby="gap-title">
        <title id="gap-title">La brecha de energía baja de 1.33 eV a 0.91 eV entre 0 % y 5 % de strain</title>
        {[0, 1, 2, 3, 4, 5].map((s) => (
          <g key={s}>
            <line x1={40 + s * 52} y1={20} x2={40 + s * 52} y2={135} stroke="rgb(255 255 255 / 0.06)" />
            <text x={40 + s * 52} y={152} textAnchor="middle" className="fill-ink-400 font-mono text-[9px]">
              {s}%
            </text>
          </g>
        ))}
        {[1.4, 1.2, 1.0, 0.8].map((v) => {
          const y = 20 + ((1.4 - v) / 0.6) * 115;
          return (
            <g key={v}>
              <line x1={34} y1={y} x2={300} y2={y} stroke="rgb(255 255 255 / 0.06)" />
              <text x={28} y={y + 3} textAnchor="end" className="fill-ink-400 font-mono text-[9px]">
                {v.toFixed(1)}
              </text>
            </g>
          );
        })}
        <line x1={40} y1={20 + (0.07 / 0.6) * 115} x2={300} y2={20 + (0.49 / 0.6) * 115} stroke="#34d399" strokeWidth={2} strokeDasharray="5 4" />
        <circle cx={40} cy={20 + (0.07 / 0.6) * 115} r={4.5} fill="#34d399" />
        <circle cx={300} cy={20 + (0.49 / 0.6) * 115} r={4.5} fill="#34d399" />
        <text x={50} y={20 + (0.07 / 0.6) * 115 - 8} className="fill-white font-mono text-[10px]">1.33 eV</text>
        <text x={290} y={20 + (0.49 / 0.6) * 115 + 18} textAnchor="end" className="fill-white font-mono text-[10px]">0.91 eV</text>
      </svg>
      <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">
        Brecha (eV) vs strain uniaxial · extremos reportados
      </figcaption>
    </figure>
  );
}

function ProjectCard({ p, wide }: { p: Project; wide?: boolean }) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] transition-colors hover:border-cycle-500/40 ${
        wide ? "lg:col-span-2 lg:grid lg:grid-cols-[1.15fr_0.85fr]" : ""
      }`}
    >
      {p.image ? (
        <div className={`relative overflow-hidden ${p.image.light ? "bg-white p-4" : "bg-[#1b45a7]/15 p-5 sm:p-8"}`}>
          <Image
            src={p.image.src}
            alt={`Vista de ${p.title}`}
            width={p.image.width}
            height={p.image.height}
            sizes={wide ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
            className={`h-auto w-full transition-transform duration-500 group-hover:scale-[1.02] ${
              p.image.light ? "max-h-56 object-contain" : "rounded-xl border border-white/10 shadow-2xl shadow-black/40"
            }`}
          />
        </div>
      ) : (
        <div className="scanlines relative flex min-h-40 items-center justify-center bg-ink-900">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-ink-400">{p.status}</span>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-5 p-7 md:p-8">
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span className="text-cycle-400">{p.kind}</span>
            {p.status && p.link && (
              <span className="flex items-center gap-2 text-ink-300">
                <span className="rec-dot h-1.5 w-1.5 rounded-full bg-cycle-400" aria-hidden="true" />
                {p.status}
              </span>
            )}
          </div>
          <h3 className={`glitch-hover mt-3 font-semibold tracking-tight text-white ${wide ? "text-3xl md:text-5xl" : "text-2xl"}`}>
            {p.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-300">{p.desc}</p>
        </div>
        <div className="mt-auto flex flex-col gap-5">
          <div className="flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          {p.link && (
            <div className="flex flex-wrap gap-2">
              <ExtLink href={p.link} primary={wide}>
                {p.linkLabel ?? "Ver repositorio"}
              </ExtLink>
              {p.secondary && <ExtLink href={p.secondary.href}>{p.secondary.label}</ExtLink>}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        {/* ---------- Hero ---------- */}
        <section id="inicio" className="scanlines relative border-b border-white/10">
          <div className="content-width section-pad relative grid min-h-[calc(100dvh-4rem)] grid-rows-[auto_1fr_auto] gap-10 py-8 md:py-12">
            <div
              className="hero-in flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.15em] text-ink-400"
              style={d(0)}
            >
              <span className="flex items-center gap-2">
                <span className="rec-dot h-2 w-2 rounded-full bg-cycle-400" aria-hidden="true" />
                Ingeniero Físico · Titulado
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={13} aria-hidden="true" /> {profile.location}
              </span>
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
              <div>
                <h1
                  className="hero-in text-[2.75rem] font-semibold leading-[0.92] tracking-tighter text-white sm:text-7xl lg:text-8xl"
                  style={d(100)}
                >
                  <span className="glitch block">Adonay Culebro García</span>
                </h1>
                <p className="hero-in mt-6 font-display text-2xl leading-snug text-ink-200 md:text-3xl" style={d(200)}>
                  Ciencia de datos con base en física.{" "}
                  <span className="text-cycle-400">Del supercómputo a sitios en producción.</span>
                </p>
                <p className="hero-in mt-6 max-w-2xl leading-relaxed text-ink-300 md:text-lg" style={d(280)}>
                  Uso Python, SQL y cómputo de alto rendimiento para convertir simulaciones y datos en resultados que se pueden
                  revisar. Mi tesis y un artículo en <em>2D Materials</em> salieron de ese trabajo. También construyo sitios
                  web con Next.js para negocios reales.
                </p>
                <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={d(360)}>
                  <a
                    href="#proyectos"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-cycle-500 px-6 py-3 font-semibold text-ink-950 transition-colors hover:bg-cycle-400"
                  >
                    Ver proyectos
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300"
                  >
                    <Mail size={17} aria-hidden="true" /> Escríbeme
                  </a>
                  <div className="flex items-center justify-center gap-1 sm:ml-2">
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-3 text-xl text-ink-300 transition-colors hover:text-white">
                      <FaGithub aria-hidden="true" />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-3 text-xl text-ink-300 transition-colors hover:text-white">
                      <FaLinkedin aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Retrato dentro de anillos: el motivo del ciclo de Uruboros */}
              <div className="hero-in relative mx-auto h-60 w-60 sm:h-72 sm:w-72 lg:h-[22rem] lg:w-[22rem]" style={d(240)}>
                <div aria-hidden="true" className="spin-slow-reverse absolute inset-0 rounded-full border border-dashed border-white/15" />
                <div aria-hidden="true" className="absolute inset-[7%] rounded-full border border-cycle-500/30" />
                <div aria-hidden="true" className="spin-slow absolute inset-[7%]">
                  <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cycle-400" />
                </div>
                <div className="absolute inset-[15%] overflow-hidden rounded-full border border-white/10 bg-ink-800">
                  <Image
                    src={profile.photo}
                    alt={`Retrato de ${profile.name}`}
                    width={768}
                    height={1088}
                    priority
                    sizes="(min-width: 1024px) 16rem, 12rem"
                    className="h-full w-full object-cover object-top grayscale-[35%]"
                  />
                </div>
              </div>
            </div>

            <dl className="hero-in grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3" style={d(440)}>
              {[
                ["Formación", "Ingeniería Física, UASLP"],
                ["Investigación", "Tesis + artículo en 2D Materials"],
                ["Producto", "Fundador de Uruboros"],
              ].map(([k, v]) => (
                <div key={k} className="bg-ink-950 px-5 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-400">{k}</dt>
                  <dd className="mt-1 font-display text-lg text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- 01 Tesis ---------- */}
        <section id="tesis" className="section-pad border-b border-white/10 bg-ink-900 py-24 md:py-32">
          <div className="content-width">
            <SectionHead n="01" label="Tesis" title={<>Estirar un material de cinco capas atómicas.</>} />

            <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cycle-400">
                  {thesis.degree} · {thesis.year}
                </p>
                <h3 className="mt-3 text-2xl font-semibold leading-tight text-white md:text-3xl">{thesis.title}</h3>
                <p className="mt-3 text-sm text-ink-400">
                  {thesis.institution}. Directores: {thesis.advisors.join(" y ")}.
                </p>
                <p className="mt-8 text-lg leading-relaxed text-ink-200">{thesis.summary}</p>
                <p className="mt-5 leading-relaxed text-ink-300">{thesis.behind}</p>

                <div className="mt-8 flex flex-wrap gap-1.5">
                  {thesis.methods.map((m) => (
                    <Tag key={m}>{m}</Tag>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-2">
                  <a
                    href={thesis.pdf}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 rounded-full bg-cycle-500 px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-cycle-400"
                  >
                    <FileText size={15} aria-hidden="true" /> Leer la tesis
                  </a>
                  <ExtLink href={thesis.repo}>Inputs y scripts</ExtLink>
                  <ExtLink href={`https://doi.org/${publication.doi}`}>Artículo derivado</ExtLink>
                </div>
                <p className="mt-3 font-mono text-[11px] text-ink-400">{thesis.pdfInfo}</p>
              </div>

              <div className="flex flex-col gap-4">
                <GapChart />
                <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
                  {thesis.results.map((r) => (
                    <div key={r.value} className="bg-ink-900 px-5 py-4">
                      <dt className="font-display text-2xl font-semibold tabular-nums text-cycle-400">{r.value}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-300">{r.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <figure className="mt-10 grid items-center gap-6 rounded-3xl border border-white/10 bg-ink-950/50 p-5 md:grid-cols-[minmax(0,22rem)_1fr] md:p-8">
              <div className="overflow-hidden rounded-xl bg-white p-3">
                <Image src={thesis.figure} alt="Diagrama del flujo de cálculo: relajación PBE, strain, híbridos, G0W0, BSE, calibración LRC y TDDFT" width={744} height={734} sizes="22rem" className="h-auto w-full" />
              </div>
              <figcaption className="text-ink-300">
                <span className="eyebrow">Flujo de cálculo</span>
                <p className="mt-3 leading-relaxed">
                  Quantum ESPRESSO para la estructura y las bandas, Yambo para G₀W₀, BSE y TDDFT. El BSE sin strain sirve
                  para calibrar el kernel LRC, que luego se aplica en cada nivel de deformación de 0 a 5 %.
                </p>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ---------- 02 Publicación ---------- */}
        <section id="publicacion" className="section-pad border-b border-white/10 py-24 md:py-32">
          <div className="content-width grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <SectionHead n="02" label="Publicación" title="Revisado por pares." />
            <article className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-7 md:p-10">
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-cycle-500" />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cycle-400">
                {publication.journal} · {publication.citation}
              </p>
              <h3 className="mt-4 text-2xl font-semibold leading-tight text-white md:text-3xl">{publication.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-400">
                {publication.authors.map((a, i) => (
                  <span key={a}>
                    {a === publication.self ? <strong className="whitespace-nowrap font-semibold text-white">{a}</strong> : a}
                    {i < publication.authors.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
              <p className="mt-6 leading-relaxed text-ink-200">{publication.contribution}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ExtLink href={`https://doi.org/${publication.doi}`} primary>
                  Leer en IOP
                </ExtLink>
                <span className="font-mono text-xs text-ink-400">DOI {publication.doi}</span>
              </div>
            </article>
          </div>
        </section>

        {/* ---------- 03 Proyectos ---------- */}
        <section id="proyectos" className="section-pad border-b border-white/10 bg-ink-900 py-24 md:py-32">
          <div className="content-width">
            <SectionHead
              n="03"
              label="Proyectos"
              title="Código que se puede revisar."
              intro="Investigación y datos con repositorio público, y productos web que están en uso. Cada tarjeta dice qué hice y con qué."
            />

            <h3 className="mt-16 font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Investigación y datos</h3>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {researchProjects.map((p) => (
                <ProjectCard key={p.title} p={p} />
              ))}
            </div>

            <h3 className="mt-20 font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Web y producto</h3>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <ProjectCard p={webProjects[0]} wide />
              <a
                href="https://uruboros.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="group scanlines relative flex flex-col justify-between gap-10 overflow-hidden rounded-3xl border border-white/10 bg-ink-950 p-7 transition-colors hover:border-cycle-500/40 md:p-8"
              >
                <Image
                  src="/uruboros-logo.png"
                  alt=""
                  width={320}
                  height={320}
                  sizes="20rem"
                  className="spin-slow pointer-events-none absolute -right-16 -top-16 h-64 w-64 opacity-[0.08] invert"
                />
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cycle-400">Mi agencia</span>
                  <h4 className="glitch-hover mt-3 flex items-center gap-3 text-2xl font-semibold text-white">
                    <Image src="/uruboros-logo.png" alt="" width={32} height={32} className="invert" />
                    Uruboros
                  </h4>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-300">
                    Landing pages, sitios con reservas y auditorías web para negocios. De aquí sale la identidad visual de este
                    sitio.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-cycle-300">
                  uruboros.vercel.app <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </a>
              <ProjectCard p={webProjects[1]} />
            </div>
          </div>
        </section>

        {/* ---------- 04 Experiencia ---------- */}
        <section id="experiencia" className="section-pad border-b border-white/10 py-24 md:py-32">
          <div className="content-width grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHead n="04" label="Experiencia" title="Laboratorio, clúster y clientes." />
            <ol className="relative border-l border-white/10">
              {experience.map((job) => (
                <li key={job.org} className="relative pb-12 pl-8 last:pb-0">
                  <span aria-hidden="true" className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-cycle-400" />
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-ink-400">{job.period}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{job.role}</h3>
                  <p className="mt-1 text-cycle-400">
                    {job.href ? (
                      <a href={job.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                        {job.org}
                      </a>
                    ) : (
                      job.org
                    )}
                  </p>
                  <ul className="mt-4 space-y-3">
                    {job.items.map((it) => (
                      <li key={it} className="max-w-2xl leading-relaxed text-ink-300">
                        {it}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- 05 Herramientas y formación ---------- */}
        <section id="herramientas" className="section-pad border-b border-white/10 bg-ink-900 py-24 md:py-32">
          <div className="content-width">
            <SectionHead n="05" label="Herramientas" title="Con qué trabajo." />
            <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
              {skillGroups.map((g) => (
                <div key={g.label} className="bg-ink-900 p-6">
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-cycle-400">{g.label}</h3>
                  <ul className="mt-4 space-y-2">
                    {g.items.map((s) => (
                      <li key={s} className="text-ink-200">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-[1.4fr_1fr]">
              <div className="rounded-3xl border border-white/10 p-7">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-ink-400">Formación · {education.period}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{education.degree}</h3>
                <p className="mt-1 text-cycle-400">{education.school}</p>
                <p className="mt-3 leading-relaxed text-ink-300">{education.desc}</p>
              </div>
              <div className="rounded-3xl border border-white/10 p-7">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-ink-400">Idiomas</p>
                <ul className="mt-4 space-y-3">
                  {languages.map((l) => (
                    <li key={l.name} className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-3 last:border-0 last:pb-0">
                      <span className="text-white">{l.name}</span>
                      <span className="font-mono text-xs text-ink-400">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 06 Contacto ---------- */}
        <section id="contacto" className="section-pad py-24 md:py-32">
          <div className="content-width grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
            <div className="flex flex-col justify-center">
              <span className="eyebrow">06 / Contacto</span>
              <h2 className="glitch mt-5 text-5xl font-semibold leading-[0.95] tracking-tighter text-white md:text-7xl">
                ¿Tienes datos, un modelo o un sitio <span className="text-cycle-400">por resolver?</span>
              </h2>
              <p className="mt-6 max-w-lg leading-relaxed text-ink-300">
                Abierto a colaboraciones en ciencia de datos, computación científica y desarrollo web. La forma más
                rápida de contactarme es por correo.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cycle-500 px-6 py-3 font-semibold text-ink-950 transition-colors hover:bg-cycle-400"
                >
                  <Mail size={17} aria-hidden="true" /> {profile.email}
                </a>
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300"
                >
                  <Download size={17} aria-hidden="true" /> Descargar CV (PDF)
                </a>
              </div>
            </div>
            <AsciiBlackHole />
          </div>
        </section>
      </main>

      <footer className="section-pad border-t border-white/10 py-8">
        <div className="content-width flex flex-col gap-4 font-mono text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {profile.name}</span>
          <div className="flex items-center gap-5">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              LinkedIn
            </a>
            <a href="https://uruboros.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Uruboros
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
