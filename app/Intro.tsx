import Image from "next/image";

/**
 * Pantalla de carga, igual que en Uruboros: anillo que se dibuja alrededor
 * del logo, barra de progreso y salida hacia arriba (~1.7 s).
 * Solo CSS (.intro* en globals.css), no espera a que cargue el JavaScript.
 * Aparece únicamente si el script del <head> marcó data-intro="play":
 * primera visita de la sesión y sin "reducir movimiento".
 */
export default function Intro() {
  return (
    <div aria-hidden="true" className="intro scanlines fixed inset-0 z-[100] flex-col items-center justify-center bg-ink-950">
      <span className="absolute left-6 top-6 font-mono text-xs uppercase tracking-[0.2em] text-ink-400 md:left-10 md:top-8">
        <span className="rec-dot mr-2 inline-block h-2 w-2 rounded-full bg-cycle-400 align-middle" />
        Play ▶
      </span>

      <div className="relative flex h-36 w-36 items-center justify-center md:h-44 md:w-44">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90 text-cycle-400">
          <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" className="intro-ring" />
        </svg>
        <Image src="/uruboros-logo.png" alt="" width={192} height={192} sizes="96px" loading="eager" className="intro-logo w-20 invert md:w-24" />
      </div>

      <div className="mt-8 flex w-56 flex-col items-center gap-3">
        <span className="text-center font-display text-sm font-semibold uppercase tracking-[0.35em] text-white">
          Adonay Culebro
        </span>
        <span className="h-px w-full overflow-hidden bg-white/10">
          <span className="intro-bar block h-full w-full bg-cycle-400" />
        </span>
      </div>
    </div>
  );
}
