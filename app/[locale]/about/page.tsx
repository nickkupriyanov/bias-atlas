import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllBiases, getCategorySummaries } from "@/lib/biases";
import {
  getDictionary,
  hasLocale,
  localizedPath,
  type Locale,
} from "@/lib/i18n";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    return {};
  }

  const dictionary = getDictionary(locale);

  return {
    title: dictionary.about.metadataTitle,
    description: dictionary.about.metadataDescription,
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const dictionary = getDictionary(currentLocale);
  const biases = getAllBiases(currentLocale);
  const categories = getCategorySummaries(currentLocale);

  return (
    <main className="flex-1">
      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-atlas-green">
              {dictionary.about.eyebrow}
            </p>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              {dictionary.about.title}
            </h1>
          </div>
          <div className="space-y-6 text-lg leading-8 text-ink-muted">
            {dictionary.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Link
              href={`${localizedPath(currentLocale)}#atlas`}
              className="inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-surface transition-transform hover:-translate-y-0.5"
            >
              {dictionary.about.cta}
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="principles-heading"
        className="border-y border-line/80 bg-surface/72"
      >
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-14 sm:px-6 lg:grid-cols-3">
          <div>
            <h2
              id="principles-heading"
              className="font-serif text-3xl font-semibold tracking-tight text-ink"
            >
              {dictionary.about.principlesTitle}
            </h2>
          </div>
          {dictionary.about.principles.map((principle) => (
            <div
              key={principle.title}
              className="space-y-3 border-l border-line pl-5"
            >
              <h3 className="font-semibold text-ink">{principle.title}</h3>
              <p className="leading-7 text-ink-muted">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="coverage-heading"
        className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6"
      >
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-atlas-blue">
              {dictionary.about.coverageEyebrow}
            </p>
            <h2
              id="coverage-heading"
              className="font-serif text-3xl font-semibold tracking-tight text-ink"
            >
              {dictionary.about.coverageTitle
                .replace("{biases}", String(biases.length))
                .replace("{categories}", String(categories.length))}
            </h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {categories.map((category) => (
            <article
              key={category.name}
              className="border border-line bg-surface p-6"
            >
              <p className="mb-3 text-sm font-semibold text-atlas-blue">
                {dictionary.about.categoryCount.replace(
                  "{count}",
                  String(category.count),
                )}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-ink">
                {category.name}
              </h3>
              <p className="mt-3 leading-7 text-ink-muted">
                {category.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
