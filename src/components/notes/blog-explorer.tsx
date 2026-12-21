"use client";

import { cn } from "@/lib/utils";
import { ArrowUpRight, BookOpen, Layers, Search, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

export type BlogExplorerNote = {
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
  notes: BlogExplorerNote[];
  totalNotes: number;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterMode>("all");

  const counts = useMemo(() => {
    const series = notes.filter((n) => n.childCount > 0).length;
    return {
      all: notes.length,
      series,
      standalone: notes.length - series,
    };
  }, [notes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notes.filter((note) => {
      if (filter === "series" && note.childCount === 0) return false;
      if (filter === "standalone" && note.childCount > 0) return false;
      if (!q) return true;
      return (
        note.title.toLowerCase().includes(q) ||
        note.slug.toLowerCase().includes(q) ||
        (note.summary?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [notes, query, filter]);

  const filterPills: { id: FilterMode; label: string; count: number }[] = [
    { id: "all", label: "All", count: counts.all },
    { id: "series", label: "Series", count: counts.series },
    { id: "standalone", label: "Standalone", count: counts.standalone },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Search & Filter Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-md">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes..."
            aria-label="Search notes"
            className="h-11 w-full rounded-full border border-border/90 bg-card pr-10 pl-11 text-sm text-foreground shadow-xs transition-all placeholder:text-muted-foreground focus:border-primary/60 focus:ring-4 focus:ring-primary/10 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 inline-flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-high hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {filterPills.map((pill) => {
            const active = filter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setFilter(pill.id)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary-soft text-primary-soft-foreground"
                    : "border border-border/80 bg-card text-muted-foreground hover:bg-surface-high hover:text-foreground",
                )}
              >
                <span>{pill.label}</span>
                <span
                  className={cn(
                    "font-mono text-xs",
                    active
                      ? "text-primary-soft-foreground/80"
                      : "text-muted-foreground/70",
                  )}
                >
                  {pill.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Meta Count */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <BookOpen className="size-3.5 text-primary" aria-hidden />
          Showing {filtered.length} of {notes.length} topics ({totalNotes} total notes)
        </span>
        {(query || filter !== "all") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
            className="cursor-pointer font-medium text-primary hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Editorial Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-surface/50 px-6 py-16 text-center">
          <p className="font-display text-base font-semibold text-foreground">
            No matching notes found
          </p>
          <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
            Try a different keyword or switch back to all notes.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
            className="mt-5 cursor-pointer rounded-full bg-primary-soft px-4 py-2 text-sm font-medium text-primary-soft-foreground transition-colors hover:bg-primary/15"
          >
            Show all notes
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {filtered.map((note) => {
            const isSeries = note.childCount > 0;
            const seriesTotal = note.childCount + 1;
            return (
              <li key={note.slug} lang="zh-CN" className="flex">
                <Link
                  href={`/blog/${note.slug}/`}
                  className="group flex w-full flex-col justify-between rounded-2xl border border-border/80 bg-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <time
                          dateTime={note.updated}
                          className="font-mono text-xs text-muted-foreground"
                        >
                          {note.formattedDate}
                        </time>
                        {isSeries && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-medium text-primary-soft-foreground">
                            <Layers className="size-3" aria-hidden />
                            Series · {seriesTotal} notes
                          </span>
                        )}
                      </div>
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 shrink-0 text-muted-foreground/60 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                      />
                    </div>

                    <h2 className="mt-3.5 font-display text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-xl">
                      {note.title}
                    </h2>

                    {note.summary && (
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {note.summary}
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
