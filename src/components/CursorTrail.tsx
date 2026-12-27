"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Слід за курсором: листочки (різні розміри й форми, з черешком), клубочки різних розмірів
 * й теплі відблиски світла.
 * Не вмикається на сенсорних екранах і при prefers-reduced-motion.
 * Колір жилок і ниток береться з токенів (`--color-accent`, `--color-line`); зелені листя й
 * тони клубочків (канвас не бачить класів Tailwind) лежать у LEAF і YARN нижче.
 */
// палітра шапки «Про мене»: глибокі зелені листя; золото, пильно-рожевий і шавлія клубків
const LEAF = ["#5f7d28", "#7a9a30", "#4f6b1f", "#8fa83a"]; // теплі оливково-зелені, як листя на hero головної
const YARN = ["#e3d45a", "#c9b23a", "#dcd371", "#c48a8a", "#a8707a", "#8fa67f"];
const MAX = 20;
const STEP = 90; // скільки пікселів проходить курсор між появами
const LIFE = 1900; // мс
const ALPHA = 0.7; // яскравість

type Shape = "heart" | "oval" | "narrow";
type Leaf = {
  kind: "leaf";
  shape: Shape;
  x: number; y: number; vx: number; vy: number;
  rot: number; vr: number; size: number; color: string;
  born: number; phase: number;
};
type Ball = {
  kind: "ball";
  x: number; y: number; vx: number; vy: number;
  r: number; color: string; born: number; rot: number;
};
/** Тепла пляма сонячного світла, як відблиски на стіні в hero. */
type Glow = {
  kind: "glow";
  x: number; y: number; vx: number; vy: number;
  r: number; born: number;
};
/** Сніжинка (лише в святковий період). */
type Flake = {
  kind: "flake";
  x: number; y: number; vx: number; vy: number;
  rot: number; vr: number; size: number; tone: number;
  born: number; phase: number;
};
type Particle = Leaf | Ball | Glow | Flake;

// Новорічні свята: з 1 грудня по 14 січня включно замість листя й клубочків летять сніжинки.
// Після цього звичайний слід повертається сам, нічого міняти не треба.
function isHolidays(date: Date) {
  const month = date.getMonth(); // 0 — січень, 11 — грудень
  return month === 11 || (month === 0 && date.getDate() <= 14);
}
// на світлому тлі білого не видно, тому там сніжинки блакитні; на темному — майже білі
const SNOW_LIGHT = ["#4f86bd", "#6c9fd0", "#3f6f9f"];
const SNOW_DARK = ["#ffffff", "#dbeafa", "#b9d6f2"];
const SNOW = { max: 70, step: 28, life: 2600, alpha: 0.85 };

/** Шестипроменева сніжинка з центром у (0, 0); дрібні — просто крапка. */
function drawFlake(g: CanvasRenderingContext2D, s: number, color: string) {
  if (s < 3.2) {
    g.fillStyle = color;
    g.beginPath();
    g.arc(0, 0, s * 0.7, 0, Math.PI * 2);
    g.fill();
    return;
  }
  g.strokeStyle = color;
  g.lineWidth = Math.max(0.8, s * 0.13);
  g.lineCap = "round";
  g.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    g.moveTo(0, 0);
    g.lineTo(cos * s, sin * s);
    if (s > 5) {
      // бокові гілочки на великих
      for (const side of [-0.8, 0.8]) {
        g.moveTo(cos * s * 0.55, sin * s * 0.55);
        g.lineTo(cos * s * 0.55 + Math.cos(a + side) * s * 0.35, sin * s * 0.55 + Math.sin(a + side) * s * 0.35);
      }
    }
  }
  g.stroke();
}

const GLOW = "255, 205, 120"; // тепле сонячне світло (rgb для rgba)

