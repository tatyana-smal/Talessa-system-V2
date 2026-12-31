---
name: talessa-motion
description: Правила руху на сайті Talessa. Використовуй щоразу, коли додаєш або змінюєш анімацію, появу при прокручуванні, hover чи натискання, перехід між сторінками, сітку кейсів із рухом або обробку prefers-reduced-motion. Доповнює скіли gsap-*.
---

# Рух у Talessa

API GSAP тут не описане: для нього є скіли `gsap-react`, `gsap-core`, `gsap-scrolltrigger`. Тут лише те, як це робиться в цьому проєкті.

## Чим що робимо

| Рух | Інструмент | Тривалість |
|---|---|---|
| Поява при прокручуванні | GSAP + ScrollTrigger | 500–800 мс |
| Мікровзаємодії (hover, focus, натискання, перемикачі) | Tailwind | 150–300 мс |
| Перехід між сторінками | React `ViewTransition` | GSAP його не чіпає |

Наявні анімації (hero головної, слід за курсором, «Про мене» з `ScrollReveal`) зроблені власним кодом. Без прохання їх не переписуй і тривалості в них не підганяй.
## Головне правило: після повернення все видно

Після переходу на іншу сторінку й повернення назад усі блоки мають бути видно. Анімація не може лишати їх прозорими.

У `next.config.ts` увімкнено `cacheComponents`, тому Next.js не знищує сторінку, а ховає її через React `Activity`: DOM і стан лишаються, а ефекти прибираються й запускаються знову. Тому:

- Ніякої прозорості в розмітці, класах чи CSS «до запуску скрипту» (`opacity-0`). Ховає лише GSAP, і відкат контексту `useGSAP` повертає видимість.
- Уже переглянута сторінка вдруге появу не програє (`seen` у прикладі).
- Ховаємо лише те, що нижче екрана: видиме не блимає, без JavaScript видно все.
- Перевіряй щоразу: прогорни до половини, перейди за посиланням, натисни «Назад», переконайся, що прозорих блоків немає.

## Де живе код і "use client"

- Спільне для кількох сторінок: `src/components/`. Лише для однієї: `src/sections/<сторінка>/`.
- `"use client"` стоїть тільки в невеликому файлі, який анімує. `page.tsx`, `layout.tsx` і блоки з даними лишаються серверними: вони передають готову розмітку в клієнтську обгортку як `children`.
- У `src/keystatic/` `"use client"` не ставимо.
- Плагіни реєструємо в тому клієнтському файлі, де вони потрібні.

## Поява при прокручуванні

Спільної обгортки в коді ще немає. Коли вона знадобиться вперше, створи `src/components/Reveal.tsx` з таким вмістом (і далі користуйся нею):

```tsx
"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Адреси, з яких уже переходили далі: після повернення появу не повторюємо. */
const seen = new Set<string>();

/** Елементи з `data-reveal` усередині проявляються під час прокручування. */
export function Reveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const page = window.location.pathname;
      if (seen.has(page)) return;

      gsap.matchMedia().add(
        { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
        (context) => {
          const shift = context.conditions?.reduce ? {} : { y: 32 };
          gsap.utils
            .toArray<HTMLElement>("[data-reveal]", root.current)
            .filter((item) => item.getBoundingClientRect().top > window.innerHeight * 0.85)
            .forEach((item) => {
              const tween = gsap.from(item, {
                ...shift,
                opacity: 0,
                duration: 0.6,
                ease: "power2.out",
                clearProps: "opacity,transform",
                scrollTrigger: { trigger: item, start: "top 85%", once: true },
              });
              // з клавіатури у фокусі блок видно одразу
              item.addEventListener("focusin", () => tween.progress(1), { once: true });
            });
        },
      );

      // ефект може перезапуститися й на тій самій сторінці, тому запам'ятовуємо лише справжній перехід
      return () => {
        if (window.location.pathname !== page) seen.add(page);
      };
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
```

## Сітка кейсів

Кейси — це записи блогу, їхня сітка: `src/sections/blog/PostGrid.tsx` (1 колонка, з 768 px дві, з 1024 px три, `gap-12`, картка до 400 px, клікабельна вся). Нову сітку кейсів не пиши, бери цю.

Якщо сітці потрібна поява: `PostGrid` лишається серверним, `<li>` отримує `data-reveal`, а сторінка обгортає сітку в `<Reveal>`. Картки одного ряду можна пустити з кроком близько 100 мс (`delay`).

## Мікровзаємодії: Tailwind

- Лише класи `transition-*`, `duration-150`…`duration-300`, `hover:`, `focus-visible:`, `active:`. GSAP для hover і натискань не беремо.
- Зсув і масштаб тільки під `motion-safe:` (`motion-safe:hover:-translate-y-1`). Зміна кольору, тіні чи прозорості може лишатися для всіх.
- Усе, що є на hover, є й на `focus-visible`.

## Перехід між сторінками: ViewTransition

Переходу на сайті ще немає. Коли робитимеш, спершу прочитай `node_modules/next/dist/docs/01-app/02-guides/view-transitions.md`.

- `import { ViewTransition } from "react"`; обгортка стоїть у `page.tsx`, не в layout; `default="none"`.
- Шапка й підвал не рухаються (власний `viewTransitionName` без анімації).
- CSS переходу в `src/app/globals.css`.
- GSAP не анімує вихід чи вхід сторінки, не перехоплює кліки по посиланнях і не затримує навігацію.
- Появу `Reveal` не накладай на блок, який сам є учасником переходу.

## Менше руху (prefers-reduced-motion)

Прибираємо зсуви, масштаб, обертання, паралакс, рух за курсором і закріплення. Плавне проявлення й перехід між сторінками лишаються.

| Місце | Як |
|---|---|
| GSAP | `gsap.matchMedia()`, як у `Reveal`: `opacity` лишається, `x`, `y`, `scale`, `rotation`, `pin`, `scrub` прибираються |
| Tailwind | `motion-safe:` для руху, `motion-reduce:animate-none` для крутіння |
| CSS | `@media (prefers-reduced-motion: reduce)` |
| ViewTransition | лишається проявлення; зсув і «перетікання» елементів вимкнути: `::view-transition-group(*) { animation: none; }`, без `translate` у keyframes |
| Canvas, `requestAnimationFrame`, відео | самі не стартують (хук `src/sections/about/useReducedMotion.ts`), кнопка запуску й паузи лишається; чисто декоративне за курсором не вмикається |
| Прокручування зі скрипту | `behavior: "auto"` замість `"smooth"` |
