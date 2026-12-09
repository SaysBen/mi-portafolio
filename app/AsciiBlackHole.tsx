"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/*
 * Agujero negro en ASCII dibujado en <canvas>: llena todo el recuadro a cualquier tamaño.
 * - Horizonte de eventos vacío al centro, anillo de fotones brillante.
 * - Disco de acreción inclinado con brazos en espiral girando (caracteres 0/1).
 * - Arco "lensado" que pasa por encima del horizonte, como en las imágenes de Interstellar.
 * - Estrellas de fondo que titilan.
 * Se pausa fuera de pantalla, con el botón y con "reducir movimiento" (queda un cuadro fijo).
 */

const CELL = 12; // tamaño de celda en px CSS
const RAMP = " .·:-=+*%#@";

function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export default function AsciiBlackHole() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(true);
  const playingRef = useRef(true);
  const visibleRef = useRef(true);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      playingRef.current = false;
      setPlaying(false);
    }

    let w = 0;
    let h = 0;
    let cols = 0;
    let rows = 0;
    let t = 2.4; // instante inicial con buena composición para el cuadro fijo
    let raf = 0;
    let last = 0;

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / (CELL * 0.62));
      rows = Math.ceil(h / CELL);
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = `${CELL - 1}px "JetBrains Mono Variable", ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const cw = w / cols;
      const cx = w / 2;
      const cy = h * 0.5;
      const R = Math.min(w * 0.11, h * 0.1); // radio del horizonte
      const tilt = 0.22; // inclinación del disco (achatamiento vertical)
      const diskOut = Math.min(4.8, (w / 2 / R) * 0.98); // el disco llega casi al borde

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const px = (i + 0.5) * cw;
          const py = (j + 0.5) * CELL;
          const dx = px - cx;
          const dy = py - cy;
          const r = Math.hypot(dx, dy);
          const rn = r / R;

          let b = 0; // brillo 0..1
          let digit = false;
          let jet = false;

          // Disco de acreción (en el plano inclinado)
          const ddx = dx / R;
          const ddy = dy / (R * tilt);
          const rd = Math.hypot(ddx, ddy);
          const behind = dy < 0 && rn < 1.05; // la parte del disco tapada por el horizonte
          if (rd > 1.3 && rd < diskOut && !behind) {
            const th = Math.atan2(ddy, ddx);
            const spiral = Math.sin(3 * th - 4.2 * Math.log(rd) - t * 1.6);
            const radial = Math.exp(-((rd - 1.8) ** 2) / 2.2);
            const edge = Math.min(1, (diskOut - rd) / 0.8);
            const doppler = 0.75 + 0.35 * Math.cos(th + 0.4); // el lado que se acerca brilla más
            b = Math.max(b, radial * edge * doppler * (0.55 + 0.45 * spiral));
            digit = b > 0.16;
          }

          // Anillo lensado: la parte trasera del disco, desviada alrededor del horizonte
          const ring = Math.abs(rn - 1.4);
          if (ring < 0.35) {
            const th = Math.atan2(dy, dx);
            const k = Math.exp(-(ring ** 2) / 0.03) * (0.6 + 0.3 * Math.sin(th * 2 - t * 0.8));
            b = Math.max(b, k * (dy < 0 ? 1 : 0.6));
            digit = digit || k > 0.3;
          }

          // Chorros relativistas: llenan el alto del recuadro
          const ay = Math.abs(dy) / R;
          if (ay > 1.5) {
            const width = 0.18 + ay * 0.06;
            const ax = Math.abs(dx) / R;
            if (ax < width) {
              const flow = 0.5 + 0.5 * Math.sin(ay * 2.4 - t * 5 + (dy > 0 ? 1.3 : 0));
              const fade = Math.exp(-(ay - 1.5) / 5) * (1 - ax / width);
              const k = 0.45 * flow * fade + 0.08;
              if (k > b) {
                b = k;
                jet = true;
              }
            }
          }

          // Anillo de fotones
          const pr = Math.abs(rn - 1.06);
          if (pr < 0.08) b = Math.max(b, 0.9 * (1 - pr / 0.08));

          // Horizonte de eventos
          if (rn < 1) b = 0;

          // Estrellas de fondo
          if (b < 0.05 && rn > 2.2) {
            const s = hash(i, j);
            if (s > 0.985) b = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2 + s * 40));
            else if (s > 0.96) b = 0.1;
          }

          if (b < 0.04) continue;

          let ch: string;
          if (jet) {
            ch = b > 0.3 ? "|" : b > 0.18 ? ":" : "·";
          } else if (digit && b > 0.25) {
            ch = hash(i + Math.floor(t * 3), j) > 0.5 ? "1" : "0";
          } else {
            ch = RAMP[Math.min(RAMP.length - 1, Math.floor(b * (RAMP.length - 1)) + 1)];
          }

          const a = Math.min(1, 0.15 + b * 0.95);
          ctx.fillStyle = b > 0.85 ? `rgba(209,250,229,${a})` : `rgba(52,211,153,${a})`;
          ctx.fillText(ch, px, py);
        }
      }

      // Halo suave alrededor del horizonte
      const g = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 2.6);
      g.addColorStop(0, "rgba(52,211,153,0.10)");
      g.addColorStop(1, "rgba(52,211,153,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!playingRef.current || !visibleRef.current) {
        last = now;
        return;
      }
      if (now - last < 1000 / 24) return; // ~24 fps es suficiente para ASCII
      t += (now - last) / 1000;
      last = now;
      draw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const io = new IntersectionObserver(([e]) => {
      visibleRef.current = e.isIntersecting;
    });
    io.observe(wrap);
    resize();
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div className="relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-950">
      <div ref={wrapRef} className="absolute inset-0">
        <canvas ref={canvasRef} aria-hidden="true" className="block" />
      </div>
      <div aria-hidden="true" className="scanlines pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(12,12,14,0.85))]" />

      <div className="relative flex items-center justify-between px-5 pt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-400">
        <span className="flex items-center gap-2">
          <span className="rec-dot h-1.5 w-1.5 rounded-full bg-cycle-400" />
          Render ASCII
        </span>
        <span className="normal-case">r<sub>s</sub> = 2GM/c²</span>
      </div>

      <div className="relative mt-auto flex items-center justify-between px-5 pb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-300">
        <span>Quantum data singularity</span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="flex items-center gap-1.5 rounded-full px-2 py-1 transition-colors hover:text-white"
          aria-label={playing ? "Pausar animación" : "Reproducir animación"}
        >
          {playing ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
          {playing ? "Pausa" : "Play"}
        </button>
      </div>
    </div>
  );
}
