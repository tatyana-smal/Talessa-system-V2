import type { BasicFormField, FormFieldStoredValue } from "@keystatic/core";
import { PublicationInput } from "./PublicationInput";

export const statusOptions = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
  { value: "scheduled", label: "Scheduled" },
] as const;

export type Status = (typeof statusOptions)[number]["value"];

/** `date` — дата публікації (РРРР-ММ-ДД); для `scheduled` обов'язкова. */
export type Publication = { status: Status; date: string | null };

export const DATE_REQUIRED = "Choose a publication date to schedule this post.";

/**
 * Статус і дата публікації — одне поле: Keystatic не дає звичайним полям перевіряти одне одного,
 * а колонка Status у списку записів потребує власного поля. `toString` дає текст для цієї колонки.
 */
function withLabel(value: Publication): Publication {
  const label = statusOptions.find((option) => option.value === value.status)!.label;
  return Object.defineProperty({ ...value }, "toString", { value: () => label });
}

function parse(stored: FormFieldStoredValue): Publication {
  if (stored === undefined) return withLabel({ status: "draft", date: null });
  const { status, date } = stored as { status?: unknown; date?: unknown };
  if (!statusOptions.some((option) => option.value === status)) {
    throw new Error("Status: unknown value");
  }
  // YAML читає дату без лапок як Date
  const text = date instanceof Date ? date.toISOString().slice(0, 10) : date;
  return withLabel({ status: status as Status, date: typeof text === "string" ? text : null });
}

function validate(value: Publication): Publication {
  if (value.status === "scheduled" && !value.date) throw new Error(DATE_REQUIRED);
  return value;
}

export function publicationField({
  label,
  description,
}: {
  label: string;
  description: string;
}): BasicFormField<Publication> {
  return {
    kind: "form",
    label,
    Input: (props) => <PublicationInput label={label} description={description} {...props} />,
    defaultValue: () => withLabel({ status: "draft", date: null }),
    parse,
    serialize: ({ status, date }) => {
      const value: Record<string, string> = { status };
      if (date) value.date = date;
      return { value };
    },
    validate,
    reader: { parse: (stored) => validate(parse(stored)) },
  };
}