/** Контур листка кінчиком униз; s — половина ширини. */
function leafPath(g: CanvasRenderingContext2D, shape: Shape, s: number) {
  g.beginPath();
  if (shape === "heart") {
    g.moveTo(0, s * 1.1);
    g.bezierCurveTo(-s * 1.5, s * 0.1, -s * 1.1, -s * 1.1, 0, -s * 0.45);
    g.bezierCurveTo(s * 1.1, -s * 1.1, s * 1.5, s * 0.1, 0, s * 1.1);
  } else if (shape === "oval") {
    g.moveTo(0, s * 1.3);
    g.bezierCurveTo(-s * 1.2, s * 0.5, -s * 1.0, -s * 0.9, 0, -s * 1.0);
    g.bezierCurveTo(s * 1.0, -s * 0.9, s * 1.2, s * 0.5, 0, s * 1.3);
  } else {
    g.moveTo(0, s * 1.6);
    g.bezierCurveTo(-s * 0.9, s * 0.6, -s * 0.8, -s * 0.9, 0, -s * 1.3);
    g.bezierCurveTo(s * 0.8, -s * 0.9, s * 0.9, s * 0.6, 0, s * 1.6);
  }
  g.closePath();
}

/** Де в кожної форми основа листка (звідки росте черешок), у частках s. */
const BASE: Record<Shape, number> = { heart: -0.45, oval: -1.0, narrow: -1.3 };

const SHAPES: Shape[] = ["oval", "oval", "narrow"];

/** Слід показуємо лише на головній (`/uk`, `/en`); на інших сторінках канвас не монтується. */
export function CursorTrail() {
  const pathname = usePathname();
  const isHome = pathname.split("/").filter(Boolean).length === 1;
  return isHome ? <Trail /> : null;
}

