import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { Crumbs } from "@/sections/Crumbs";
import { CodeSplit } from "@/sections/about/CodeSplit";
import { HeroVideo } from "@/sections/about/HeroVideo";
import { PathSteps } from "@/sections/about/PathSteps";
import { ScrollReveal } from "@/sections/about/ScrollReveal";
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
    alternates: { languages: { uk: "/uk/about", en: "/en/about", ru: "/ru/about" } },
  };
}

// Привітання й заклик з'являються по словах; пробіли й переноси рядків лишаються між ними
function words(text: string) {
  return text.split(/(\s+)/).map((part, index) =>
    index % 2 ? (
      part
    ) : (
      <span key={index} data-reveal>
        {part}
      </span>
    ),
  );
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = about[lang];
  const posterUrl = getImageProps({ src: poster, alt: "", width: 1920, height: 1080 }).props.src;

  return (
    <>
      <main className={loraAbout.variable}>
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
            <ButtonLink href={path(lang, "/apps")} size="lg" className="about-button">
              {t.projects}
            </ButtonLink>
          </div>
        </section>

        <ScrollReveal pin stagger={50} className="about-section" bodyClassName="about-who">
          <Image
            src={portrait}
            alt={t.portraitAlt}
            className="about-who__photo"
            sizes="(max-width: 900px) 100vw, 480px"
          />
          <div className="about-who__text">
            <h2 className="about-h2">{t.whoTitle}</h2>
            <p className="about-who__lead">{words(t.whoLead)}</p>
            <p className="about-who__more">{words(t.whoText)}</p>
          </div>
        </ScrollReveal>

        <PathSteps title={t.pathTitle} steps={t.path} />

        <ScrollReveal className="about-section about-focus">
          <h2 className="about-h2" data-reveal>
            {t.directionsTitle}
          </h2>
          <ul>
            {t.directions.map((item, index) => (
              <li key={item.icon} data-reveal style={{ transitionDelay: `${index * 120}ms` }}>
                <FocusIcon name={item.icon} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <CodeSplit t={t.split} />

        <ScrollReveal pin stagger={200} className="about-section" bodyClassName="about-strengths">
          <div>
            <h2 className="about-h2">{t.strengthsTitle}</h2>
            <ul>
              {t.strengths.map((item) => (
                <li key={item} data-reveal>
                  {item}
                </li>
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
        </ScrollReveal>

        <ScrollReveal stagger={100} className="about-section about-cta" bodyClassName="about-cta__body">
          <h2>{words(t.ctaTitle)}</h2>
          <div data-reveal>
            <ButtonLink href={path(lang, "/contact")} size="lg" className="about-button">
              {t.ctaAction}
            </ButtonLink>
          </div>
        </ScrollReveal>
      </main>
    </>
  );
}
