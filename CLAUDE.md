@AGENTS.md

# Talessa (сайт-портфоліо)

## Стек

- Next.js (App Router), TypeScript, Tailwind CSS v4.
- Код у `src/` (`src/app/`), стилі й токени в `src/app/globals.css`.
- Тема за замовчуванням світла (системну не враховуємо). Темну вмикає `ThemeSwitch`; вона діє на головній і технічних сторінках (`.page`, `.legal`); на сторінках застосунків темні тільки шапка й підвал. Темні значення токенів у кінці `globals.css`.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel деплоїть кожен пуш), тому перед пушем питай мене.

## Токени

Єдине джерело значень: блок `@theme` у `src/app/globals.css`. Показані в Storybook: `Foundations/Tokens` (`npm run storybook`, порт 6006).

- Кольори: `canvas`, `surface`, `line`, `accent`, `ink`, `ink-muted`, `danger` (`danger` запропонований, на макеті його немає).
- Текст: `text-caption`, `text-body`, `text-lead`, `text-title`, `text-heading`, `text-display`; шрифти `font-heading` (Lora), `font-body` (Inter).
- Радіуси: `rounded-control`, `rounded-card`. Пропорції: `aspect-cover`, `aspect-picture`, `aspect-hero-*`.
- Відступи: тільки 8, 12, 16, 24, 32 px (класи 2, 3, 4, 6, 8). Для великих секцій окремі токени: `max-w-page` (ширина контенту 1440 px) і `mt-section` (96 px між великими секціями).
- Стандартні шкали Tailwind (кольори, розміри тексту, радіуси) скинуто: класи на кшталт `text-white`, `bg-blue-600`, `text-sm` не працюють. Hex і значення в квадратних дужках не використовуємо.

## Компоненти

Лежать у `src/components/`, історія й docs у `<Компонент>.stories.tsx` поруч. Одна історія на компонент з Controls.

- `Button` (`src/components/Button.tsx`): `variant` primary/secondary, `size` md/lg, `disabled` (через `aria-disabled`, кнопка лишається у фокусі) і `disabledReason` (пояснення під кнопкою).
- `FormField` (`src/components/FormField.tsx`): поле з підписом над ним: однорядкове, багаторядкове (`multiline`, `rows`) або випадний список (`options`); `label`, `error`, `errorText`, `hint` (підказка під полем, замість неї при помилці йде текст помилки), `errorPrefix` (прихований префікс помилки для екранних читачів, «Помилка:»; в англійській версії передавати «Error:»), `id` (для посилань зі зведення помилок), `autoComplete`, `disabled`, значення через `defaultValue`/`value`.
- `Navigation` (`src/components/Navigation.tsx`): меню сайту; `items`, `activeHref`, `bar` (завжди видно: перемикачі мови й теми), `action` (кнопка «Написати мені»); до 1024 px згортається в іконку-бургер, відкрите меню лежить поверх контенту, закривається Escape.

- `ButtonLink` (`src/components/ButtonLink.tsx`): посилання у вигляді кнопки, ті самі `variant` і `size`; `current` дає вигляд Focus і `aria-current="page"` (шапка так підсвічує поточну сторінку).
- `Breadcrumbs` (`src/components/Breadcrumbs.tsx`): шлях по сайту, `items` і `label`. На сторінках беремо `src/sections/Crumbs.tsx` (сам додає «Головну»); крихти стоять на кожній сторінці, крім головної.

- `LanguageSwitcher`, `ThemeSwitch` (ставить `data-theme` і вмикає темну тему), `CheckboxField`.
- Стани кнопок і перемикачів (default, focus, pressed, processed, disabled) узято з Figma «UI Kit», світлі й темні. Стани полів форми ще тимчасові.

Блоки сторінок (шапка, hero, картки застосунків, дизайн і блог, підвал, форма, юридичні сторінки) лежать у `src/sections/`. Розмітка й розміри перенесені зі старого проєкту як є: `src/styles/legacy.css` (старий App.css; кольори, шрифти, радіуси й тіні з токенів). Кнопки, перемикачі мови й теми, стрілки й поля форми — компоненти зі Storybook у стані default; `legacy.css` лише задає їм розміри в контексті (через класи-маркери `btn`, `btn--pill`, `nav__cta`, `langsw`, `themesw`). Відстані 10 px округлено до 12 px. `Navigation` лишається в Storybook, але шапка сайту йде за старою розміткою. Зображення: `src/assets/img/`.

