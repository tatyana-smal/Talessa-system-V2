import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Breadcrumbs } from "./Breadcrumbs";

const trail = [
  { label: "Головна", href: "/uk" },
  { label: "Застосунки", href: "/uk#apps" },
  { label: "Моя колекція пряжі" },
];

const meta = {
  title: "Components/Breadcrumbs",
  component: Breadcrumbs,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
«Хлібні крихти»: шлях від головної до поточної сторінки.

**Правило сайту:** крихти стоять на кожній сторінці, крім головної, зокрема на всіх нових. Виняток — лише коли власниця сайту прямо його вкаже.

### Параметри
- \`items\`: пункти по порядку, \`{ label, href? }\`. Останній пункт — поточна сторінка (посилання не потрібне).
- \`label\`: підпис навігації для екранних читачів («Шлях по сайту»), обов'язковий.
- \`className\`: місце на сторінці (відступи, позиція); за замовчуванням порожньо.

### Варіанти і стани
- Попередній пункт: підкреслене посилання; при наведенні колір \`ink\`, фокус із клавіатури дає контур.
- Поточна сторінка: звичайний текст без посилання, \`aria-current="page"\`.
- Пункт без \`href\` посередині шляху показується звичайним текстом.
- Довгий шлях переноситься на наступний рядок.

### Токени
\`ink\`, \`ink-muted\`, \`font-body\`, \`text-body\`, відступ 8 px. Усередині темних блоків перевизначають \`ink\` та \`ink-muted\` для цієї ділянки.

### Коли використовувати
На внутрішніх сторінках, щоб показати, де відвідувач, і дати шлях назад. На головній не потрібні. Для переходів між розділами однієї сторінки бери зміст або меню.

### Як брати в код
\`\`\`tsx
import { Crumbs } from "@/sections/Crumbs";

<Crumbs lang={lang} trail={[{ label: "Про мене" }]} />
\`\`\`
\`Crumbs\` сам додає «Головну»; компонент \`Breadcrumbs\` бери напряму, коли шлях зовсім інший.
`,
      },
    },
  },
  argTypes: {
    items: { control: "object" },
    label: { control: "text" },
  },
  args: { items: trail, label: "Шлях по сайту" },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
