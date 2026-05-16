import Link from "next/link";
import { getDictionary, localizedPath, type Locale } from "@/lib/i18n";

export default function LocalizedNotFound() {
  const locale: Locale = "en";
  const dictionary = getDictionary(locale);

  return (
    <main className="flex flex-1 items-center">
      <section className="mx-auto w-full max-w-3xl px-5 py-20 text-center sm:px-6">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-atlas-blue">
          {dictionary.notFound.eyebrow}
        </p>
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          {dictionary.notFound.title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-ink-muted">
          {dictionary.notFound.description}
        </p>
        <Link
          href={`${localizedPath(locale)}#atlas`}
          className="mt-8 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-surface transition-transform hover:-translate-y-0.5"
        >
          {dictionary.notFound.cta}
        </Link>
      </section>
    </main>
  );
}
