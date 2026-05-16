import { notFound } from "next/navigation";
import { BiasCard } from "@/components/BiasCard";
import { BiasGrid } from "@/components/BiasGrid";
import { Hero } from "@/components/Hero";
import {
  getAllBiases,
  getCategorySummaries,
  getFeaturedBiases,
} from "@/lib/biases";
import { getDictionary, hasLocale, type Locale } from "@/lib/i18n";

type HomeProps = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const dictionary = getDictionary(currentLocale);
  const biases = getAllBiases(currentLocale);
  const categorySummaries = getCategorySummaries(currentLocale);
  const featuredBiases = getFeaturedBiases(currentLocale);

  return (
    <main>
      <Hero
        biasCount={biases.length}
        categoryCount={categorySummaries.length}
        dictionary={dictionary}
        locale={currentLocale}
      />
      <BiasGrid
        biases={biases}
        categories={categorySummaries}
        dictionary={dictionary}
        locale={currentLocale}
      />
      <section
        aria-labelledby="featured-heading"
        className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 lg:py-20"
      >
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-atlas-blue">
            {dictionary.featured.eyebrow}
          </p>
          <h2
            id="featured-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            {dictionary.featured.title}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {featuredBiases.map((bias) => (
            <BiasCard
              key={bias.id}
              bias={bias}
              dictionary={dictionary}
              locale={currentLocale}
              compact
            />
          ))}
        </div>
      </section>
    </main>
  );
}
