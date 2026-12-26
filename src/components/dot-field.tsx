"use client";

import { useEffect, useRef } from "react";
import { drawShape, SHAPE_TEXT, type ShapeId } from "@/lib/dot-shapes";

interface DotFieldProps {
  shapes: ShapeId[];
  /** 図形と同じ順番の背景色（#rrggbb） */
  colors: string[];
  /** scroll: data-act を付けた要素の位置で切り替える。loop: 時間で行き来する */
  mode: "scroll" | "loop";
}

const INK = "#16130f";
const WIDE = 860;
const SAMPLES = 3;
const LOOP_SECONDS = 7;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const toRgb = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

export function DotField({ shapes, colors, mode }: DotFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const acts = [...document.querySelectorAll<HTMLElement>("[data-act]")];
    const bodies = acts.map((act) => act.querySelector<HTMLElement>("[data-act-body]"));
    const palette = colors.map(toRgb);
    // 代替フォントまで渡すと、端末にArialがないとき読み込みが失敗扱いになる
    const family = getComputedStyle(document.body).fontFamily.split(",")[0];
    const font = `900 100px ${family}, sans-serif`;
    const pointer = { x: -1e4, y: -1e4, active: false, force: 0 };

    let width = 0;
    let height = 0;
    let step = 8;
    let cols = 0;
    let rows = 0;
    let wide = false;
    let maps: Float32Array[] = [];
    let raf = 0;
    let disposed = false;

    /** 図形を点の格子に落とし、各点の濃さ（0〜1）を求める */
    const rasterize = (shape: ShapeId) => {
      const off = document.createElement("canvas");
      off.width = cols * SAMPLES;
      off.height = rows * SAMPLES;
      const map = new Float32Array(cols * rows);
      const c = off.getContext("2d", { willReadFrequently: true });
      if (!c) return map;
      c.scale(SAMPLES / step, SAMPLES / step);
      const vh = window.innerHeight;
      drawShape(c, shape, {
        font,
        wide,
        nameBox: { x: width * 0.04, y: vh * (wide ? 0.12 : 0.09), w: width * 0.92, h: vh * (wide ? 0.5 : 0.52) },
        box: wide
          ? { x: width * 0.5, y: vh * 0.12, w: width * 0.46, h: vh * 0.76 }
          : { x: width * 0.05, y: vh * 0.1, w: width * 0.9, h: vh * 0.4 },
      });
      const px = c.getImageData(0, 0, off.width, off.height).data;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          let sum = 0;
          for (let b = 0; b < SAMPLES; b++) {
            for (let a = 0; a < SAMPLES; a++) {
              sum += px[((row * SAMPLES + b) * off.width + col * SAMPLES + a) * 4 + 3];
            }
          }
          map[row * cols + col] = sum / (SAMPLES * SAMPLES * 255);
        }
      }
      return map;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wide = width >= WIDE;
      step = Math.max(7, Math.sqrt((width * height) / (wide ? 9000 : 5200)));
      cols = Math.ceil(width / step) + 1;
      rows = Math.ceil(height / step) + 1;
      maps = shapes.map(rasterize);
    };

    const progressAt = (seconds: number) => {
      if (mode === "loop") {
        if (still) return shapes.length - 1;
        // 両端で止まる時間を作りながら往復する
        return clamp(0.5 - 1.6 * Math.cos((seconds / LOOP_SECONDS) * Math.PI * 2));
      }
      let progress = 0;
      for (let i = 1; i < acts.length; i++) {
        const start = acts[i].offsetTop - window.innerHeight * 0.75;
        progress += clamp((window.scrollY - start) / (window.innerHeight * 0.7));
      }
      return progress;
    };

    // 文章が点の絵に重なる前に消す
    const fadeBodies = () => {
      acts.forEach((act, i) => {
        const body = bodies[i];
        if (!body) return;
        const bottom = act.getBoundingClientRect().bottom / window.innerHeight;
        const opacity = clamp((bottom - 0.8) / 0.17);
        body.style.opacity = String(opacity);
        body.style.visibility = opacity ? "visible" : "hidden";
      });
    };

    const draw = (time: number) => {
      const lastAct = acts.at(-1);
      if (lastAct && lastAct.getBoundingClientRect().bottom < 0) return;
      fadeBodies();

      const seconds = still ? 0 : time / 1000;
      const progress = progressAt(seconds);
      const index = Math.min(shapes.length - 2, Math.floor(progress));
      const phase = progress - index;
      const from = maps[index];
      const to = maps[index + 1];
      const [c0, c1] = [palette[index], palette[index + 1]];

      ctx.fillStyle = `rgb(${c0.map((v, n) => Math.round(v + (c1[n] - v) * smooth(phase)))})`;
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = INK;
      ctx.beginPath();
      pointer.force += ((pointer.active ? 1 : 0) - pointer.force) * 0.08;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const n = row * cols + col;
          const x = col * step;
          const y = row * step;
          // 点ごとに少しずつ遅らせて、ばらけながら次の図形へ移る
          const delay = (((col * 7 + row * 13) % 17) / 17) * 0.45;
          const q = smooth(clamp(phase * 1.45 - delay));
          const value = from[n] * (1 - q) + to[n] * q;
          const wave =
            0.5 + 0.5 * Math.sin(x * 0.012 + seconds * 1.1 + Math.sin(y * 0.016 - seconds * 0.7) * 1.8);
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const near = pointer.force * Math.exp(-(dx * dx + dy * dy) / 9000);
          const radius =
            step *
            (value * (0.46 + 0.1 * wave) +
              (1 - value) * 0.075 * wave +
              near * (value > 0.5 ? -0.3 : 0.36));
          if (radius < 0.35) continue;
          const px = x + dx * near * 0.12;
          const py = y + dy * near * 0.12 + q * (1 - q) * step * 5 * Math.sin(n);
          ctx.moveTo(px + radius, py);
          ctx.arc(px, py, radius, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };

    const loop = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };
    const drawStill = () => {
      if (still) draw(0);
    };

    const onResize = () => {
      // スマホのアドレスバーの出入りでは作り直さない
      if (canvas.clientWidth === width && Math.abs(canvas.clientHeight - height) < 90) return;
      resize();
      drawStill();
    };
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = !still;
    };
    const onTouch = (e: TouchEvent) => {
      pointer.x = e.touches[0].clientX;
      pointer.y = e.touches[0].clientY;
      pointer.active = !still;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    resize();
    document.fonts.load(`900 100px ${family}`, SHAPE_TEXT).then(() => {
      if (disposed) return;
      resize();
      drawStill();
    });

    const passive = { passive: true };
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, passive);
    window.addEventListener("pointerdown", onMove, passive);
    window.addEventListener("touchmove", onTouch, passive);
    window.addEventListener("touchend", onLeave);
    document.documentElement.addEventListener("pointerleave", onLeave);
    if (still) {
      window.addEventListener("scroll", drawStill, passive);
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onLeave);
      window.removeEventListener("scroll", drawStill);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [shapes, colors, mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 block h-lvh w-full"
      style={{ backgroundColor: colors[0] }}
    />
  );
}
