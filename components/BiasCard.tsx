import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import type { Bias } from "@/lib/types";

const badgeClasses: Record<string, string> = {
  "Too much information":
    "border-atlas-blue/35 bg-atlas-blue/10 text-atlas-blue",
  "Слишком много информации":
    "border-atlas-blue/35 bg-atlas-blue/10 text-atlas-blue",
  "Not enough meaning": "border-blue-300/45 bg-blue-50 text-blue-700",
  "Недостаточно смысла": "border-blue-300/45 bg-blue-50 text-blue-700",
  "Need to act fast":
    "border-atlas-green/35 bg-atlas-green/10 text-atlas-green",
  "Нужно действовать быстро":
    "border-atlas-green/35 bg-atlas-green/10 text-atlas-green",
  "What should we remember": "border-atlas-clay/35 bg-orange-50 text-atlas-clay",
  "Что стоит запомнить": "border-atlas-clay/35 bg-orange-50 text-atlas-clay",
};

export function BiasCard({
  bias,
  dictionary,
  locale,
  compact = false,
}: {
  bias: Bias;
  dictionary: Dictionary;
  locale: Locale;
  compact?: boolean;
}) {
  return (
    <article
      className={[
        "group flex h-full flex-col justify-between border border-line bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-atlas-blue/45 hover:shadow-[0_20px_50px_rgba(29,37,38,0.08)]",
        compact ? "p-5" : "p-6",
      ].join(" ")}
    >
      <div>
        <span
          className={[
            "inline-flex border px-2.5 py-1 text-xs font-semibold",
            badgeClasses[bias.category] ?? "border-line bg-surface text-ink",
          ].join(" ")}
        >
          {bias.category}
        </span>
        <h3
          className={[
            "font-serif font-semibold leading-tight tracking-tight text-ink",
            compact ? "mt-5 text-2xl" : "mt-6 text-3xl",
          ].join(" ")}
        >
          {bias.title}
        </h3>
        <p className="mt-4 leading-7 text-ink-muted">
          {bias.shortDescription}
        </p>
      </div>
      <Link
        href={localizedPath(locale, `/biases/${bias.id}`)}
        aria-label={dictionary.cards.exploreAria.replace("{title}", bias.title)}
        className="mt-6 inline-flex text-sm font-semibold text-atlas-blue transition-colors group-hover:text-ink"
      >
        {dictionary.cards.explore}{" "}
        <span aria-hidden="true" className="ml-2">-&gt;</span>
      </Link>
    </article>
  );
}
