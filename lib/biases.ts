import rawBiases from "@/data/biases.json";
import rawRussianBiases from "@/data/biases.ru.json";
import type { Locale } from "@/lib/i18n";
import type { Bias, CategorySummary } from "@/lib/types";

export const categoriesByLocale: Record<Locale, readonly string[]> = {
  en: [
    "Too much information",
    "Not enough meaning",
    "Need to act fast",
    "What should we remember",
  ],
  ru: [
    "Слишком много информации",
    "Недостаточно смысла",
    "Нужно действовать быстро",
    "Что стоит запомнить",
  ],
};

const categoryDescriptionsByLocale: Record<Locale, Record<string, string>> = {
  en: {
    "Too much information":
      "Attention narrows when the world gives us more signals than we can inspect.",
    "Not enough meaning":
      "The mind fills gaps, builds stories, and turns fragments into explanations.",
    "Need to act fast":
      "Pressure favors quick protection, familiar defaults, and social shortcuts.",
    "What should we remember":
      "Memory keeps summaries, peaks, and recent signals instead of a perfect record.",
  },
  ru: {
    "Слишком много информации":
      "Внимание сужается, когда мир дает больше сигналов, чем мы можем разобрать.",
    "Недостаточно смысла":
      "Ум заполняет пробелы, строит истории и превращает фрагменты в объяснения.",
    "Нужно действовать быстро":
      "Давление поощряет быструю защиту, знакомые варианты и социальные сокращения.",
    "Что стоит запомнить":
      "Память хранит выжимки, пики и недавние сигналы вместо идеальной записи.",
  },
};

const biasesByLocale: Record<Locale, Bias[]> = {
  en: rawBiases as Bias[],
  ru: rawRussianBiases as Bias[],
};

export function getAllBiases(locale: Locale = "en") {
  return biasesByLocale[locale];
}

export function getBiasById(id: string, locale: Locale = "en") {
  return getAllBiases(locale).find((bias) => bias.id === id);
}

export function getRelatedBiases(bias: Bias, locale: Locale = "en") {
  return bias.relatedBiasIds
    .map((id) => getBiasById(id, locale))
    .filter((relatedBias): relatedBias is Bias => Boolean(relatedBias));
}

export function getFeaturedBiases(locale: Locale = "en") {
  const featuredIds = [
    "confirmation-bias",
    "anchoring-effect",
    "loss-aversion",
    "planning-fallacy",
  ];

  return featuredIds
    .map((id) => getBiasById(id, locale))
    .filter((bias): bias is Bias => Boolean(bias));
}

export function getCategorySummaries(locale: Locale = "en"): CategorySummary[] {
  const biases = getAllBiases(locale);

  return categoriesByLocale[locale].map((category) => ({
    name: category,
    description: categoryDescriptionsByLocale[locale][category],
    count: biases.filter((bias) => bias.category === category).length,
  }));
}
