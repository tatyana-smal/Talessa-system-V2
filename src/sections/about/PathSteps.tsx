"use client";

import { useEffect, useRef } from "react";
import type { PathIcon } from "@/i18n/aboutStrings";
import { StepIcon } from "./icons";

// Натяг вигинів між кружками, підібраний у Figma так, щоб лінія обходила тексти
const tension = [1, 1.1, 0.95, 0.95];

/**
 * «Мій шлях»: етапи зліва й справа, крізь їхні кружки проходить хвиляста лінія,
 * яка домальовується під час прокручування. Лінія рахується за фактичним місцем кружків.
 */
export function PathSteps({ title, steps }: { title: string; steps: { icon: PathIcon; title: string; text: string }[] }) {
  const section = useRef<HTMLElement>(null);
  const line = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = section.current;
    const path = line.current;
    if (!root || !path) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let length = 0;

    const reveal = () => {
      const box = root.getBoundingClientRect();
      const seen = (window.innerHeight * 0.8 - box.top) / (box.height * 0.9);
      const progress = reduced.matches ? 1 : Math.max(0, Math.min(1, seen));
      path.style.strokeDashoffset = String(length * (1 - progress));
    };

    const draw = () => {
      const box = root.getBoundingClientRect();
      const points = Array.from(root.querySelectorAll(".about-knot"), (knot) => {
        const r = knot.getBoundingClientRect();
        return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top];
      });
      if (!points.length) return;
      const [x, y] = points[0];
      // на вузьких екранах кружки стоять один під одним: лінія йде просто від першого
      const narrow = window.innerWidth <= 900;
      // рядки тексту, які лінії треба обійти
      const lines = Array.from(root.querySelectorAll("h2, h3, li p")).flatMap((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return Array.from(range.getClientRects());
      });
      const hits = (curve: string) => {
        path.setAttribute("d", curve);
        const total = path.getTotalLength();
        let count = 0;
        for (let at = 0; at < total; at += 4) {
          const point = path.getPointAtLength(at);
          const px = point.x + box.left;
          const py = point.y + box.top;
          if (lines.some((r) => px > r.left - 4 && px < r.right + 4 && py > r.top && py < r.bottom)) count++;
        }
        return count;
      };
      // перший варіант із макета; якщо він зачіпає текст (інша мова, інша ширина), беремо вільніший
      const pick = (variants: string[]) => {
        let best = variants[0];
        let fewest = Infinity;
        for (const curve of variants) {
          const count = hits(curve);
          if (count < fewest) [best, fewest] = [curve, count];
          if (!count) break;
        }
        return best;
      };

      let d = narrow
        ? `M ${x} ${y}`
        : pick(
            [180, 150, 120, 90, 60, 220, 260].map(
              (lift) => `M ${box.width * 0.5} 40 C ${box.width * 0.9} 60 ${x} ${y - lift} ${x} ${y}`,
            ),
          );
      for (let i = 1; i < points.length; i++) {
        const [ax, ay] = points[i - 1];
        const [bx, by] = points[i];
        const curve = (factor: number) => {
          const bend = (by - ay) * factor;
          return `C ${ax} ${ay + bend} ${bx} ${by - bend} ${bx} ${by}`;
        };
        const factors = [tension[i - 1] ?? 0.95, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.4, 0.9, 0.85];
        const best = narrow
          ? curve(factors[0])
          : pick(factors.map((factor) => `M ${ax} ${ay} ${curve(factor)}`)).replace(`M ${ax} ${ay} `, "");
        d += ` ${best}`;
      }
      path.setAttribute("d", d);
      length = path.getTotalLength();
      path.style.strokeDasharray = String(length);
      reveal();
    };

    const observer = new ResizeObserver(draw);
    observer.observe(root);
    document.fonts.ready.then(draw); // зі своїм шрифтом рядки стають іншої ширини
    window.addEventListener("scroll", reveal, { passive: true });
    reduced.addEventListener("change", reveal);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", reveal);
      reduced.removeEventListener("change", reveal);
    };
  }, []);

  return (
    <section ref={section} className="about-section about-path">
      <svg aria-hidden="true" className="about-path__thread">
        <path ref={line} />
      </svg>
      <h2 className="about-h2">{title}</h2>
      <ol className="about-path__steps">
        {steps.map((step) => (
          <li key={step.icon} className="about-step">
            <span className="about-knot">
              <StepIcon name={step.icon} />
            </span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
