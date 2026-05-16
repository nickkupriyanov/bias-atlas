import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";

export function Hero({
  biasCount,
  categoryCount,
  dictionary,
  locale,
}: {
  biasCount: number;
  categoryCount: number;
  dictionary: Dictionary;
  locale: Locale;
}) {
  const { hero } = dictionary;

  return (
    <section className="overflow-hidden border-b border-line/80 bg-surface/72">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-24">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-atlas-green">
            {hero.eyebrow}
          </p>
          <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-muted sm:text-xl">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#atlas"
              className="inline-flex justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-surface transition-transform hover:-translate-y-0.5"
            >
              {hero.primaryCta}
            </Link>
            <Link
              href={localizedPath(locale, "/about")}
              className="inline-flex justify-center rounded-full border border-line bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-atlas-blue"
            >
              {hero.secondaryCta}
            </Link>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-2 border-y border-line text-sm text-ink-muted">
            <div className="border-r border-line py-4 pr-4">
              <dt className="font-semibold text-ink">{hero.biases}</dt>
              <dd className="mt-1 text-3xl font-semibold text-atlas-blue">
                {biasCount}
              </dd>
            </div>
            <div className="py-4 pl-4">
              <dt className="font-semibold text-ink">{hero.categories}</dt>
              <dd className="mt-1 text-3xl font-semibold text-atlas-green">
                {categoryCount}
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative min-h-[360px]" aria-hidden="true">
          <div className="absolute inset-x-5 top-8 h-px bg-line" />
          <div className="absolute inset-y-8 left-1/2 w-px bg-line" />
          <div className="relative mx-auto max-w-lg border border-line bg-paper p-5 shadow-[0_28px_80px_rgba(29,37,38,0.08)]">
            <div className="grid grid-cols-2 gap-3">
              {hero.visualCards.map(([title, label], index) => (
                <div
                  key={title}
                  className="min-h-28 border border-line bg-surface p-4"
                >
                  <div
                    className={[
                      "mb-6 h-2 w-14",
                      index % 2 === 0 ? "bg-atlas-blue" : "bg-atlas-green",
                    ].join(" ")}
                  />
                  <p className="font-serif text-2xl font-semibold text-ink">
                    {title}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.16em] text-ink-muted">
                    {label}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-8 gap-2">
              {Array.from({ length: 40 }).map((_, index) => (
                <span
                  key={index}
                  className={[
                    "aspect-square rounded-full",
                    index % 4 === 0
                      ? "bg-atlas-blue/70"
                      : index % 4 === 1
                        ? "bg-atlas-green/70"
                        : index % 4 === 2
                          ? "bg-atlas-clay/60"
                          : "bg-line",
                  ].join(" ")}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
