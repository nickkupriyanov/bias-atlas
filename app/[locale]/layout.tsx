import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import {
  getDictionary,
  hasLocale,
  localizedPath,
  locales,
  type Locale,
} from "@/lib/i18n";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    return {};
  }

  const dictionary = getDictionary(locale);

  return {
    title: {
      default: dictionary.metadata.title,
      template: `%s | ${dictionary.metadata.title}`,
    },
    description: dictionary.metadata.description,
    keywords: dictionary.metadata.keywords,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(locale)) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const dictionary = getDictionary(currentLocale);

  return (
    <div lang={currentLocale} className="flex min-h-screen flex-col">
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(currentLocale)}`,
        }}
      />
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/92 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-6">
          <Link
            href={localizedPath(currentLocale)}
            className="font-serif text-xl font-semibold tracking-tight text-ink"
          >
            {dictionary.brand}
          </Link>
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-1 text-sm font-medium text-ink-muted sm:gap-2"
          >
            <Link
              href={`${localizedPath(currentLocale)}#atlas`}
              className="rounded-full px-3 py-2 transition-colors hover:bg-surface hover:text-ink"
            >
              {dictionary.nav.atlas}
            </Link>
            <Link
              href={localizedPath(currentLocale, "/about")}
              className="rounded-full px-3 py-2 transition-colors hover:bg-surface hover:text-ink"
            >
              {dictionary.nav.about}
            </Link>
            <LanguageSwitcher
              locale={currentLocale}
              dictionary={dictionary}
            />
          </nav>
        </div>
      </header>
      {children}
      <footer className="border-t border-line/80 bg-surface/70">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>{dictionary.footer.line1}</p>
          <p>{dictionary.footer.line2}</p>
        </div>
      </footer>
    </div>
  );
}
