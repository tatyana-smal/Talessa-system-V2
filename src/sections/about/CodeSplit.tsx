"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { about } from "@/i18n/aboutStrings";
import type { Lang } from "@/i18n/config";
import { useReducedMotion } from "./useReducedMotion";

const start = 48;

/** Тег у прикладі коду (колір акценту). */
const T = ({ children }: { children: string }) => <b>{children}</b>;
/** Назва атрибута чи властивості. */
const A = ({ children }: { children: string }) => <i>{children}</i>;

/**
 * «Від макета до коду»: одна картка у двох шарах, дизайн і код. Межа сама повільно ходить
 * туди-сюди, доки її не візьмуть у руки або не зупинять кнопкою.
 */
export function CodeSplit({ t }: { t: (typeof about)[Lang]["split"] }) {
  const stage = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;

  const move = (value: number) => stage.current?.style.setProperty("--split", `${value}%`);

  useEffect(() => {
    const box = stage.current;
    if (!box || !playing) return;
    let frame = 0;
    let time = 0;
    let last = 0;
    const tick = (now: number) => {
      time += last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      const value = start + Math.sin(time * 0.6) * 12;
      box.style.setProperty("--split", `${value}%`);
      if (range.current) range.current.value = String(value);
      frame = requestAnimationFrame(tick);
    };
    // рахуємо кадри лише тоді, коли блок видно
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(box);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing]);

  return (
    <section className="about-split">
      <h2 className="about-h2">{t.title}</h2>
      <p className="about-split__intro">{t.text}</p>
      <div className="about-stage">
        <div className="about-stage__bar">
          <span>{t.design}</span>
          <span>{t.drag}</span>
          <span>{t.code}</span>
        </div>
        <div ref={stage} className="about-stage__area" style={{ "--split": `${start}%` } as CSSProperties}>
          <div className="about-design" aria-hidden="true">
            <div className="about-card">
              <div className="about-card__skein">
                <svg viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" />
                  {[
                    [15, 0],
                    [29, 35],
                    [22, 75],
                    [10, 120],
                    [33, 150],
                  ].map(([ry, angle]) => (
                    <ellipse key={angle} cx="50" cy="50" rx="42" ry={ry} transform={`rotate(${angle} 50 50)`} />
                  ))}
                </svg>
              </div>
              <p className="about-card__name">{t.yarnName}</p>
              <p className="about-card__meta">{t.yarnMeta}</p>
              <span className="about-card__action">{t.yarnAction}</span>
              <span className="about-card__size">340 × auto · radius 24</span>
            </div>
          </div>
          <div className="about-code" aria-hidden="true">
            <pre>
              <T>{"<YarnCard"}</T>
              {"\n  "}
              <A>title</A>
              {`="${t.yarnName}"\n  `}
              <A>amount</A>
              {"={3}\n  "}
              <A>purpose</A>
              {`="${t.yarnPurpose}"\n`}
              <T>{">"}</T>
              {"\n  "}
              <T>{"<Button"}</T> <A>variant</A>
              {'="primary"'}
              <T>{">"}</T>
              {`\n    ${t.yarnAction}\n  `}
              <T>{"</Button>"}</T>
              {"\n"}
              <T>{"</YarnCard>"}</T>
              {"\n\n.yarn-card {\n  "}
              <A>border-radius</A>
              {": var(--radius-card);\n  "}
              <A>padding</A>
              {": var(--space-6);\n}"}
            </pre>
          </div>
          <div className="about-stage__handle" aria-hidden="true">
            <span>‹ ›</span>
          </div>
          <input
            ref={range}
            type="range"
            min="0"
            max="100"
            step="any"
            defaultValue={start}
            aria-label={t.rangeLabel}
            onChange={(event) => {
              setChoice(false);
              move(Number(event.target.value));
            }}
          />
        </div>
      </div>
      <button
        type="button"
        className="about-pause about-split__pause"
        aria-label={playing ? t.pause : t.play}
        onClick={() => setChoice(!playing)}
      >
        <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
      </button>
    </section>
  );
}
