"use client";

import { useEffect, useRef } from "react";

export function DigitalRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let columns: number[] = [];
    let frame = 0;
    const glyphs = "01アカサタナハマヤラワ666";

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = Math.max(parent.clientWidth, 1);
      canvas.height = Math.max(parent.clientHeight, 1);
      const count = Math.ceil(canvas.width / 22);
      columns = Array.from({ length: count }, () => Math.random() * canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);
    let raf = 0;

    const draw = () => {
      frame += 1;
      if (!document.hidden && frame % 2 === 0) {
        context.fillStyle = "rgba(0, 0, 0, 0.22)";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.fillStyle = "#A6FF00";
        context.font = "13px ui-monospace, monospace";
        columns.forEach((y, index) => {
          const glyph = glyphs[Math.floor(Math.random() * glyphs.length)] ?? "0";
          context.globalAlpha = 0.55;
          context.fillText(glyph, index * 22, y);
          columns[index] = y > canvas.height && Math.random() > 0.98 ? 0 : y + 8;
        });
        context.globalAlpha = 1;
      }
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="rain" aria-hidden="true" />;
}
