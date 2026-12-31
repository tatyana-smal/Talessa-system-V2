"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Скільки закріплений блок ще стоїть на місці під час прокручування, у частках висоти екрана */
const HOLD = 0.4;

/** Адреси, з яких уже переходили далі: після повернення туди все видно одразу. */
const seen = new Set<string>();

/**
 * Секція, у якій елементи з `data-reveal` з'являються під час прокручування (і лишаються).
 * Без `stagger` кожен елемент з'являється, коли доходить до нього прокрутка.
 * Зі `stagger` прокрутка лише запускає появу, а далі елементи йдуть самі через рівні проміжки:
 * паузи в прокручуванні її не зупиняють.
 * З `pin` на широкому екрані вміст трохи стоїть на місці.
 * Після переходу на іншу сторінку й повернення все видно одразу, поява не повторюється.
 * Без JavaScript усе видно одразу. При `prefers-reduced-motion` елементи лише плавно проявляються
 * (без зсуву, див. `about.css`) і нічого не закріплюється.
 */
export function ScrollReveal({
  pin = false,
  stagger,
  className,
  bodyClassName,
  children,
}: {
  pin?: boolean;
  /** проміжок між появою сусідніх елементів, мс */
  stagger?: number;
  className: string;
  bodyClassName?: string;
  children: ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = section.current;
    const content = body.current;
    if (!root || !content) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const reveal = () => {
      const view = window.innerHeight;
      // послідовність запускає перший елемент, коли піднявся достатньо високо
      const started = stagger !== undefined && items[0]?.getBoundingClientRect().top < view * 0.7;
      items.forEach((item, index) => {
        if ("shown" in item.dataset) return;
        const due = stagger === undefined ? item.getBoundingClientRect().top < view * 0.85 : started;
        if (!due) return;
        if (stagger !== undefined) item.style.transitionDelay = `${index * stagger}ms`;
        item.dataset.shown = "";
      });
    };

    const layout = () => {
      const pinned =
        pin && !reduced.matches && window.innerWidth > 900 && content.offsetHeight <= window.innerHeight - 32;
      content.style.position = pinned ? "sticky" : "";
      content.style.top = pinned ? `${(window.innerHeight - content.offsetHeight) / 2}px` : "";
      const style = getComputedStyle(root);
      const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      root.style.minHeight = pinned ? `${content.offsetHeight + padding + HOLD * window.innerHeight}px` : "";
      reveal();
    };

    const page = window.location.pathname;
    // на вже переглянутій сторінці нічого не ховаємо
    if (!seen.has(page)) root.dataset.ready = "";
    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(content);
    window.addEventListener("resize", layout);
    window.addEventListener("scroll", reveal, { passive: true });
    reduced.addEventListener("change", layout);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", layout);
      window.removeEventListener("scroll", reveal);
      reduced.removeEventListener("change", layout);
      // перехід на іншу сторінку (а не перезапуск ефекту): Next.js лишає цю в пам'яті, тож показуємо все
      if (window.location.pathname !== page) {
        seen.add(page);
        items.forEach((item) => (item.dataset.shown = ""));
      }
    };
  }, [pin, stagger]);

  return (
    <section ref={section} className={`reveal ${className}`}>
      <div ref={body} className={bodyClassName}>
        {children}
      </div>
    </section>
  );
}