Hero головної анімований на всіх ширинах: `src/sections/hero/` (WebGL: кіт дихає, пара, листя, тіні; один набір рухів для обох тем). Текстури в `src/assets/img/hero-anim/`; нерухомі `hero-full*.webp` мають збігатися з першим кадром, тому картинку й текстури змінюй разом. На планшеті й телефоні (до 1100 і до 600 px) рухається сама картинка `hero-full-tablet/-mobile*.webp`, а місце кота на ній задане в `PLACE` (`heroScene.ts`): замінивши ці картинки, порахуй його наново; при `prefers-reduced-motion` анімація не стартує сама.

Сторінки застосунків (`my-yarn`, `health`) стилізовані окремим `src/sections/case.css` (артборд 1920 px, Playfair, золота смужка): це винятки, які не є токенами сайту.

Сторінка «Про мене» (`/about`, `src/app/[lang]/about`, блоки в `src/sections/about/`) зроблена за макетами Figma «Про мене_!» (світлий і темний, файл `QgKG6YuHy9eDZsD4hbR73m`). Її палітра лежить у `globals.css` як `--color-about-*` і діє лише всередині `.about` (шапку й підвал там перефарбовано тими самими токенами); розміри тексту й відступи в `about.css` перенесені з макета. Відео в hero: `public/videos/about-hero.mp4`.

Сторінка 404 (`src/app/[lang]/not-found.tsx`, вигляд у `src/sections/notFound/`) тимчасова, макет ще буде; на неї ведуть усі невідомі адреси через `[...rest]`. Поки «Дизайн» у меню, підвалі й блоці на головній веде на «Про мене», а «Блог» — на ще не створену `/blog` (404).

## Мови

- Адреси з префіксом мови: `/uk/...` і `/en/...` (`src/app/[lang]/`). `src/proxy.ts` перенаправляє адреси без мови за cookie `NEXT_LOCALE` або мовою браузера, інакше українська.
- Тексти лежать у `src/i18n/*Strings.ts` за мовами; посилання в сторінках будуємо через `path(lang, "/...")`. Перемикач мови зберігає вибір у cookie.

Після додавання нового файлу з компонентом перезапусти Storybook (`npm run storybook`), інакше його класи Tailwind можуть не підхопитись.

## Форма заявки

- Сторінка `/contact`, блок форми `src/sections/ContactForm.tsx`, тексти за мовами `src/i18n/contactStrings.ts` (дослівно з таблиці «Тексти форми зворотного зв'язку»).
- Серверна функція (Server Action) `src/app/[lang]/contact/actions.ts`: перевіряє поля, відсікає ботів (honeypot) і надсилає лист через Resend (`resend.emails.send()`, клієнт створюється всередині функції). Лист іде на tatyana.smal@gmail.com, `replyTo` — пошта відвідувача. Будь-який збій (немає ключа, виняток, error від Resend) іде в `console.error` без ключа, форма лишається з введеним і показує текст збою.
- Ключ лежить у змінній `RESEND_API_KEY`: у `.env.local` для dev і в Vercel (Settings, Environment Variables). Після зміни `.env.local` перезапускай `npm run dev`.
- Файли `.env*` не читаємо й не відкриваємо, ключ у код не записуємо (`.env*` у `.gitignore`).

## Правила

- **Хлібні крихти на кожній сторінці.** Кожна сторінка сайту, крім головної, має крихти, зокрема всі нові сторінки. Виняток можливий лише тоді, коли я прямо його вкажу. Роблячи нову сторінку, одразу додай `<Crumbs lang={lang} trail={[…]} />` (`src/sections/Crumbs.tsx`) під шапкою: «Головна» додається сама, далі рівні шляху, останній пункт без `href`. Для нової сторінки з власним оформленням постав крихтам місце (клас у `className`) так, щоб вони читались в обох темах.

## Посилання

- План сайту: `docs/Чернетка плану сайту.md`
