import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Download, FileText, Mail, MapPin, Languages } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Header from "./Header";
import AsciiBlackHole from "./AsciiBlackHole";
import {
  profile,
  heroFacts,
  capabilities,
  experience,
  education,
  languages,
  thesis,
  publication,
  researchProjects,
  uruboros,
  nexoVitae,
  type Project,
} from "./data";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* ---------- piezas pequeñas ---------- */

function SectionHead({ n, label, title, intro }: { n: string; label: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <div data-reveal className="max-w-3xl">
      <span className="eyebrow">
        {n} / {label}
      </span>
      <h2 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-tighter text-white md:text-6xl">{title}</h2>
      {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-300">{intro}</p>}
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[11px] text-ink-300">{children}</span>;
}

function Btn({
  href,
  children,
  primary,
  external = true,
  download,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
  external?: boolean;
  download?: boolean;
}) {
  const cls = primary
    ? "inline-flex items-center gap-1.5 rounded-full bg-cycle-500 px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-cycle-400"
    : "inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300";
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(download ? { download: true } : {})}>
      {children}
      {external && !download && <ArrowUpRight size={15} aria-hidden="true" />}
    </a>
  );
}

/* Comparación de brechas sin deformación (valores reportados en la tesis). */
function GapBars() {
  const max = 1.5;
  return (
    <figure className="rounded-2xl border border-white/10 bg-ink-950/60 p-5">
      <figcaption className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">Brecha sin deformación (eV) por método</figcaption>
      <ul className="mt-4 space-y-3">
        {thesis.gaps.map((g) => (
          <li key={g.method} className="grid grid-cols-[4.5rem_1fr_3.5rem] items-center gap-3">
            <span className={`font-mono text-xs ${g.ref ? "text-white" : "text-ink-300"}`}>{g.method}</span>
            <span className="h-2.5 overflow-hidden rounded-full bg-white/5">
              <span
                className={`block h-full rounded-full ${g.ref ? "bg-white" : g.method === "PBE" ? "bg-ink-500" : "bg-cycle-400"}`}
                style={{ width: `${(g.value / max) * 100}%` }}
              />
            </span>
            <span className="text-right font-mono text-xs tabular-nums text-white">{g.value.toFixed(3)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-relaxed text-ink-400">
        G₀W₀ es la referencia. PBE se queda corto a la mitad; los híbridos quedan a 1.4 % y 3.5 %, así que sirven de base para la óptica.
      </p>
    </figure>
  );
}

/* Brecha vs deformación: solo los extremos reportados (la tendencia es casi lineal). */
function GapStrain() {
  const y = (v: number) => 20 + ((1.4 - v) / 0.6) * 115;
  return (
    <figure className="rounded-2xl border border-white/10 bg-ink-950/60 p-5">
      <svg viewBox="0 0 320 170" className="h-auto w-full" role="img" aria-labelledby="gs-title">
        <title id="gs-title">La brecha baja de 1.33 eV a 0.91 eV entre 0 % y 5 % de deformación</title>
        {[0, 1, 2, 3, 4, 5].map((s) => (
          <g key={s}>
            <line x1={40 + s * 52} y1={20} x2={40 + s * 52} y2={135} stroke="rgb(255 255 255 / 0.06)" />
            <text x={40 + s * 52} y={152} textAnchor="middle" className="fill-ink-400 font-mono text-[9px]">
              {s}%
            </text>
          </g>
        ))}
        {[1.4, 1.2, 1.0, 0.8].map((v) => (
          <g key={v}>
            <line x1={34} y1={y(v)} x2={300} y2={y(v)} stroke="rgb(255 255 255 / 0.06)" />
            <text x={28} y={y(v) + 3} textAnchor="end" className="fill-ink-400 font-mono text-[9px]">
              {v.toFixed(1)}
            </text>
          </g>
        ))}
        <line x1={40} y1={y(1.33)} x2={300} y2={y(0.91)} stroke="#34d399" strokeWidth={2} strokeDasharray="5 4" />
        <circle cx={40} cy={y(1.33)} r={4.5} fill="#34d399" />
        <circle cx={300} cy={y(0.91)} r={4.5} fill="#34d399" />
        <text x={50} y={y(1.33) - 8} className="fill-white font-mono text-[10px]">1.33 eV</text>
        <text x={290} y={y(0.91) + 18} textAnchor="end" className="fill-white font-mono text-[10px]">0.91 eV</text>
      </svg>
      <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">Brecha (eV) vs deformación uniaxial · extremos reportados</figcaption>
    </figure>
  );
}

function ResearchCard({ p }: { p: Project }) {
  return (
    <article data-reveal className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] transition-colors hover:border-cycle-500/40">
      <div className="relative overflow-hidden bg-white p-4">
        <Image
          src={p.image.src}
          alt={`Gráfica de ${p.title}`}
          width={p.image.width}
          height={p.image.height}
          sizes="(min-width: 768px) 45vw, 100vw"
          className="mx-auto h-auto max-h-52 w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-5 p-7">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cycle-400">{p.kind}</span>
          <h3 className="glitch-hover mt-3 text-2xl font-semibold tracking-tight text-white">{p.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-300">{p.desc}</p>
        </div>
        <div className="mt-auto flex flex-col gap-5">
          <div className="flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
          <div>
            <Btn href={p.link}>Ver repositorio</Btn>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------- página ---------- */

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        {/* ---------- Hero ---------- */}
        <section id="inicio" className="scanlines relative border-b border-white/10">
          <div className="content-width section-pad relative grid min-h-[calc(100dvh-4rem)] grid-rows-[auto_1fr_auto] gap-10 py-8 md:py-12">
            <div className="hero-in flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.15em] text-ink-400" style={d(0)}>
              <span className="flex items-center gap-2">
                <span className="rec-dot h-2 w-2 rounded-full bg-cycle-400" aria-hidden="true" />
                Ingeniero Físico / Data Scientist
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={13} aria-hidden="true" /> {profile.location}
              </span>
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
              <div>
                <h1 className="hero-in text-[2.6rem] font-semibold leading-[0.95] tracking-tighter text-white sm:text-6xl xl:text-7xl" style={d(100)}>
                  <span className="glitch block">
                    Adonay Benjamín
                    <br />
                    Culebro García
                  </span>
                </h1>
                <p className="hero-in mt-6 font-display text-2xl leading-snug text-ink-200 md:text-3xl" style={d(200)}>
                  Ciencia de datos, programación e IA,{" "}
                  <span className="text-cycle-400">con la física como base.</span>
                </p>
                <p className="hero-in mt-6 max-w-2xl leading-relaxed text-ink-300 md:text-lg" style={d(280)}>
                  Durante más de dos años automaticé simulaciones basadas en cálculos de primeros principios en el Laboratorio Nacional de
                  Supercómputo y medí propiedades ópticas en un laboratorio de elipsometría. De ese trabajo salieron mi tesis y
                  un artículo en <em>2D Materials</em>. Trabajo con Python, SQL y modelos de machine learning.
                </p>
                <p className="hero-in mt-4 max-w-2xl leading-relaxed text-ink-300 md:text-lg" style={d(320)}>
                  Ya sea en un clúster o en un proyecto, cuido lo mismo: datos limpios, resultados validados y código que
                  cualquiera pueda volver a ejecutar.
                </p>
                <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={d(360)}>
                  <a
                    href="#perfil"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-cycle-500 px-6 py-3 font-semibold text-ink-950 transition-colors hover:bg-cycle-400"
                  >
                    Ver perfil
                  </a>
                  <a
                    href={profile.resumeUrl}
                    download
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300"
                  >
                    <Download size={17} aria-hidden="true" /> Descargar CV
                  </a>
                  <div className="flex items-center justify-center gap-1 sm:ml-2">
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-3 text-xl text-ink-300 transition-colors hover:text-white">
                      <FaGithub aria-hidden="true" />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-3 text-xl text-ink-300 transition-colors hover:text-white">
                      <FaLinkedin aria-hidden="true" />
                    </a>
                    <a href={`mailto:${profile.email}`} aria-label="Correo" className="p-3 text-xl text-ink-300 transition-colors hover:text-white">
                      <Mail size={20} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="hero-in relative mx-auto h-56 w-56 sm:h-72 sm:w-72 lg:h-[21rem] lg:w-[21rem]" style={d(240)}>
                <div aria-hidden="true" className="spin-slow-reverse absolute inset-0 rounded-full border border-dashed border-white/15" />
                {/* Uróboros simple: la serpiente es el anillo; cola delgada, cabeza persiguiéndola y píxeles en el hueco */}
                <svg aria-hidden="true" viewBox="0 0 100 100" className="spin-slow absolute inset-[4%] overflow-visible">
                  <g fill="none" strokeLinecap="round" className="stroke-cycle-400">
                    <path d="M86.77 80.85 A48 48 0 0 1 78.94 88.29" strokeWidth={0.41} />
                    <path d="M78.94 88.29 A48 48 0 0 1 69.65 93.79" strokeWidth={0.53} />
                    <path d="M69.65 93.79 A48 48 0 0 1 59.36 97.08" strokeWidth={0.64} />
                    <path d="M59.36 97.08 A48 48 0 0 1 48.60 97.98" strokeWidth={0.75} />
                    <path d="M48.60 97.98 A48 48 0 0 1 37.91 96.45" strokeWidth={0.87} />
                    <path d="M37.91 96.45 A48 48 0 0 1 27.84 92.58" strokeWidth={0.98} />
                    <path d="M27.84 92.58 A48 48 0 0 1 18.88 86.54" strokeWidth={1.10} />
                    <path d="M18.88 86.54 A48 48 0 0 1 11.50 78.66" strokeWidth={1.21} />
                    <path d="M11.50 78.66 A48 48 0 0 1 6.07 69.33" strokeWidth={1.32} />
                    <path d="M6.07 69.33 A48 48 0 0 1 2.86 59.02" strokeWidth={1.44} />
                    <path d="M2.86 59.02 A48 48 0 0 1 2.03 48.26" strokeWidth={1.55} />
                    <path d="M2.03 48.26 A48 48 0 0 1 3.64 37.58" strokeWidth={1.66} />
                    <path d="M3.64 37.58 A48 48 0 0 1 7.59 27.53" strokeWidth={1.78} />
                    <path d="M7.59 27.53 A48 48 0 0 1 13.68 18.61" strokeWidth={1.80} />
                    <path d="M13.68 18.61 A48 48 0 0 1 21.62 11.29" strokeWidth={1.80} />
                    <path d="M21.62 11.29 A48 48 0 0 1 30.99 5.93" strokeWidth={1.80} />
                    <path d="M30.99 5.93 A48 48 0 0 1 41.32 2.79" strokeWidth={1.80} />
                    <path d="M41.32 2.79 A48 48 0 0 1 52.09 2.05" strokeWidth={1.80} />
                    <path d="M52.09 2.05 A48 48 0 0 1 62.76 3.73" strokeWidth={1.80} />
                    <path d="M62.76 3.73 A48 48 0 0 1 72.78 7.75" strokeWidth={1.80} />
                    <path d="M72.78 7.75 A48 48 0 0 1 81.65 13.91" strokeWidth={1.80} />
                    <path d="M81.65 13.91 A48 48 0 0 1 88.91 21.90" strokeWidth={1.80} />
                    <path d="M88.91 21.90 A48 48 0 0 1 94.21 31.31" strokeWidth={1.80} />
                    <path d="M94.21 31.31 A48 48 0 0 1 97.27 41.66" strokeWidth={1.80} />
                  </g>
                  <g transform="translate(97.27 41.66) rotate(440) scale(1.7)"><path d="M-2.4 -0.9 C-1.2 -1.9 1.6 -2 3.4 -0.6 L4.4 -0.2 L3 0.3 L4.2 0.9 L2.6 1.1 C1 1.9 -1.2 1.8 -2.4 0.9 Z" className="fill-cycle-400" /><circle cx="1.6" cy="-0.75" r="0.38" className="fill-ink-950" /></g>
                  <rect x="96.57" y="57.64" width="1.4" height="1.4" className="fill-cycle-400" /><rect x="94.00" y="67.48" width="1.0" height="1.0" className="fill-cycle-400" /><rect x="90.97" y="73.40" width="1.2" height="1.2" className="fill-cycle-400" />
                </svg>
                <div className="absolute inset-[15%] overflow-hidden rounded-full border border-white/10 bg-ink-800">
                  <Image
                    src={profile.photo}
                    alt={`Retrato de ${profile.name}`}
                    width={768}
                    height={1088}
                    priority
                    sizes="(min-width: 1024px) 15rem, 11rem"
                    className="h-full w-full object-cover object-top grayscale-[35%]"
                  />
                </div>
              </div>
            </div>

            <dl className="hero-in grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3" style={d(440)}>
              {heroFacts.map((f) => (
                <div key={f.k} className="bg-ink-950 px-5 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-400">{f.k}</dt>
                  <dd className="mt-1 font-display text-lg text-white">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- 01 Perfil ---------- */}
        <section id="perfil" className="section-pad border-b border-white/10 bg-ink-900 py-24 md:py-32">
          <div className="content-width">
            <SectionHead
              n="01"
              label="Perfil"
              title="Cuatro capacidades, una misma forma de trabajar."
              intro="Cada una viene con algo que se puede revisar. Las herramientas están junto a lo que hice con ellas, no en una lista suelta."
            />
            <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2">
              {capabilities.map((c, i) => (
                <article key={c.title} data-reveal style={d(i * 80)} className="flex flex-col gap-5 bg-ink-900 p-7 md:p-9">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-sm text-cycle-400">{c.n}</span>
                    <h3 className="text-2xl font-semibold tracking-tight text-white">{c.title}</h3>
                  </div>
                  <p className="leading-relaxed text-ink-300">{c.desc}</p>
                  <p className="flex gap-2 border-l-2 border-cycle-500 pl-3 text-sm text-ink-100">
                    <span className="sr-only">Evidencia:</span>
                    {c.proof}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {c.tools.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- 02 Experiencia ---------- */}
        <section id="experiencia" className="section-pad border-b border-white/10 py-24 md:py-32">
          <div className="content-width">
            <SectionHead
              n="02"
              label="Experiencia"
              title="Dos laboratorios en paralelo."
              intro="Como asistente de investigación del programa SNI de SECIHTI trabajé al mismo tiempo en cómputo de alto rendimiento y en óptica experimental, de 2024 a 2026."
            />

            <ol className="mt-14 grid gap-6 lg:grid-cols-2">
              {experience.map((job, i) => (
                <li key={job.org} data-reveal style={d(i * 100)} className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.02] p-7 md:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.15em]">
                    <span className="text-cycle-400">{job.period}</span>
                    <span className="text-ink-400">{job.funding}</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold leading-tight text-white">{job.org}</h3>
                  <p className="mt-2 text-ink-200">{job.role}</p>
                  <p className="mt-4 rounded-xl bg-white/[0.03] px-4 py-3 text-sm leading-relaxed text-ink-400">{job.context}</p>
                  <ul className="mt-6 space-y-3">
                    {job.items.map((it) => (
                      <li key={it} className="relative pl-5 leading-relaxed text-ink-300">
                        <span aria-hidden="true" className="absolute left-0 top-2.5 h-1.5 w-1.5 rounded-full bg-cycle-400" />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-7">
                    {job.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </li>
              ))}
            </ol>

            <div data-reveal className="mt-6 grid gap-6 md:grid-cols-[1.4fr_1fr]">
              <div className="rounded-3xl border border-white/10 p-7">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-ink-400">Formación · {education.period}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{education.degree}</h3>
                <p className="mt-1 text-cycle-400">{education.school}</p>
                <p className="mt-3 leading-relaxed text-ink-300">{education.desc}</p>
              </div>
              <div className="rounded-3xl border border-white/10 p-7">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-ink-400">
                  <Languages size={14} aria-hidden="true" /> Idiomas
                </p>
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

        {/* ---------- 03 Tesis ---------- */}
        <section id="tesis" className="section-pad border-b border-white/10 bg-ink-900 py-24 md:py-32">
          <div className="content-width">
            <SectionHead n="03" label="Tesis" title="Estirar un material de cinco capas atómicas." intro={thesis.oneLiner} />

            {/* Ficha */}
            <div data-reveal className="mt-12 flex flex-col gap-6 rounded-3xl border border-white/10 bg-ink-950/50 p-7 md:flex-row md:items-end md:justify-between md:p-9">
              <div className="max-w-3xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cycle-400">
                  {thesis.degree} · {thesis.date}
                </p>
                <h3 className="mt-3 text-2xl font-semibold leading-tight text-white md:text-3xl">{thesis.title}</h3>
                <p className="mt-3 text-sm text-ink-400">
                  {thesis.institution}. Directores: {thesis.advisors.join(" y ")}.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2">
                <a
                  href={thesis.pdf}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cycle-500 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-cycle-400"
                >
                  <FileText size={16} aria-hidden="true" /> Leer la tesis
                </a>
                <span className="text-center font-mono text-[11px] text-ink-400">{thesis.pdfInfo}</span>
              </div>
            </div>

            {/* Capa 1: el problema */}
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {thesis.layers.map((l, i) => (
                <article key={l.label} data-reveal style={d(i * 80)} className="rounded-3xl border border-white/10 p-7">
                  <span className="font-mono text-xs text-cycle-400">0{i + 1}</span>
                  <h4 className="mt-2 text-xl font-semibold text-white">{l.label}</h4>
                  <p className="mt-3 leading-relaxed text-ink-300">{l.text}</p>
                </article>
              ))}
            </div>

            {/* Capa 2: resultados */}
            <div className="mt-20">
              <h3 data-reveal className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Lo que encontré</h3>
              <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr_1.1fr]">
                <div data-reveal>
                  <GapBars />
                </div>
                <div data-reveal style={d(80)}>
                  <GapStrain />
                </div>
                <dl data-reveal style={d(160)} className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
                  {thesis.results.map((r) => (
                    <div key={r.value} className="bg-ink-900 px-5 py-4">
                      <dt className="font-display text-2xl font-semibold tabular-nums text-cycle-400">{r.value}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ink-300">{r.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Capa 3: decisiones */}
            <div className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div data-reveal>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Decisiones que tomé</h3>
                <p className="mt-4 text-2xl font-semibold leading-snug text-white">
                  La parte que más se parece a un trabajo en la industria: decidir dónde gastar el cómputo y dejarlo por escrito.
                </p>
              </div>
              <div className="space-y-4">
                {thesis.decisions.map((x, i) => (
                  <article key={x.title} data-reveal style={d(i * 80)} className="rounded-2xl border border-white/10 p-6">
                    <h4 className="font-semibold text-white">{x.title}</h4>
                    <p className="mt-2 leading-relaxed text-ink-300">{x.text}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* Capa 4: flujo + habilidades */}
            <div data-reveal className="mt-20 grid items-start gap-6 rounded-3xl border border-white/10 bg-ink-950/50 p-5 md:grid-cols-[minmax(0,21rem)_1fr] md:p-8">
              <figure className="overflow-hidden rounded-xl bg-white p-3">
                <Image
                  src={thesis.figure}
                  alt="Diagrama del flujo de cálculo: relajación PBE, deformación, híbridos, G0W0, BSE, calibración LRC y TDDFT"
                  width={744}
                  height={734}
                  sizes="21rem"
                  className="h-auto w-full"
                />
              </figure>
              <div>
                <span className="eyebrow">Lo que se lleva a otros problemas</span>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {thesis.transferable.map((t) => (
                    <li key={t} className="rounded-xl border border-white/10 px-4 py-3 text-ink-200">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Btn href={thesis.repo}>Inputs y scripts</Btn>
                  <Btn href={`https://doi.org/${publication.doi}`}>Artículo derivado</Btn>
                </div>

                <details className="group mt-8 rounded-2xl border border-white/10">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-mono text-xs uppercase tracking-[0.15em] text-ink-300 hover:text-white">
                    Parámetros técnicos, para especialistas
                    <ChevronDown size={16} aria-hidden="true" className="transition-transform group-open:rotate-180" />
                  </summary>
                  <dl className="grid gap-x-6 gap-y-3 border-t border-white/10 px-5 py-5 sm:grid-cols-[10rem_1fr]">
                    {thesis.params.map(([k, v]) => (
                      <div key={k} className="contents">
                        <dt className="font-mono text-xs text-cycle-400">{k}</dt>
                        <dd className="text-sm text-ink-300">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 04 Publicación ---------- */}
        <section id="publicacion" className="section-pad border-b border-white/10 py-24 md:py-32">
          <div className="content-width grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <SectionHead n="04" label="Publicación" title="Revisado por pares." intro={publication.plain} />
            <article data-reveal className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-7 md:p-10">
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-cycle-500" />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cycle-400">
                {publication.journal} · {publication.publisher}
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
              <p className="mt-2 font-mono text-xs text-ink-400">
                {publication.citation} · {publication.online}
              </p>

              <div className="mt-8 grid gap-6 sm:grid-cols-[auto_1fr]">
                <div className="flex flex-wrap gap-2 sm:flex-col">
                  {publication.roles.map((r) => (
                    <span key={r} className="rounded-full bg-cycle-500/10 px-3 py-1.5 text-center text-sm font-semibold text-cycle-300">
                      {r}
                    </span>
                  ))}
                </div>
                <p className="leading-relaxed text-ink-200">{publication.contribution}</p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Btn href={`https://doi.org/${publication.doi}`} primary>
                  Leer en IOP
                </Btn>
                <span className="font-mono text-xs text-ink-400">DOI {publication.doi}</span>
              </div>
            </article>
          </div>
        </section>

        {/* ---------- 05 Proyectos ---------- */}
        <section id="proyectos" className="section-pad border-b border-white/10 bg-ink-900 py-24 md:py-32">
          <div className="content-width">
            <SectionHead
              n="05"
              label="Proyectos"
              title="Código que se puede revisar."
              intro="Repositorios públicos de investigación y datos. Al final, mi proyecto personal de desarrollo web."
            />

            <h3 data-reveal className="mt-16 font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Investigación, datos y ML</h3>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {researchProjects.map((p) => (
                <ResearchCard key={p.title} p={p} />
              ))}
            </div>

            <h3 data-reveal className="mt-20 font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Web y producto</h3>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
              {/* Uruboros: tarjeta principal */}
              <article data-reveal className="group scanlines relative flex flex-col justify-between gap-10 overflow-hidden rounded-3xl border border-white/10 bg-ink-950 p-7 transition-colors hover:border-cycle-500/40 md:p-10">
                <Image
                  src="/uruboros-logo.png"
                  alt=""
                  width={480}
                  height={480}
                  sizes="28rem"
                  className="spin-slow pointer-events-none absolute -right-24 -top-24 h-[26rem] w-[26rem] opacity-[0.07] invert"
                />
                <div className="relative">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cycle-400">{uruboros.kind}</span>
                  <h4 className="glitch-hover mt-4 flex items-center gap-4 text-4xl font-semibold tracking-tighter text-white md:text-5xl">
                    <Image src="/uruboros-logo.png" alt="" width={48} height={48} className="h-10 w-10 invert md:h-12 md:w-12" />
                    {uruboros.name}
                  </h4>
                  <p className="mt-5 max-w-xl leading-relaxed text-ink-300">{uruboros.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {uruboros.stack.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <Btn href={uruboros.link} primary>
                    uruboros.vercel.app
                  </Btn>
                </div>
              </article>

              {/* Proyecto de Uruboros */}
              <article data-reveal style={d(100)} className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] transition-colors hover:border-cycle-500/40">
                <div className="bg-[#1b45a7]/15 p-5">
                  <Image
                    src={nexoVitae.image.src}
                    alt="Página de inicio del sitio de Nexo Vitae"
                    width={nexoVitae.image.width}
                    height={nexoVitae.image.height}
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="h-auto w-full rounded-xl border border-white/10 shadow-2xl shadow-black/40 transition-transform duration-500 group-hover:-translate-y-1"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-7">
                  <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-cycle-400">
                    <span className="rec-dot h-1.5 w-1.5 rounded-full bg-cycle-400" aria-hidden="true" />
                    {nexoVitae.kind}
                  </span>
                  <h4 className="text-2xl font-semibold text-white">{nexoVitae.title}</h4>
                  <p className="text-[15px] leading-relaxed text-ink-300">{nexoVitae.desc}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-2">
                    <Btn href={nexoVitae.link}>Ver sitio</Btn>
                    <Btn href={nexoVitae.caseStudy}>Caso de estudio</Btn>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ---------- 06 Contacto ---------- */}
        <section id="contacto" className="section-pad py-24 md:py-32">
          <div className="content-width grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div data-reveal className="scanlines relative flex flex-col justify-between gap-12 overflow-hidden rounded-3xl border border-white/10 bg-ink-900 p-8 md:p-12">
              <div>
                <span className="eyebrow">06 / Contacto</span>
                <h2 className="mt-5 text-4xl font-semibold leading-[1] tracking-tighter text-white md:text-6xl">
                  Construyamos algo <span className="text-cycle-400">que valga la pena medir.</span>
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-300">
                  Busco oportunidades en ciencia de datos, desarrollo de software e IA aplicada, donde pueda llevar el rigor de
                  un laboratorio a problemas reales. Escríbeme y te respondo por correo.
                </p>
              </div>

              <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-cycle-500 px-4 py-4 text-ink-950 sm:px-5 transition-colors hover:bg-cycle-400 sm:col-span-2"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Mail size={20} aria-hidden="true" className="shrink-0" />
                    <span className="break-all text-[13px] font-semibold sm:text-base">{profile.email}</span>
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" className="hidden shrink-0 transition-transform sm:block group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/15 px-5 py-4 font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300"
                >
                  <FaLinkedin aria-hidden="true" /> LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/15 px-5 py-4 font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300"
                >
                  <FaGithub aria-hidden="true" /> GitHub
                </a>
                <a
                  href={profile.resumeUrl}
                  download
                  className="flex items-center gap-3 rounded-2xl border border-white/15 px-5 py-4 font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300"
                >
                  <Download size={18} aria-hidden="true" /> CV en español
                </a>
                <a
                  href={profile.resumeUrlEn}
                  download
                  hrefLang="en"
                  className="flex items-center gap-3 rounded-2xl border border-white/15 px-5 py-4 font-semibold text-white transition-colors hover:border-cycle-400 hover:text-cycle-300"
                >
                  <Download size={18} aria-hidden="true" /> CV in English
                </a>
              </div>

            </div>
            <div data-reveal style={d(120)}>
              <AsciiBlackHole />
            </div>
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
            <a href={uruboros.link} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Uruboros
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
