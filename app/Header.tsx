"use client";

import { useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { profile } from "./data";

const links = [
  { href: "#perfil", label: "Perfil" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#tesis", label: "Tesis" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink-950/80 backdrop-blur-md">
      <div className="content-width section-pad flex h-16 items-center justify-between gap-6">
        <a href="#inicio" className="group flex min-w-0 items-center gap-3" aria-label="Inicio">
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-full border border-cycle-500/50 font-mono text-[11px] font-semibold text-cycle-400 transition-colors group-hover:bg-cycle-500 group-hover:text-ink-950"
          >
            AC
          </span>
          <span className="truncate font-display text-sm font-semibold tracking-tight text-white sm:text-base">
            {profile.name}
          </span>
        </a>

        <nav aria-label="Secciones" className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="glitch-hover font-mono text-xs uppercase tracking-[0.15em] text-ink-300 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={profile.resumeUrl}
          download
          className="hidden shrink-0 items-center gap-2 rounded-full bg-cycle-500 px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-cycle-400 lg:inline-flex"
        >
          <Download size={15} aria-hidden="true" /> Descargar CV
        </a>

        <button
          type="button"
          className="-mr-2 shrink-0 p-2 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="menu-movil"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav id="menu-movil" aria-label="Secciones" className="border-t border-white/10 bg-ink-950 lg:hidden">
          <div className="content-width section-pad flex flex-col gap-1 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-mono text-sm uppercase tracking-[0.15em] text-ink-200 hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              download
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-cycle-500 px-4 py-3 text-sm font-semibold text-ink-950"
            >
              <Download size={15} aria-hidden="true" /> Descargar CV
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
