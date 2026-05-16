import { BiasCard } from "@/components/BiasCard";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { Bias } from "@/lib/types";

export function RelatedBiases({
  biases,
  dictionary,
  locale,
}: {
  biases: Bias[];
  dictionary: Dictionary;
  locale: Locale;
}) {
  if (biases.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="related-heading"
      className="border-t border-line bg-surface/72"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-atlas-green">
            {dictionary.detail.relatedEyebrow}
          </p>
          <h2
            id="related-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-ink"
          >
            {dictionary.detail.relatedTitle}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {biases.map((bias) => (
            <BiasCard
              key={bias.id}
              bias={bias}
              dictionary={dictionary}
              locale={locale}
              compact
            />
          ))}
        </div>
      </div>
    </section>
  );
}
