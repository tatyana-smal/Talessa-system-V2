import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/sections/ContactForm";
import { Crumbs } from "@/sections/Crumbs";
import { Footer } from "@/sections/Footer";
import { Header } from "@/sections/Header";
import { CONTACT_EMAIL, LEGAL_ENTITY, POSTAL_ADDRESS } from "@/config";
import { hasLocale } from "@/i18n/config";
import { contact } from "@/i18n/contactStrings";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: contact[lang].title } : {};
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = contact[lang];

  return (
    <div className="legal">
      <Header lang={lang} />
      <main className="legal__main">
        <Crumbs lang={lang} trail={[{ label: t.title }]} className="legal__crumbs" />
        <h1>{t.title}</h1>
        <p className="legal__intro">{t.intro}</p>
        <ContactForm lang={lang} />
        <p className="contact__direct">
          {t.or} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <section className="contact__developer" aria-labelledby="contact-developer">
          <h2 id="contact-developer">{t.developerTitle}</h2>
          <p>
            <strong>Talessa</strong>
            <br />
            {t.developerEntity}: {LEGAL_ENTITY[lang]}
          </p>
          {POSTAL_ADDRESS[lang] && (
            <p>
              {t.developerAddressLabel}: {POSTAL_ADDRESS[lang]}
              <br />
              <span className="contact__note">{t.developerAddressNote}</span>
            </p>
          )}
        </section>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
