import type { Metadata } from "next";
import Link from "next/link";
import { AREAS_SERVED } from "../lib/areas-served";

export const metadata: Metadata = {
  title: "Areas Served | Verdant Studio LA",
  description:
    "Directory sitemap of all service area pages for landscape design and build projects across Los Angeles County.",
};

export default function AreasServedPage() {
  return (
    <main className="px-5 pb-20 pt-10 md:px-10 lg:px-16">
      <section className="mx-auto max-w-6xl rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-7 md:p-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
          Directory Sitemap
        </p>
        <h1 className="mt-3 font-display text-3xl leading-tight md:text-5xl">
          Areas Served
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--muted)] md:text-base">
          Browse all local landing pages for Landscape Designers in Los Angeles
          County and nearby communities.
        </p>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS_SERVED.map((area) => (
            <li key={area.slug}>
              <Link
                href={area.href}
                className="block rounded-xl border border-[var(--line)] bg-[var(--background)] px-4 py-3 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent-strong)]"
              >
                Landscape Designers in {area.cityStateZip}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
