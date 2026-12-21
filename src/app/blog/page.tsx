import BlurFade from "@/components/magicui/blur-fade";
import { formatDate, getTopLevelNotes, hasChildren } from "@/lib/notes";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description: "Study notes on Rust, linear algebra, C pointers and Linux setup.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  const notes = getTopLevelNotes();

  return (
    <main className="flex flex-col gap-12">
      <header className="max-w-2xl space-y-3">
        <BlurFade delay={0.02}>
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            Writing &amp; Notes
          </p>
        </BlurFade>
        <BlurFade delay={0.04}>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Blog
          </h1>
        </BlurFade>
        <BlurFade delay={0.06}>
          <p className="text-base leading-relaxed text-muted-foreground">
            Study notes on systems programming, mathematics, and tooling — mostly in Chinese.
          </p>
        </BlurFade>
      </header>

      <ul className="divide-y divide-border border-y border-border">
        {notes.map((note, index) => (
          <li key={note.slug} lang="zh-CN">
            <BlurFade delay={0.08 + index * 0.04}>
              <Link
                href={`/blog/${note.slug}/`}
                className="group flex items-start justify-between gap-6 px-3 py-6 transition-colors hover:bg-surface/80 sm:px-4 sm:py-7"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <time
                      dateTime={note.updated}
                      className="font-mono text-xs text-muted-foreground"
                    >
                      {formatDate(note.updated)}
                    </time>
                    {hasChildren(note) && (
                      <span className="inline-flex items-center rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-medium text-primary-soft-foreground">
                        Series
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2.5 font-display text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-xl">
                    {note.title}
                  </h2>
                  {note.summary && (
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                      {note.summary}
                    </p>
                  )}
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="mt-1 size-5 shrink-0 text-muted-foreground/60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                />
              </Link>
            </BlurFade>
          </li>
        ))}
      </ul>
    </main>
  );
}
