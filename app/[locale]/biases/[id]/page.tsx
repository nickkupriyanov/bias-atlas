import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RelatedBiases } from "@/components/RelatedBiases";
import { getAllBiases, getBiasById, getRelatedBiases } from "@/lib/biases";
import {
  getDictionary,
  hasLocale,
  localizedPath,
  locales,
  type Locale,
} from "@/lib/i18n";

type BiasPageProps = {
  params: Promise<{ locale: string; id: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllBiases(locale).map((bias) => ({ locale, id: bias.id })),
  );
}

export async function generateMetadata({
  params,
}: BiasPageProps): Promise<Metadata> {
  const { locale, id } = await params;

  if (!hasLocale(locale)) {
    return {};
  }

  const dictionary = getDictionary(locale);
  const bias = getBiasById(id, locale);

  if (!bias) {
    return {
      title: dictionary.detail.notFoundTitle,
    };
  }

  return {
    title: bias.title,
    description: bias.shortDescription,
  };
}

export default async function BiasDetailPage({ params }: BiasPageProps) {
  const { locale, id } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const dictionary = getDictionary(currentLocale);
  const bias = getBiasById(id, currentLocale);

  if (!bias) {
    notFound();
  }

  const relatedBiases = getRelatedBiases(bias, currentLocale);

  return (
    <main className="flex-1">
      <article className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-6 lg:py-16">
        <Link
          href={`${localizedPath(currentLocale)}#atlas`}
          className="mb-10 inline-flex text-sm font-semibold text-atlas-blue transition-colors hover:text-ink"
        >
          {dictionary.detail.back}
        </Link>

        <header className="border-b border-line pb-10">
          <p className="mb-4 inline-flex border border-line bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-atlas-green">
            {bias.category}
          </p>
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
            {bias.title}
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-8 text-ink-muted">
            {bias.shortDescription}
          </p>
        </header>

        <div className="grid gap-8 py-10">
          <DetailSection title={dictionary.detail.sections.longDescription}>
            {bias.longDescription}
          </DetailSection>
          <DetailSection title={dictionary.detail.sections.everydayExample}>
            {bias.everydayExample}
          </DetailSection>
          <DetailSection title={dictionary.detail.sections.workExample}>
            {bias.workExample}
          </DetailSection>
          <DetailSection title={dictionary.detail.sections.howToNotice}>
            {bias.howToNotice}
          </DetailSection>
          <DetailSection title={dictionary.detail.sections.antidote}>
            {bias.antidote}
          </DetailSection>
        </div>
      </article>
      <RelatedBiases
        biases={relatedBiases}
        dictionary={dictionary}
        locale={currentLocale}
      />
    </main>
  );
}

function DetailSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-4 border-t border-line pt-7 sm:grid-cols-[12rem_1fr]">
      <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink">
        {title}
      </h2>
      <p className="text-lg leading-8 text-ink-muted">{children}</p>
    </section>
  );
}