function Trail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const g = canvas.getContext("2d");
    if (!g) return;

    const css = getComputedStyle(document.documentElement);
    const thread = css.getPropertyValue("--color-accent").trim() || "#805131";
    const vein = css.getPropertyValue("--color-line").trim() || "#baaa9e";

    let dpr = 1;
    let w = 0;
    let h = 0;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const winter = isHolidays(new Date());
    const max = winter ? SNOW.max : MAX;
    const step = winter ? SNOW.step : STEP;
    const life = winter ? SNOW.life : LIFE;
    const alpha = winter ? SNOW.alpha : ALPHA;

    const parts: Particle[] = [];
    let raf = 0;
    let lastX = -1;
    let lastY = -1;
    let dist = 0;
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

    const spawn = (x: number, y: number, dx: number, dy: number) => {
      const now = performance.now();
      if (parts.length >= max) parts.shift();
      const roll = Math.random();
      if (winter) {
        parts.push({
          kind: "flake",
          x: x + rnd(-14, 14), y: y + rnd(-14, 14),
          vx: dx * 0.01 + rnd(-0.2, 0.2), vy: rnd(0.25, 0.7),
          rot: rnd(0, Math.PI), vr: rnd(-0.015, 0.015),
          // дрібних більше, великі трапляються рідше
          size: 1.8 + Math.random() ** 2 * 9, tone: Math.floor(rnd(0, 3)),
          born: now, phase: rnd(0, 6),
        });
      } else if (roll < 0.2) {
        parts.push({
          kind: "glow", x, y,
          vx: rnd(-0.15, 0.15), vy: rnd(-0.1, 0.15),
          r: rnd(14, 26), born: now,
        });
      } else if (roll < 0.6) {
        parts.push({
          kind: "leaf", shape: pick(SHAPES), x, y,
          vx: dx * 0.02 + rnd(-0.25, 0.25), vy: rnd(0.15, 0.45),
          rot: rnd(0, Math.PI * 2), vr: rnd(-0.03, 0.03),
          size: rnd(3.5, 10), color: pick(LEAF), born: now, phase: rnd(0, 6),
        });
      } else {
        parts.push({
          kind: "ball", x, y,
          vx: dx * 0.015 + rnd(-0.2, 0.2), vy: rnd(0.1, 0.35),
          r: pick([2.5, 3.5, 5, 7]) * rnd(0.9, 1.1), color: pick(YARN), born: now,
          rot: rnd(0, Math.PI),
        });
      }
      canvas.style.visibility = "visible";
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (lastX < 0) {
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      dist += Math.hypot(dx, dy);
      if (dist >= step) {
        dist = 0;
        spawn(e.clientX, e.clientY, dx, dy);
      }
    };

    const frame = (now: number) => {
      g.clearRect(0, 0, w, h);
      const snow = document.documentElement.dataset.theme === "dark" ? SNOW_DARK : SNOW_LIGHT;
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        const age = (now - p.born) / life;
        if (age >= 1 || p.y > h + 20) {
          parts.splice(i, 1);
          continue;
        }
        // з'являється за 12 % життя, далі гасне
        const fade = Math.min(age / 0.12, 1) * (1 - age * age) * alpha;

        if (p.kind === "flake") {
          p.x += p.vx + Math.sin(now / 520 + p.phase) * 0.3;
          p.y += p.vy;
          p.rot += p.vr;
          g.save();
          g.translate(p.x, p.y);
          g.rotate(p.rot);
          g.globalAlpha = fade;
          drawFlake(g, p.size, snow[p.tone]);
          g.restore();
        } else if (p.kind === "leaf") {
          p.x += p.vx + Math.sin(now / 420 + p.phase) * 0.35;
          p.y += p.vy;
          p.rot += p.vr;
          const s = p.size;
          g.save();
          g.translate(p.x, p.y);
          g.rotate(p.rot);
          g.globalAlpha = fade;
          // довгий тонкий черешок росте із заглибини (серце) або від основи листка, а не від кінчика
          const base = BASE[p.shape] * s;
          g.strokeStyle = p.color;
          g.lineWidth = Math.max(0.8, s * 0.1);
          g.lineCap = "round";
          g.beginPath();
          g.moveTo(0, base + s * 0.1);
          g.quadraticCurveTo(-s * 0.07, base - s * 0.37, -s * 0.23, base - s * 0.73);
          g.stroke();
          g.fillStyle = p.color;
          leafPath(g, p.shape, s);
          g.fill();
          g.strokeStyle = vein;
          g.lineWidth = 0.6;
          g.beginPath();
          g.moveTo(0, base);
          g.lineTo(0, s * 0.8);
          g.stroke();
          g.restore();
        } else if (p.kind === "glow") {
          p.x += p.vx;
          p.y += p.vy;
          const r = p.r * (1 + age * 0.35);
          const grad = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
          grad.addColorStop(0, `rgba(${GLOW}, 0.55)`);
          grad.addColorStop(1, `rgba(${GLOW}, 0)`);
          g.globalAlpha = fade;
          g.fillStyle = grad;
          g.beginPath();
          g.arc(p.x, p.y, r, 0, Math.PI * 2);
          g.fill();
        } else {
          p.vy += 0.004;
          p.x += p.vx;
          p.y += p.vy;
          g.globalAlpha = fade;
          g.fillStyle = p.color;
          g.beginPath();
          g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          g.fill();
          // кілька витків нитки на клубочку (на дрібних менше)
          g.strokeStyle = thread;
          g.lineWidth = p.r > 4 ? 0.8 : 0.6;
          g.globalAlpha = fade * 0.7;
          const turns = p.r > 4 ? [-0.5, 0, 0.5] : [0.2];
          for (const k of turns) {
            g.beginPath();
            g.ellipse(p.x, p.y, p.r * 0.95, p.r * 0.5, p.rot + k * 2, 0, Math.PI * 2);
            g.stroke();
          }
        }
      }
      g.globalAlpha = 1;
      raf = parts.length ? requestAnimationFrame(frame) : 0;
      // Порожній шар ховаємо: деякі відеокарти лишають на ньому «клякси», хоча полотно вже очищене
      if (!parts.length) {
        g.clearRect(0, 0, w, h);
        canvas.style.visibility = "hidden";
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 60, visibility: "hidden" }}
    />
  );
}
