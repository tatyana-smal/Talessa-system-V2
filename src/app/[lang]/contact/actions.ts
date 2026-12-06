"use server";

import { Resend } from "resend";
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
 * Серверна функція форми «Написати мені»: перевіряє поля, відсікає ботів і надсилає лист через Resend.
 * Повертає введені значення разом з помилками чи збоєм, щоб поля не очищались.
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
    app: field(data, "app"),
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

  // Будь-який збій (немає ключа, виняток, error у відповіді Resend) обробляється однаково.
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) throw new Error("RESEND_API_KEY is not set");

    const resend = new Resend(apiKey);
    const visitor = (values.name || values.email).replace(/[\r\n]+/g, " ");
    const { error } = await resend.emails.send({
      from: "Портфоліо <onboarding@resend.dev>",
      to: "tatyana.smal@gmail.com",
      replyTo: values.email,
      subject: `Заявка з сайту від ${visitor}`,
      text:
        `Ім'я: ${values.name}\nПошта: ${values.email}\nЗастосунок: ${values.app}\nТема: ${values.topic}\n\n` +
        `Повідомлення:\n${values.message}`,
    });
    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (error) {
    // Без ключа: у лог потрапляє лише текст помилки.
    console.error("Contact form: email was not sent.", error instanceof Error ? error.message : error);
    return { status: "failed", values, errors: {} };
  }

  return { status: "success", values, errors: {} };
}
