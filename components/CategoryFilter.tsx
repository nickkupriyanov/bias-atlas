"use client";

import type { Dictionary } from "@/lib/i18n";
import type { CategorySummary } from "@/lib/types";

type SelectedCategory = string;

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelect,
  totalCount,
  dictionary,
}: {
  categories: CategorySummary[];
  selectedCategory: SelectedCategory;
  onSelect: (category: SelectedCategory) => void;
  totalCount: number;
  dictionary: Dictionary;
}) {
  const allLabel = dictionary.atlas.all;

  return (
    <div
      aria-label={dictionary.atlas.filterLabel}
      className="grid gap-3 md:grid-cols-5"
    >
      <FilterButton
        label={allLabel}
        description={dictionary.atlas.allDescription}
        count={totalCount}
        active={selectedCategory === allLabel}
        onClick={() => onSelect(allLabel)}
        ariaLabel={dictionary.atlas.showAllAria}
      />
      {categories.map((category) => (
        <FilterButton
          key={category.name}
          label={category.name}
          description={category.description}
          count={category.count}
          active={selectedCategory === category.name}
          onClick={() => onSelect(category.name)}
          ariaLabel={dictionary.atlas.filterByAria.replace(
            "{category}",
            category.name,
          )}
        />
      ))}
    </div>
  );
}

function FilterButton({
  label,
  description,
  count,
  active,
  onClick,
  ariaLabel,
}: {
  label: string;
  description: string;
  count: number;
  active: boolean;
  onClick: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-pressed={active}
      onClick={onClick}
      className={[
        "min-h-40 border p-4 text-left transition-all duration-200",
        active
          ? "border-atlas-blue bg-ink text-surface shadow-[0_18px_45px_rgba(29,37,38,0.12)]"
          : "border-line bg-surface text-ink hover:-translate-y-0.5 hover:border-atlas-blue/45",
      ].join(" ")}
    >
      <span
        className={[
          "mb-4 inline-flex border px-2 py-1 text-xs font-semibold",
          active
            ? "border-surface/25 text-surface"
            : "border-line text-atlas-blue",
        ].join(" ")}
      >
        {count}
      </span>
      <span className="block font-serif text-xl font-semibold leading-tight">
        {label}
      </span>
      <span
        className={[
          "mt-3 block text-sm leading-6",
          active ? "text-surface/72" : "text-ink-muted",
        ].join(" ")}
      >
        {description}
      </span>
    </button>
  );
}
