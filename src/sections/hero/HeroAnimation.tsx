"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import pictureLight from "@/assets/img/hero-anim/picture.webp";
import pictureDark from "@/assets/img/hero-anim/picture-dark.webp";
import wallLight from "@/assets/img/hero-anim/wall.webp";
import wallDark from "@/assets/img/hero-anim/wall-dark.webp";
import mask from "@/assets/img/hero-anim/mask.webp";
import tabletLight from "@/assets/img/hero-full-tablet.webp";
import tabletDark from "@/assets/img/hero-full-tablet-dark.webp";
import mobileLight from "@/assets/img/hero-full-mobile.webp";
import mobileDark from "@/assets/img/hero-full-mobile-dark.webp";
import { useReducedMotion } from "../about/useReducedMotion";
import { createHeroScene, type HeroLayout, type HeroScene, type HeroSources, type HeroTheme } from "./heroScene";

const SOURCES: Record<HeroLayout, Record<HeroTheme, HeroSources>> = {
  desktop: {
    light: { picture: pictureLight.src, wall: wallLight.src, mask: mask.src },
    dark: { picture: pictureDark.src, wall: wallDark.src, mask: mask.src },
  },
  tablet: {
    light: { picture: tabletLight.src, mask: mask.src },
    dark: { picture: tabletDark.src, mask: mask.src },
  },
  mobile: {
    light: { picture: mobileLight.src, mask: mask.src },
    dark: { picture: mobileDark.src, mask: mask.src },
  },
};

/** Ті самі межі, за якими `Hero` бере картинку телефону, планшета чи десктопа. */
const QUERIES = ["(max-width: 600px)", "(max-width: 1100px)"];
/** За скільки секунд рух плавно набирає силу після старту. */
const RAMP = 1.5;
/** Пауза між кадрами, мс: 30 за секунду вистачає для повільних рухів і вдвічі менше вантажить пристрій. */
const FRAME = 1000 / 30;

/** Яка розмітка hero зараз на екрані; на сервері ще невідомо. */
function useLayout() {
  return useSyncExternalStore<HeroLayout | null>(
    (onChange) => {
      const queries = QUERIES.map((query) => window.matchMedia(query));
      queries.forEach((query) => query.addEventListener("change", onChange));
      return () => queries.forEach((query) => query.removeEventListener("change", onChange));
    },
    () => {
      if (window.matchMedia(QUERIES[0]).matches) return "mobile";
      return window.matchMedia(QUERIES[1]).matches ? "tablet" : "desktop";
    },
    () => null,
  );
}

const currentTheme = (): HeroTheme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

export interface HeroAnimationProps {
  pauseLabel: string;
  playLabel: string;
}

/**
 * Живий шар поверх нерухомої картинки hero: кіт дихає, над чашкою пара, листя й тіні ледь рухаються.
 * Поки шар не готовий видно звичайну картинку; без апаратного прискорення лишається вона, без кнопки.
 * Для відвідувачів, які просять менше руху, анімація не стартує сама; кнопка в куті зупиняє й запускає її.
 */
export function HeroAnimation({ pauseLabel, playLabel }: HeroAnimationProps) {
  const layout = useLayout();
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;
  const [unsupported, setUnsupported] = useState(false);
  const markUnsupported = useCallback(() => setUnsupported(true), []);

  if (!layout || unsupported) return null;
  return (
    <>
      {/* інша розмітка — інший canvas: у кожного свої шейдер і текстури */}
      <HeroCanvas key={layout} layout={layout} playing={playing} onUnsupported={markUnsupported} />
      <button
        type="button"
        className="absolute right-4 bottom-4 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-canvas text-caption text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        aria-label={playing ? pauseLabel : playLabel}
        title={playing ? pauseLabel : playLabel}
        onClick={() => setChoice(!playing)}
      >
        <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
      </button>
    </>
  );
}

function HeroCanvas({
  layout,
  playing,
  onUnsupported,
}: {
  layout: HeroLayout;
  playing: boolean;
  onUnsupported: () => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const scene = useRef<HeroScene | null>(null);
  const time = useRef(0);
  const [ready, setReady] = useState<HeroTheme | null>(null);
  const [theme, setTheme] = useState<HeroTheme | null>(null);
  // текстури завантажуються лише тоді, коли анімацію справді запускали
  const [started, setStarted] = useState(playing);
  if (playing && !started) setStarted(true);

  useEffect(() => {
    const read = () => setTheme(currentTheme());
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !theme || !started) return;
    scene.current ??= createHeroScene(canvas, layout);
    if (!scene.current) {
      onUnsupported();
      return;
    }
    let cancelled = false;
    scene.current.load(theme, SOURCES[layout][theme]).then(
      () => {
        if (!cancelled) setReady(theme);
      },
      () => {
        /* текстури не завантажились: лишається нерухома картинка */
      },
    );
    return () => {
      cancelled = true;
    };
  }, [theme, started, layout, onUnsupported]);

  const visible = ready !== null && ready === theme;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !visible || !theme) return;
    let frame = 0;
    let last: number | null = null;
    let onScreen = true;
    const draw = () => scene.current?.draw(theme, time.current, Math.min(1, time.current / RAMP));
    const tick = (now: number) => {
      // 1 мс запасу: кадри екрана приходять трохи нерівно
      if (last === null || now - last >= FRAME - 1) {
        if (last !== null) time.current += Math.min(0.05, (now - last) / 1000);
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      last = null;
      if (playing && onScreen) frame = requestAnimationFrame(tick);
    };
    draw();
    update();
    // поза екраном нічого не малюємо
    const onView = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    onView.observe(canvas);
    const onResize = new ResizeObserver(draw);
    onResize.observe(canvas);
    // браузер може відібрати WebGL: повертаємось до нерухомої картинки
    const onLost = () => setReady(null);
    canvas.addEventListener("webglcontextlost", onLost);
    return () => {
      cancelAnimationFrame(frame);
      onView.disconnect();
      onResize.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, [visible, theme, playing]);

  return <canvas ref={ref} className={`hero__anim${visible ? " hero__anim--ready" : ""}`} aria-hidden="true" />;
}
