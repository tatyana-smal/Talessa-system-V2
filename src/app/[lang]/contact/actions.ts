"use server";

import { hasLocale } from "@/i18n/config";
import { contact } from "@/i18n/contactStrings";
import type { ContactState } from "./contactState";

const MAX_MESSAGE = 1000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Серверна функція форми «Написати мені»: лише перевіряє поля. Лист поки не надсилається.
 * Повертає введені значення разом з помилками, щоб поля не очищались.
 */
export async function sendContact(
  _previous: ContactState,
  data: FormData,
): Promise<ContactState> {
  const lang = field(data, "lang");
  const t = contact[hasLocale(lang) ? lang : "uk"];

  const values = {
    name: field(data, "name"),
    email: field(data, "email"),
    topic: field(data, "topic"),
    message: field(data, "message"),
    consent: data.get("consent") === "on",
  };

  // Пастка для ботів: заповнена — відповідаємо як на успіх, але нічого не робимо.
  if (field(data, "reference_code")) {
    return { status: "success", values, errors: {} };
  }

  const errors: ContactState["errors"] = {};
  if (!values.email) errors.email = t.emailEmpty;
  else if (!EMAIL.test(values.email)) errors.email = t.emailInvalid;

  if (!values.message) errors.message = t.messageEmpty;
  else if (Array.from(values.message).length > MAX_MESSAGE) errors.message = t.messageTooLong;

  if (!values.consent) errors.consent = t.needConsent;

  if (errors.email || errors.message || errors.consent) return { status: "error", values, errors };

  // Тут буде надсилання листа (наступний крок).
  return { status: "success", values, errors: {} };
}
