"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { Crumbs } from "@/sections/Crumbs";
import { Footer } from "@/sections/Footer";
import { Header } from "@/sections/Header";
import cat from "@/assets/img/404-cat.webp";
import catDark from "@/assets/img/404-cat-dark.webp";
import { defaultLang, hasLocale, path } from "@/i18n/config";
import { notFoundPage } from "@/i18n/notFoundStrings";
import "./notFound.css";

/**
 * Сторінка 404: «4», кіт замість нуля, «4», пояснення й кнопка на головну.
 * Клієнтська, бо `not-found.tsx` не отримує параметрів, а мову беремо з адреси.
 * Тимчасовий вигляд: макет сторінки ще буде.
 */
export function NotFoundView() {
  const params = useParams<{ lang?: string }>();
  const lang = params.lang && hasLocale(params.lang) ? params.lang : defaultLang;
  const t = notFoundPage[lang];

  return (
    <div className="legal">
      <title>{`${t.crumb} | Talessa`}</title>
      <Header lang={lang} />
      <main className="not-found">
        <Crumbs lang={lang} trail={[{ label: t.crumb }]} className="legal__crumbs not-found__crumbs" />
        <p className="not-found__code font-heading text-ink" aria-label="404" role="img">
          <span aria-hidden="true">4</span>
          <span className="not-found__cat shadow-card">
            <Image src={cat} alt="" className="theme-light-only" sizes="240px" />
            <Image src={catDark} alt="" className="theme-dark-only" sizes="240px" />
          </span>
          <span aria-hidden="true">4</span>
        </p>
        <h1 className="font-heading">{t.title}</h1>
        <p className="max-w-md text-body">{t.text}</p>
        <ButtonLink href={path(lang)} size="lg" className="btn">
          {t.home}
        </ButtonLink>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
