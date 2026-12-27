"use client";

import { useActionState, useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import { Button } from "@/components/Button";
import { CheckboxField } from "@/components/CheckboxField";
import { FormField } from "@/components/FormField";
import { Rich } from "@/components/Rich";
import { contact } from "@/i18n/contactStrings";
import type { Lang } from "@/i18n/config";
import { sendContact } from "@/app/(site)/[lang]/contact/actions";
import { initialContactState } from "@/app/(site)/[lang]/contact/contactState";

/*
 * Форма «Написати мені». Перевірки робить серверна функція sendContact (noValidate, без required).
 * Вона повертає введені значення разом з помилками: React 19 після action скидає некеровані поля,
 * тому значення підставляються назад через defaultValue.
 * Після перевірки функція надсилає лист через Resend; при збої форма лишається з введеним і показує t.failure.
 */
const ID = {
  name: "contact-name",
  email: "contact-email",
  app: "contact-app",
  topic: "contact-topic",
  message: "contact-message",
  consent: "contact-consent",
} as const;

export function ContactForm({ lang }: { lang: Lang }) {
  const t = contact[lang];
  const [state, formAction, pending] = useActionState(sendContact, initialContactState);
  const summary = useRef<HTMLElement>(null);

  const problems = [
    state.errors.email && { id: ID.email, text: state.errors.email },
    state.errors.message && { id: ID.message, text: state.errors.message },
    state.errors.consent && { id: ID.consent, text: state.errors.consent },
  ].filter((problem) => problem !== undefined && problem !== "");
  const failed = state.status === "error" && problems.length > 0;

  // Після натискання кнопки з помилками фокус переходить на зведення.
  useEffect(() => {
    if (failed) summary.current?.focus();
  }, [state, failed]);

  function focusField(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    document.getElementById(id)?.focus();
  }

  const done = state.status === "success";

  return (
    <>
      {/* Контейнер для повідомлень є завжди: текст підставляється після надсилання. */}
      <div role="status" className={done ? "contact__done" : undefined}>
        {done ? t.success : ""}
      </div>

      {!done && (
        <form action={formAction} noValidate className="contact">
          <input type="hidden" name="lang" value={lang} />

          {state.status === "failed" && (
            <p role="alert" className="rounded-card border border-danger p-4 text-danger">
              {t.failure}
            </p>
          )}

          {failed && (
            <section
              ref={summary}
              tabIndex={-1}
              aria-labelledby="contact-summary-title"
              className="flex flex-col gap-2 rounded-card border border-danger p-4"
            >
              <h2 id="contact-summary-title" className="font-heading text-title text-danger">
                {t.summaryTitle}
              </h2>
              <ul className="flex flex-col gap-2">
                {problems.map((problem) => (
                  <li key={problem.id}>
                    <a href={`#${problem.id}`} onClick={(event) => focusField(event, problem.id)}>
                      {problem.text}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <FormField
            id={ID.name}
            label={t.name}
            name="name"
            autoComplete="name"
            defaultValue={state.values.name}
          />
          <FormField
            id={ID.email}
            label={t.email}
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={state.values.email}
            error={Boolean(state.errors.email)}
            errorText={state.errors.email}
            errorPrefix={t.errorPrefix}
          />
          <FormField
            id={ID.app}
            label={t.app}
            name="app"
            options={t.apps}
            defaultValue={state.values.app}
          />
          <FormField
            id={ID.topic}
            label={t.topic}
            name="topic"
            options={t.topics}
            defaultValue={state.values.topic}
          />
          <FormField
            id={ID.message}
            label={t.message}
            name="message"
            multiline
            rows={7}
            defaultValue={state.values.message}
            hint={t.messageHint}
            error={Boolean(state.errors.message)}
            errorText={state.errors.message}
            errorPrefix={t.errorPrefix}
          />

          <div className="flex flex-col gap-2">
            <CheckboxField
              id={ID.consent}
              name="consent"
              defaultChecked={state.values.consent}
              aria-invalid={state.errors.consent ? true : undefined}
              aria-describedby={state.errors.consent ? `${ID.consent}-error` : undefined}
            >
              <Rich text={t.consent} lang={lang} />
            </CheckboxField>
            {state.errors.consent && (
              <p id={`${ID.consent}-error`} className="text-caption text-danger">
                <span className="sr-only">{`${t.errorPrefix} `}</span>
                {state.errors.consent}
              </p>
            )}
          </div>

          {/* Пастка для ботів: поза екраном, без Tab, прихована від скрінрідерів. */}
          <div aria-hidden="true" className="contact__trap">
            <label htmlFor="contact-reference">{t.trapLabel}</label>
            <input
              id="contact-reference"
              name="reference_code"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              defaultValue=""
            />
          </div>

          <div className="flex flex-col items-start gap-2">
            <Button type="submit" size="md" loading={pending}>
              {pending ? t.sending : t.submit}
            </Button>
            <p className="text-caption text-ink-muted">{t.afterSubmit}</p>
          </div>
        </form>
      )}
    </>
  );
}
