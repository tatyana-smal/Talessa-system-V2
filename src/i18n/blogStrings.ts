import type { Lang } from "./config";

/** Назви видів публікації (поле Type в адмінці). */
export const postTypes: Record<Lang, { article: string; "case-study": string; note: string }> = {
  uk: { article: "Стаття", "case-study": "Кейс", note: "Нотатка" },
  en: { article: "Article", "case-study": "Case study", note: "Note" },
  ru: { article: "Статья", "case-study": "Кейс", note: "Заметка" },
};

/** Плашка режиму превʼю (її бачить лише редактор). */
export const previewBanner: Record<Lang, { text: string; exit: string }> = {
  uk: { text: "Режим превʼю: видно чернетки.", exit: "Вийти з превʼю" },
  en: { text: "Preview mode: drafts are visible.", exit: "Exit preview" },
  ru: { text: "Режим превью: видны черновики.", exit: "Выйти из превью" },
};

/** Тексти сторінок блогу. Переклади самих записів вписують в адмінці. */
export const blogPage: Record<
  Lang,
  { title: string; description: string; empty: string; others: string; tags: string; filter: string; allCategories: string }
> = {
  uk: {
    title: "Блог",
    description: "Про творчість, в’язання, навчання, дизайн, рослини і життя у балансі.",
    empty: "Поки що тут немає записів.",
    others: "Інші записи",
    tags: "Теги",
    filter: "Фільтр по категоріям",
    allCategories: "Усі категорії",
  },
  en: {
    title: "Blog",
    description: "On creativity, knitting, learning, design, plants and a balanced life.",
    empty: "There are no posts yet.",
    others: "Other posts",
    tags: "Tags",
    filter: "Filter by category",
    allCategories: "All categories",
  },
  ru: {
    title: "Блог",
    description: "О творчестве, вязании, учёбе, дизайне, растениях и жизни в балансе.",
    empty: "Пока здесь нет записей.",
    others: "Другие записи",
    tags: "Теги",
    filter: "Фильтр по категориям",
    allCategories: "Все категории",
  },
};
