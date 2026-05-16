"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { BiasCard } from "@/components/BiasCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { SearchInput } from "@/components/SearchInput";
import type { Dictionary, Locale } from "@/lib/i18n";
import type { Bias, CategorySummary } from "@/lib/types";

type SelectedCategory = string;

export function BiasGrid({
  biases,
  categories,
  dictionary,
  locale,
}: {
  biases: Bias[];
  categories: CategorySummary[];
  dictionary: Dictionary;
  locale: Locale;
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<SelectedCategory>(dictionary.atlas.all);
  const [query, setQuery] = useState("");
  const shouldReduceMotion = useReducedMotion();
  const allLabel = dictionary.atlas.all;

  const normalizedQuery = query.trim().toLowerCase();
  const filteredBiases = useMemo(() => {
    return biases.filter((bias) => {
      const matchesCategory =
        selectedCategory === allLabel || bias.category === selectedCategory;
      const searchableText = [
        bias.title,
        bias.shortDescription,
        bias.longDescription,
        bias.everydayExample,
        bias.workExample,
      ]
        .join(" ")
        .toLowerCase();
      const matchesSearch =
        normalizedQuery.length === 0 ||
        searchableText.includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [allLabel, biases, normalizedQuery, selectedCategory]);

  return (
    <section
      id="atlas"
      aria-labelledby="atlas-heading"
      className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 lg:py-20"
    >
      <div className="mb-8 grid gap-6 lg:grid-cols-[0.78fr_0.22fr] lg:items-end">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-atlas-green">
            {dictionary.atlas.eyebrow}
          </p>
          <h2
            id="atlas-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            {dictionary.atlas.title}
          </h2>
        </div>
        <SearchInput
          value={query}
          onChange={setQuery}
          dictionary={dictionary}
        />
      </div>

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelect={setSelectedCategory}
        totalCount={biases.length}
        dictionary={dictionary}
      />

      <div className="mt-8 flex items-center justify-between border-y border-line py-4 text-sm text-ink-muted">
        <p aria-live="polite">
          {dictionary.atlas.showing}{" "}
          <span className="font-semibold text-ink">{filteredBiases.length}</span>{" "}
          {dictionary.atlas.of} {biases.length} {dictionary.atlas.biases}
        </p>
        {(selectedCategory !== allLabel || query.length > 0) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory(allLabel);
              setQuery("");
            }}
            className="font-semibold text-atlas-blue transition-colors hover:text-ink"
          >
            {dictionary.atlas.clearFilters}
          </button>
        )}
      </div>

      {filteredBiases.length > 0 ? (
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredBiases.map((bias) => (
              <motion.div
                key={bias.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                <BiasCard bias={bias} dictionary={dictionary} locale={locale} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="mt-8 border border-dashed border-atlas-blue/45 bg-surface p-8 text-center">
          <h3 className="font-serif text-2xl font-semibold text-ink">
            {dictionary.atlas.emptyTitle}
          </h3>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-ink-muted">
            {dictionary.atlas.emptyDescription}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory(allLabel);
              setQuery("");
            }}
            className="mt-6 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-surface transition-transform hover:-translate-y-0.5"
          >
            {dictionary.atlas.reset}
          </button>
        </div>
      )}
    </section>
  );
}
