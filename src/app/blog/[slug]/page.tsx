import "katex/dist/katex.min.css";
import BlurFade from "@/components/magicui/blur-fade";
import NoteBody from "@/components/notes/note-body";
import {
  formatDate,
  getAllNotes,
  getAncestors,
  getNote,
  getSeries,
  getTopLevelNotes,
  sourceUrl,
  type Note,
} from "@/lib/notes";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllNotes().map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = getNote((await params).slug);
  if (!note) return {};
  const root = getAncestors(note)[0];
  return {
    title: note.title,
    description: note.summary ?? (root ? `${root.title} · ${note.title}` : note.title),
    alternates: { canonical: `/blog/${note.slug}/` },
    openGraph: { type: "article", modifiedTime: note.updated, images: "/og.png" },
  };
}

const href = (note: Note) => `/blog/${note.slug}/`;

export default async function NotePage({ params }: Props) {
  const note = getNote((await params).slug);
  if (!note) notFound();

  const ancestors = getAncestors(note);
  const root = ancestors[0] ?? note;
  const series = getSeries(root);
  // Inside a series, previous/next follow the series order; otherwise they
  // move between top-level notes.
  const sequence = series.length > 1 ? series.map((item) => item.note) : getTopLevelNotes();
  const index = sequence.indexOf(note);
  const previous = sequence[index - 1];
  const next = sequence[index + 1];
  const crumbs = [
    { title: "Blog", href: "/blog/" },
    ...ancestors.map((ancestor) => ({ title: ancestor.title, href: href(ancestor) })),
  ];

  return (
    <main className="mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-10">
      <header className="space-y-5 border-b border-border pb-8">
        <BlurFade delay={0.02}>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted-foreground"
          >
            {crumbs.map((crumb) => (
              <span key={crumb.href} className="contents">
                <Link
                  href={crumb.href}
                  className="max-w-full truncate transition-colors hover:text-primary"
                >
                  {crumb.title}
                </Link>
                <ChevronRight aria-hidden className="size-3.5 shrink-0 text-muted-foreground/60" />
              </span>
            ))}
            <span aria-current="page" className="max-w-full truncate font-medium text-foreground">
              {note.title}
            </span>
          </nav>
        </BlurFade>
        <BlurFade delay={0.04}>
          <div className="space-y-3">
            <p className="font-mono text-xs text-muted-foreground">
              Updated <time dateTime={note.updated}>{formatDate(note.updated)}</time>
            </p>
            <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-balance text-foreground sm:text-4xl">
              {note.title}
            </h1>
            {note.summary && (
              <p className="text-base leading-relaxed text-muted-foreground">{note.summary}</p>
            )}
          </div>
        </BlurFade>
        {series.length > 1 && note !== root && (
          <BlurFade delay={0.06}>
            <details className="w-fit max-w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm">
              <summary className="cursor-pointer select-none font-medium text-foreground transition-colors hover:text-primary">
                {root.title}
              </summary>
              <ol className="mt-3 flex flex-col gap-1 border-l border-border pl-3.5">
                {series.slice(1).map(({ note: item, depth }) => (
                  <li key={item.slug} style={{ paddingInlineStart: `${(depth - 1) * 0.9}rem` }}>
                    {item === note ? (
                      <span aria-current="page" className="block py-1 font-medium text-primary">
                        {item.title}
                      </span>
                    ) : (
                      <Link
                        href={href(item)}
                        className="block py-1 text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item.title}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </details>
          </BlurFade>
        )}
      </header>

      <article lang="zh-CN" className="note-prose prose max-w-none min-w-0 text-pretty leading-relaxed dark:prose-invert">
        <NoteBody markdown={note.body} />
      </article>

      <footer className="space-y-6 border-t border-border pt-6">
        <a
          href={sourceUrl(note)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          Source on GitHub ↗
        </a>
        {(previous || next) && (
          <nav
            aria-label="Previous and next notes"
            className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2"
          >
            <div>
              {previous && (
                <Link
                  href={href(previous)}
                  rel="prev"
                  className="group flex h-full items-start gap-3 rounded-2xl border border-border bg-card p-4 text-muted-foreground transition-colors hover:border-input hover:bg-surface/70"
                >
                  <ArrowLeft
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 transition-transform group-hover:-translate-x-0.5 group-hover:text-primary"
                  />
                  <span className="min-w-0">
                    <span className="block font-mono text-xs text-muted-foreground">Previous</span>
                    <span className="mt-1 block font-display font-medium text-foreground transition-colors group-hover:text-primary">
                      {previous.title}
                    </span>
                  </span>
                </Link>
              )}
            </div>
            <div>
              {next && (
                <Link
                  href={href(next)}
                  rel="next"
                  className="group flex h-full items-start justify-end gap-3 rounded-2xl border border-border bg-card p-4 text-right text-muted-foreground transition-colors hover:border-input hover:bg-surface/70"
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-xs text-muted-foreground">Next</span>
                    <span className="mt-1 block font-display font-medium text-foreground transition-colors group-hover:text-primary">
                      {next.title}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                  />
                </Link>
              )}
            </div>
          </nav>
        )}
      </footer>
    </main>
  );
}
