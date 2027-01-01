import type { Lang } from "./config";

/** Тексти сторінки 404. */
export const notFoundPage: Record<
  Lang,
  { crumb: string; title: string; text: string; home: string; catAlt: string }
> = {
  uk: {
    crumb: "Сторінку не знайдено",
    title: "Тут поки порожньо",
    text: "Такої сторінки ще немає або вона переїхала. Поки котик спить, поверніться на головну.",
    home: "Повернутися на головну",
    catAlt: "Сплячий кіт у в’язаному пледі",
  },
  en: {
    crumb: "Page not found",
    title: "Nothing here yet",
    text: "This page doesn’t exist yet or has moved. While the cat is napping, head back to the home page.",
    home: "Back to the home page",
    catAlt: "A cat asleep in a knitted blanket",
  },
  ru: {
    crumb: "Страница не найдена",
    title: "Здесь пока пусто",
    text: "Такой страницы ещё нет или она переехала. Пока котик спит, вернитесь на главную.",
    home: "Вернуться на главную",
    catAlt: "Спящий кот в вязаном пледе",
  },
};
