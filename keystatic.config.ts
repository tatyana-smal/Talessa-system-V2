import { collection, config, fields } from "@keystatic/core";
import { publicationField } from "./src/keystatic/publicationField";

// Keystatic сам додає в шлях картинки теку з slug запису, тому {slug} тут не пишемо.
const images = { directory: "public/images/work", publicPath: "/images/work/" };

export default config({
  // Поки що зміни пишуться у файли проєкту на цьому комп'ютері; GitHub підключимо пізніше
  storage: { kind: "local" },
  locale: "en-US",
  ui: { brand: { name: "Talessa" } },
  collections: {
    blog: collection({
      label: "Blog",
      path: "content/blog/*/",
      slugField: "slug",
      entryLayout: "content",
      format: { contentField: "content" },
      // Тип `columns` знає лише поля з простим значенням; `status` показує текст через `toString`
      columns: ["order", "status" as "order"],
      schema: {
        title: fields.text({
          label: "Title",
          description: "The headline shown on the card and at the top of the post.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Page address (slug)",
          description:
            "The end of the page link, for example food-delivery-redesign. Use only small English letters, numbers and hyphens.",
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
            "Draft: still being written. Published: ready to be shown on the site. Scheduled: planned for a date.",
        }),
        order: fields.integer({
          label: "Order",
          description:
            "The position of the post in the list: 1 comes first. Give every post its own number.",
          validation: { isRequired: true },
        }),
        role: fields.text({
          label: "Role",
          description: "Your role, for example UX designer. Shown on the card; leave empty to hide.",
        }),
        year: fields.integer({
          label: "Year",
          description: "The year shown on the card. Leave empty to use the year of the publication date.",
        }),
        category: fields.text({
          label: "Category",
          description: "The topic of the post, for example Knitting.",
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description:
            "Platform and industry labels shown on the card, one per line, for example Mobile or E-commerce.",
          itemLabel: (props) => props.value,
        }),
        summary: fields.text({
          label: "Short description",
          description: "One or two sentences shown on the card.",
          multiline: true,
        }),
        cover: fields.image({
          label: "Cover image",
          description: "The picture shown on the card.",
          ...images,
        }),
        coverAlt: fields.text({
          label: "Cover image description (alt text)",
          description:
            "Describe what is in the picture. It is read aloud by screen readers and shown if the picture does not load.",
        }),
        featured: fields.checkbox({
          label: "Featured",
          description: "Tick to highlight this post.",
        }),
        seoTitle: fields.text({
          label: "SEO title",
          description: "The title shown in search results such as Google.",
        }),
        metaDescription: fields.text({
          label: "Meta description",
          description: "The short text shown under the title in search results.",
          multiline: true,
        }),
        ogImage: fields.image({
          label: "Sharing image (OG)",
          description: "The picture people see when the link is shared in a messenger or social network.",
          ...images,
        }),
        content: fields.markdoc({
          label: "Post text",
          description: "Write the post here. You can mix text, headings and pictures.",
          options: { image: images },
        }),
      },
    }),
  },
});
