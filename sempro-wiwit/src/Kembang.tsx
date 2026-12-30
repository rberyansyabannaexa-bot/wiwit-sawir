import { useEffect, useRef } from "react";
import { letup } from "./suara";

// kembang api di canvas: otomatis, plus setiap layar diketuk
export default function Kembang() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const warna = ["#F2CF4A", "#E8577E", "#7FB1E8", "#fff", "#7FD1B9"];
    let p: { x: number; y: number; a: number; b: number; h: number; w: string }[] = [], raf = 0;
    const ukur = () => { c.width = innerWidth; c.height = innerHeight; };
    const ledak = (x: number, y: number) => {
      const w = warna[Math.floor(Math.random() * warna.length)];
      for (let i = 0; i < 46; i++) {
        const s = Math.random() * 4 + 1, r = (i / 46) * Math.PI * 2;
        p.push({ x, y, a: Math.cos(r) * s, b: Math.sin(r) * s, h: 1, w });
      }
      letup();
    };
    const gambar = () => {
      g.clearRect(0, 0, c.width, c.height);
      p = p.filter((q) => q.h > 0);
      for (const q of p) {
        q.x += q.a; q.y += q.b; q.a *= 0.97; q.b = q.b * 0.97 + 0.05; q.h -= 0.014;
        g.globalAlpha = Math.max(q.h, 0); g.fillStyle = q.w; g.fillRect(q.x, q.y, 3, 3);
      }
      raf = requestAnimationFrame(gambar);
    };
    const sentuh = (e: PointerEvent) => ledak(e.clientX, e.clientY);
    ukur(); gambar();
    const t = setInterval(() => ledak(Math.random() * c.width, Math.random() * c.height * 0.5), 1900);
    addEventListener("resize", ukur); addEventListener("pointerdown", sentuh);
    return () => { clearInterval(t); cancelAnimationFrame(raf); removeEventListener("resize", ukur); removeEventListener("pointerdown", sentuh); };
  }, []);
  return <canvas ref={ref} className="langit" aria-hidden="true" />;
}
