"use client";

import type { Dictionary } from "@/lib/i18n";

export function SearchInput({
  value,
  onChange,
  dictionary,
}: {
  value: string;
  onChange: (value: string) => void;
  dictionary: Dictionary;
}) {
  return (
    <div className="w-full">
      <label
        htmlFor="bias-search"
        className="mb-2 block text-sm font-semibold text-ink"
      >
        {dictionary.search.label}
      </label>
      <input
        id="bias-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={dictionary.search.placeholder}
        className="h-13 w-full border border-line bg-surface px-4 text-base text-ink shadow-none transition-colors placeholder:text-ink-muted/60 hover:border-atlas-blue/50 focus:border-atlas-blue focus:outline-none"
      />
    </div>
  );
}
