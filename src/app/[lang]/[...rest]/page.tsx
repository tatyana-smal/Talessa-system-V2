import { notFound } from "next/navigation";

/**
 * Ловить усі адреси, для яких немає своєї сторінки (поки що, зокрема, `/blog`), щоб вони
 * показували нашу сторінку 404 з `[lang]/not-found.tsx`. Нова сторінка з такою адресою має пріоритет.
 */
// Сторінка нічого не показує, а лише віддає 404, тому миттєву оболонку для неї не перевіряємо
export const instant = false;

export default function UnknownPage() {
  notFound();
}
