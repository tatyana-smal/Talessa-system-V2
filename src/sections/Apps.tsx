import Image, { getImageProps } from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { StaticImageData } from "next/image";
import { ArrowLink } from "./ArrowLink";
import appYarn from "@/assets/img/app-yarn.png";
import appHealth from "@/assets/img/app-health.png";
import appPlants from "@/assets/img/app-plants.png";
import cardYarn from "@/assets/img/card-yarn-art.webp";
import cardDevices from "@/assets/img/card-devices.png";
import cardYarnDark from "@/assets/img/card-yarn-art-dark.webp";
import cardDevicesDark from "@/assets/img/card-devices-dark.webp";
import badgeUk from "@/assets/img/badge.png";
import badgeEn from "@/assets/img/badge-en.webp";
import badgeUkDark from "@/assets/img/badge-dark.webp";
import badgeEnDark from "@/assets/img/badge-en-dark.webp";
import { home } from "@/i18n/strings";
import { path } from "@/i18n/config";
import type { Lang } from "@/i18n/config";

/** `href: null` — у застосунку ще немає своєї сторінки. */
interface App {
  key: "yarn" | "health" | "plants";
  image: StaticImageData;
  art: { light: StaticImageData; dark: StaticImageData } | null;
  href: string | null;
}

export const apps: App[] = [
  { key: "yarn", image: appYarn, art: { light: cardYarn, dark: cardYarnDark }, href: "/my-yarn" },
  { key: "health", image: appHealth, art: { light: cardDevices, dark: cardDevicesDark }, href: "/health" },
  { key: "plants", image: appPlants, art: null, href: null },
];

/** Бірка «У розробці»: картинка під мову й тему. Місце задає `className`. */
export function DevBadge({ lang, className, sizes = "173px" }: { lang: Lang; className: string; sizes?: string }) {
  const alt = home[lang].inDevelopment;
  return (
    <>
      <Image src={lang === "uk" ? badgeUk : badgeEn} alt={alt} sizes={sizes} className={`${className} theme-light-only`} />
      <Image src={lang === "uk" ? badgeUkDark : badgeEnDark} alt={alt} sizes={sizes} className={`${className} theme-dark-only`} />
    </>
  );
}

/** Блок «Мої застосунки» зі старого проєкту: картка-заголовок і три картки застосунків. */
export function Apps({ lang }: { lang: Lang }) {
  const t = home[lang];

  return (
    <div className="apps-block">
      <h2 className="apps__heading">{t.myApps}</h2>
      <section className="apps" id="apps">
        <div className="card card--title">
          <h2>{t.myApps}</h2>
          <ArrowLink href={path(lang, "/apps")} label={t.myApps} />
        </div>
        {apps.map((app) => {
          // Фон картки: оптимізована картинка (оригінали важать по 2 МБ)
          const bg = getImageProps({ alt: "", src: app.image, width: 900 }).props.src;
          return (
            <Link
              key={app.key}
              href={path(lang, app.href ?? "/apps")}
              className={`card card--app card--${app.key}`}
              style={{ "--img": `url(${bg})` } as CSSProperties}
            >
              <DevBadge lang={lang} className={`card__badge card__badge--${lang === "uk" ? "uk" : "en"}`} />
              <h2>{t.apps[app.key]}</h2>
              {app.art && (
                <>
                  <Image src={app.art.light} alt="" className="card__art theme-light-only" />
                  <Image src={app.art.dark} alt="" className="card__art theme-dark-only" />
                </>
              )}
            </Link>
          );
        })}
      </section>
    </div>
  );
}
