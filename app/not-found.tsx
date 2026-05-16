import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center">
      <section className="mx-auto w-full max-w-3xl px-5 py-20 text-center sm:px-6">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-atlas-blue">
          Missing page
        </p>
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          This part of the atlas is not mapped yet.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-ink-muted">
          The bias page may have moved, or the link points beyond the current
          MVP dataset.
        </p>
        <Link
          href="/#atlas"
          className="mt-8 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-surface transition-transform hover:-translate-y-0.5"
        >
          Return to atlas
        </Link>
      </section>
    </main>
  );
}
