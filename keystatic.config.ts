import { collection, config, fields } from "@keystatic/core";
import { createElement } from "react";
import { publicationField } from "./src/keystatic/publicationField";

// Keystatic сам додає в шлях картинки теку з slug запису, тому {slug} тут не пишемо.
const images = { directory: "public/images/work", publicPath: "/images/work/" };

/** Підказка з жирними форматами: `**WebP**`. Тип Keystatic знає лише рядок, але малює й елементи React. */
const hint = (text: string) =>
  createElement(
    "span",
    null,
    ...text.split("**").map((part, i) => (i % 2 ? createElement("strong", { key: i }, part) : part)),
  ) as unknown as string;

/**
 * Переклад статті. Порожнє поле сайт замінює українським (`src/lib/blog.ts`),
 * тому переклад можна додавати пізніше й частинами.
 */
const translation = (language: string) =>
  fields.object(
    {
      title: fields.text({ label: `Title (${language})` }),
      summary: fields.text({ label: `Short description (${language})`, multiline: true }),
      category: fields.text({ label: `Category (${language})` }),
      tags: fields.array(fields.text({ label: "Tag" }), {
        label: `Tags (${language})`,
        itemLabel: (props) => props.value,
      }),
      coverAlt: fields.text({ label: `Cover image description (${language})` }),
      content: fields.markdoc({ label: `Post text (${language})`, options: { image: images } }),
    },
    { label: `${language} version`, description: "Порожні поля на сайті замінюються українськими." },
  );

// На живому сайті адмінка зберігає прямо в GitHub (гілка main), локально пише у файли проєкту.
// NEXT_PUBLIC_KEYSTATIC_GITHUB=1 вмикає GitHub-режим і локально, наприклад щоб створити GitHub App.
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  storage: useGitHub
    ? { kind: "github", repo: "tatyana-smal/Talessa-system-V2" }
    : { kind: "local" },
  locale: "en-US",
  ui: { brand: { name: "Talessa" } },
  collections: {
    blog: collection({
      label: "Blog",
      path: "content/blog/*/",
      slugField: "slug",
      previewUrl: "/api/preview/start?slug={slug}",
      format: { contentField: "content" },
      // Тип `columns` знає лише поля з простим значенням; `status` показує текст через `toString`
      columns: ["order", "status" as "order"],
      schema: {
        title: fields.text({
          label: "Title",
          description: "Заголовок, який видно на картці та вгорі статті.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Page address (slug)",
          description:
            "Кінець адреси сторінки, наприклад food-delivery-redesign. Тільки малі англійські літери, цифри й дефіси.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9-]+$/,
              message: "Use only small English letters (a-z), numbers and hyphens, without spaces.",
            },
          },
        }),
        status: publicationField({
          label: "Status",
          description:
            "Draft: чернетка, ще пишеться. Published: готова, показується на сайті. Scheduled: запланована на певну дату.",
        }),
        languages: fields.object(
          {
            uk: fields.checkbox({ label: "Ukrainian", defaultValue: true }),
            en: fields.checkbox({ label: "English", defaultValue: true }),
            ru: fields.checkbox({ label: "Russian", defaultValue: true }),
          },
          {
            label: "Show in languages",
            description:
              "У яких версіях сайту є ця стаття. Основні поля українські; переклади в блоках English version і Russian version.",
          },
        ),
        order: fields.integer({
          label: "Order",
          description:
            "Місце статті в списку: 1 стоїть першою. Кожній статті давайте свій номер.",
          validation: { isRequired: true },
        }),
        type: fields.select({
          label: "Type",
          description: "Вид публікації. Показується на картці та в статті.",
          options: [
            { value: "article", label: "Стаття: есе, авторський матеріал" },
            { value: "case-study", label: "Кейс: опис проєкту, виконаної роботи" },
            { value: "note", label: "Нотатка: коротке спостереження, невелика публікація" },
          ],
          defaultValue: "article",
        }),
        year: fields.integer({
          label: "Year",
          description: "Рік, який видно на картці. Якщо порожньо, береться рік із дати публікації.",
        }),
        category: fields.text({
          label: "Category",
          description: "Тема статті, наприклад В’язання.",
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description:
            "Мітки на картці: платформа й індустрія, по одній у рядку, наприклад Mobile або E-commerce.",
          itemLabel: (props) => props.value,
        }),
        summary: fields.text({
          label: "Short description",
          description: "Одне-два речення, які видно на картці.",
          multiline: true,
        }),
        cover: fields.image({
          label: "Cover image",
          description: hint("Картинка на картці. Формат: **WebP**. Картинки, які ви вставляєте в текст статті, теж мають бути **WebP**."),
          ...images,
        }),
        coverAlt: fields.text({
          label: "Cover image description (alt text)",
          description:
            "Опишіть, що на картинці. Цей текст читають скрінрідери; його видно, якщо картинка не завантажилась.",
        }),
        featured: fields.checkbox({
          label: "Featured",
          description: "Поставте галочку, щоб виділити статтю.",
        }),
        seoTitle: fields.text({
          label: "SEO title",
          description: "Заголовок у результатах пошуку, наприклад у Google.",
        }),
        metaDescription: fields.text({
          label: "Meta description",
          description: "Короткий текст під заголовком у результатах пошуку.",
          multiline: true,
        }),
        ogImage: fields.image({
          label: "Sharing image (OG)",
          description: hint("Картинка, яку бачать, коли посиланням діляться в месенджері чи соцмережі. Формат: **JPG** або **PNG**."),
          ...images,
        }),
        content: fields.markdoc({
          label: "Post text",
          description: "Тут пишіть статтю. Можна чергувати текст, заголовки й картинки. Картинки в тексті мають бути у форматі WebP.",
          options: { image: images },
        }),
        en: translation("English"),
        ru: translation("Russian"),
      },
    }),
  },
});
