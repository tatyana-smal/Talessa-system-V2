import { notFound } from "next/navigation";
import { Apps } from "@/sections/Apps";
import { Features } from "@/sections/Features";
import { Hero } from "@/sections/Hero";
import { hasLocale } from "@/i18n/config";

/** Шапка й підвал стоять у layout; тут лише блоки головної. */
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <Hero lang={lang} />
      <Apps lang={lang} />
      <Features lang={lang} />
      <span id="about" />
      <span id="contact" />
    </>
  );
}
