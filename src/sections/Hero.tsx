import { Fragment } from "react";
import { getImageProps } from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import heroDesktop from "@/assets/img/hero-full.webp";
import heroTablet from "@/assets/img/hero-full-tablet.webp";
import heroMobile from "@/assets/img/hero-full-mobile.webp";
import heroDesktopDark from "@/assets/img/hero-full-dark.webp";
import heroTabletDark from "@/assets/img/hero-full-tablet-dark.webp";
import heroMobileDark from "@/assets/img/hero-full-mobile-dark.webp";
import { home } from "@/i18n/strings";
import { path } from "@/i18n/config";
import type { Lang } from "@/i18n/config";
import { HeroAnimation } from "./hero/HeroAnimation";

/** Hero зі старого проєкту: одна картина на розмір екрана, текст поверх, розміри в cqw. На десктопі картина оживає. */
export function Hero({ lang }: { lang: Lang }) {
  const t = home[lang];
  // Світла тема за замовчуванням: її картинка найбільша на першому екрані (LCP), тому вантажиться одразу.
  // Темна лінива: поки тема світла, вона не завантажується
  const pictures = [
    { theme: "theme-light-only", desktop: heroDesktop, tablet: heroTablet, mobile: heroMobile },
    { theme: "theme-dark-only", desktop: heroDesktopDark, tablet: heroTabletDark, mobile: heroMobileDark },
  ].map(({ theme, desktop, tablet, mobile }) => {
    const common = { alt: "", sizes: "100vw" };
    const loading = theme === "theme-light-only" ? ("eager" as const) : ("lazy" as const);
    const first = { ...common, loading, fetchPriority: "high" as const };
    const { srcSet, ...img } = getImageProps({ ...first, src: mobile }).props;
    return {
      theme,
      img,
      mobile: srcSet,
      tablet: getImageProps({ ...common, src: tablet }).props.srcSet,
      desktop: getImageProps({ ...common, src: desktop }).props.srcSet,
    };
  });

  return (
    <section className="hero" id="top">
      {pictures.map((p) => (
        <picture key={p.theme} className={p.theme}>
          <source media="(max-width: 600px)" srcSet={p.mobile} />
          <source media="(max-width: 1100px)" srcSet={p.tablet} />
          <img {...p.img} srcSet={p.desktop} alt="" className="hero__full" />
        </picture>
      ))}
      <HeroAnimation pauseLabel={t.heroPause} playLabel={t.heroPlay} />
      <div className="hero__content">
        <h1>
          {t.heroTitle.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h1>
        <p>{t.heroText}</p>
        <div className="hero__actions">
          <ButtonLink href={path(lang, "/apps")} size="lg" className="btn">
            <span className="only-desktop">{t.exploreApps}</span>
            <span className="only-compact">{t.exploreAppsShort}</span>
          </ButtonLink>
          <ButtonLink
            href={path(lang, "/about")}
            variant="secondary"
            size="lg"
            className="btn btn--outline"
          >
            {t.about}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
