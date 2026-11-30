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
      let d = narrow
        ? `M ${x} ${y}`
        : `M ${box.width * 0.5} 40 C ${box.width * 0.9} 60 ${x} ${y - 180} ${x} ${y}`;
      for (let i = 1; i < points.length; i++) {
        const [ax, ay] = points[i - 1];
        const [bx, by] = points[i];
        const bend = (by - ay) * (tension[i - 1] ?? 0.95);
        d += ` C ${ax} ${ay + bend} ${bx} ${by - bend} ${bx} ${by}`;
      }
      path.setAttribute("d", d);
      length = path.getTotalLength();
      path.style.strokeDasharray = String(length);
      reveal();
    };

    const observer = new ResizeObserver(draw);
    observer.observe(root);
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
