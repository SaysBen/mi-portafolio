"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

// Animación ASCII original del portafolio, reestilizada al acento cycle.
const frames = [
  `
. . . . 1 0 . . . . . . . . 0 1 . . . .
. . 0 . . . . . . 1 0 . . . . . . 1 . .
. 1 . . . . 0 . . . . . . 1 . . . . 0 .
. . . . 1 . . . . . . . . . . 0 . . . .
. 0 . . . . . . 1 0 1 0 . . . . . . 1 .
. . . 1 . . 0 1 . . . . 1 0 . . 0 . . .
. 1 . . . . . . 0 1 0 1 . . . . . . 0 .
. . 0 . . . . 1 . . . . 0 . . . . 1 . .
. . . . 0 1 . . . . . . . . 1 0 . . . .
. 1 . . . . . . 0 1 . . . . . . 0 . . .
. . . . 1 0 . . . . . . . . 0 1 . . . .`,
  `
. . 1 . . . . . 0 1 0 1 . . . . . 0 . .
. 0 . . . 1 . . . . . . . . 0 . . . 1 .
. . . 0 . . . 1 0 . . 0 1 . . . 1 . . .
. 1 . . . . 0 . . . . . . 1 . . . . 0 .
. . . 1 . . . . 0 1 0 1 . . . . 0 . . .
. 0 . . . 1 0 . 1 . . 0 . 0 1 . . . 1 .
. . . 0 . . . . 1 0 1 0 . . . . 1 . . .
. 1 . . . . 0 . . . . . . 1 . . . . 0 .
. . . 1 . . . 0 1 . . 1 0 . . . 0 . . .
. 0 . . . 0 . . . . . . . . 1 . . . 1 .
. . 0 . . . . . 1 0 1 0 . . . . . 1 . .`,
  `
. 0 . . 1 . . 0 . . . . 1 . . 0 . . 1 .
1 . . 0 . . 1 . 0 1 0 1 . 1 . . 1 . . 0
. . 1 . . 0 . 1 . . . . 0 . 1 . . 0 . .
. 0 . . 1 . . . 0 1 0 1 . . . 0 . . 1 .
. . 0 . . 1 0 . . . . . . 1 0 . . 1 . .
1 . . 0 . . . 1 0 @ 0 1 . . . 1 . . 0 .
. . 1 . . 0 1 . . . . . . 0 1 . . 0 . .
. 0 . . 1 . . . 1 0 1 0 . . . 1 . . 1 .
. . 0 . . 1 . 0 . . . . 1 . 0 . . 1 . .
0 . . 1 . . 0 . 1 0 1 0 . 0 . . 1 . . 1
. 1 . . 0 . . 1 . . . . 0 . . 1 . . 0 .`,
  `
. . . 0 1 0 . . . . . . . . 1 0 1 . . .
. 1 . . . . 1 0 1 0 1 0 1 . . . . 0 . .
. . 0 . 1 . . . . . . . . . 0 . 1 . . .
0 . . 1 . . 0 1 0 . 1 0 1 . . 0 . . 1 .
. 1 . . 0 1 . . . . . . . 1 0 . . 1 . .
. . 0 . 1 . . 0 1 @ 1 0 . . 1 . 0 . . .
. 1 . . 0 1 . . . . . . . 1 0 . . 0 . .
1 . . 0 . . 1 0 1 . 0 1 0 . . 1 . . 1 .
. . 1 . 0 . . . . . . . . . 1 . 0 . . .
. 0 . . . . 0 1 0 1 0 1 0 . . . . 1 . .
. . . 1 0 1 . . . . . . . . 0 1 0 . . .`,
  `
. . . . . . . . . . . . . . . . . . . .
. . . . . . 1 0 1 0 1 0 . . . . . . . .
. . . . 1 0 . . . . . . . 0 1 . . . . .
. . . 0 . . 1 0 1 . 1 0 1 . . 1 . . . .
. . 1 . . 0 . . . . . . . 1 . . 0 . . .
. . 0 . 1 . 0 1 @ # @ 1 0 . 0 . 1 . . .
. . 1 . . 0 . . . . . . . 1 . . 0 . . .
. . . 0 . . 1 0 1 . 1 0 1 . . 1 . . . .
. . . . 1 0 . . . . . . . 0 1 . . . . .
. . . . . . 0 1 0 1 0 1 . . . . . . . .
. . . . . . . . . . . . . . . . . . . .`,
  `
. . . . . . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . . . . . .
. . . . . . . 1 0 1 0 1 . . . . . . . .
. . . . . . 0 . . . . . 1 . . . . . . .
. . . . . 1 . . @ @ @ . . 0 . . . . . .
. . . . . 0 . @ # # # @ . 1 . . . . . .
. . . . . 1 . . @ @ @ . . 0 . . . . . .
. . . . . . 0 . . . . . 1 . . . . . . .
. . . . . . . 1 0 1 0 1 . . . . . . . .
. . . . . . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . . . . . .`,
  `
. . . . . . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . . . . . .
. . . . . . . * . * . * . . . . . . . .
. . . . . . . . * . * . . . . . . . . .
. . . . . . . * . @ . * . . . . . . . .
. . . . . . . . * . * . . . . . . . . .
. . . . . . . * . * . * . . . . . . . .
. . . . . . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . . . . . .`,
];

export default function AsciiBlackHole() {
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setFrame((f) => (f + 1) % frames.length), 220);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div className="scanlines relative flex h-full min-h-72 flex-col items-center justify-center rounded-3xl border border-white/10 bg-ink-900">
      <pre
        aria-hidden="true"
        className="font-mono text-[11px] leading-[1.15] text-cycle-400 sm:text-xs"
        style={{ textShadow: "0 0 18px rgb(52 211 153 / 0.35)" }}
      >
        {frames[frame]}
      </pre>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 pb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-400">
        <span>Quantum data singularity</span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="flex items-center gap-1.5 rounded-full px-2 py-1 text-ink-300 transition-colors hover:text-white"
          aria-label={playing ? "Pausar animación" : "Reproducir animación"}
        >
          {playing ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
          {playing ? "Pausa" : "Play"}
        </button>
      </div>
    </div>
  );
}
