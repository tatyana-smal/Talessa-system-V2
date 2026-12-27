import type { Lang } from "./config";

/** Тексти сторінок блогу. Самі записи поки є лише українською. */
export const blogPage: Record<
  Lang,
  { title: string; description: string; empty: string; others: string; tags: string }
> = {
  uk: {
    title: "Блог",
    description: "Про творчість, в’язання, навчання, дизайн, рослини і життя у балансі.",
    empty: "Поки що тут немає записів.",
    others: "Інші записи",
    tags: "Теги",
  },
  en: {
    title: "Blog",
    description: "On creativity, knitting, learning, design, plants and a balanced life.",
    empty: "There are no posts yet.",
    others: "Other posts",
    tags: "Tags",
  },
};
