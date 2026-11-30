import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { Crumbs } from "@/sections/Crumbs";
import { Footer } from "@/sections/Footer";
import { Header } from "@/sections/Header";
import { CodeSplit } from "@/sections/about/CodeSplit";
import { HeroVideo } from "@/sections/about/HeroVideo";
import { PathSteps } from "@/sections/about/PathSteps";
import { FocusIcon } from "@/sections/about/icons";
import poster from "@/assets/img/about/hero-poster.png";
import portrait from "@/assets/img/about/portrait.jpg";
import { about } from "@/i18n/aboutStrings";
import { hasLocale, path } from "@/i18n/config";
import { loraAbout } from "@/app/fonts";
import "@/sections/about/about.css";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = about[lang];
  return {
    title: t.title,
    description: t.description,
    alternates: { languages: { uk: "/uk/about", en: "/en/about" } },
  };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = about[lang];
  const posterUrl = getImageProps({ src: poster, alt: "", width: 1920, height: 1080 }).props.src;

  return (
    <div className={`about ${loraAbout.variable}`}>
      <Header lang={lang} />
      <main>
        <section className="about-hero">
          <HeroVideo poster={posterUrl} pauseLabel={t.pauseVideo} playLabel={t.playVideo} />
          <Crumbs lang={lang} trail={[{ label: t.title }]} className="about-hero__crumbs" />
          <div className="about-hero__content">
            <h1>
              {t.heroTitle.map((line) => (
                <span key={line}>{line} </span>
              ))}
              <em>{t.heroAccent}</em>
            </h1>
            <p>{t.heroText}</p>
            <ButtonLink href={path(lang, "#apps")} size="lg" className="about-button">
              {t.projects}
            </ButtonLink>
          </div>
        </section>

        <section className="about-section about-who">
          <Image
            src={portrait}
            alt={t.portraitAlt}
            className="about-who__photo"
            sizes="(max-width: 900px) 100vw, 480px"
          />
          <div className="about-who__text">
            <h2 className="about-h2">{t.whoTitle}</h2>
            <p className="about-who__lead">{t.whoLead}</p>
            <p className="about-who__more">{t.whoText}</p>
          </div>
        </section>

        <PathSteps title={t.pathTitle} steps={t.path} />

        <section className="about-section about-focus">
          <h2 className="about-h2">{t.directionsTitle}</h2>
          <ul>
            {t.directions.map((item) => (
              <li key={item.icon}>
                <FocusIcon name={item.icon} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <CodeSplit t={t.split} />

        <section className="about-section about-strengths">
          <div>
            <h2 className="about-h2">{t.strengthsTitle}</h2>
            <ul>
              {t.strengths.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="about-approach">
            <h2 className="about-h2">{t.approachTitle}</h2>
            <p>
              {t.approach.map((line) => (
                <span key={line}>{line} </span>
              ))}
            </p>
          </div>
        </section>

        <section className="about-section about-cta">
          <h2>{t.ctaTitle}</h2>
          <ButtonLink href={path(lang, "/contact")} size="lg" className="about-button">
            {t.ctaAction}
          </ButtonLink>
        </section>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
