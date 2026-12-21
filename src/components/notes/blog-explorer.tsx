"use client";

import { DEEPMIND_EASE, Hairline, Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Search, X } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useMemo, useState } from "react";

export type BlogNoteItem = {
  slug: string;
  title: string;
  summary?: string;
  updated: string;
  formattedDate: string;
  childCount: number;
};

type FilterMode = "all" | "series" | "standalone";

export function BlogExplorer({
  notes,
  totalNotes,
}: {
  notes: BlogNoteItem[];
  totalNotes: number;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterMode>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((note) => {
      if (filter === "series" && note.childCount === 0) return false;
      if (filter === "standalone" && note.childCount > 0) return false;
      if (!q) return true;
      return (
        note.title.toLowerCase().includes(q) ||
        (note.summary?.toLowerCase().includes(q) ?? false) ||
        note.slug.toLowerCase().includes(q)
      );
    });
  }, [notes, query, filter]);

  const filters: { id: FilterMode; label: string }[] = [
    { id: "all", label: "All" },
    { id: "series", label: "Series" },
    { id: "standalone", label: "Standalone" },
  ];

  return (
    <main id="top" className="flex flex-col pt-6 sm:pt-12">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-medium text-primary">Writing &amp; Notes</p>
        <h1 className="mt-4 font-display text-4xl font-normal tracking-[-0.03em] text-foreground sm:text-5xl">
          Blog
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {totalNotes} study notes on Rust, linear algebra, C pointers, and Linux tooling — mostly in Chinese.
        </p>
      </Reveal>

      <Hairline className="mt-12 mb-8" />

      {/* Minimal Google Research Filter & Search Bar */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-6 border-b border-border/80">
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={cn(
                  "relative cursor-pointer pb-2.5 text-sm transition-colors duration-200",
                  active ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="blog-tab-underline"
                    transition={{ duration: 0.35, ease: DEEPMIND_EASE }}
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-primary"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter notes..."
            aria-label="Filter notes"
            className="h-10 w-full rounded-full border border-border bg-surface/60 pr-9 pl-10 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors duration-200 focus:border-primary/60 focus:bg-background"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-full p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="size-3.5" aria-hidden />
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center text-sm text-muted-foreground">
          No notes matching &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {filtered.map((note, index) => (
            <li key={note.slug} lang="zh-CN">
              <Reveal delay={0.03 * index}>
                <Link
                  href={`/blog/${note.slug}/`}
                  className="group flex items-start justify-between gap-6 py-7 transition-colors duration-300 hover:bg-surface/55 sm:px-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
                      <time dateTime={note.updated} className="tabular-nums">
                        {note.formattedDate}
                      </time>
                      {note.childCount > 0 && (
                        <>
                          <span className="text-border">·</span>
                          <span className="text-primary">Series ({note.childCount + 1})</span>
                        </>
                      )}
                    </div>
                    <h2 className="mt-2 font-display text-xl font-medium tracking-[-0.015em] text-foreground transition-colors duration-200 group-hover:text-primary">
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
                    className="mt-1 size-5 shrink-0 text-muted-foreground/60 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                  />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
