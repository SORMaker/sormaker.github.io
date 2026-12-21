"use client";

import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  FolderKanban,
  Home,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type NoteSearchItem = {
  slug: string;
  title: string;
  updated: string;
  parent?: string;
};

type PaletteEntry = {
  id: string;
  group: "Navigation" | "Actions" | "Study Notes";
  label: string;
  subtitle?: string;
  keywords: string;
  icon: React.ComponentType<{ className?: string }>;
  onSelect: () => void;
  external?: boolean;
};

export function CommandPalette({
  open,
  onOpenChange,
  notes,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  notes: NoteSearchItem[];
}) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    onOpenChange(false);
  }, [onOpenChange]);

  const navigate = useCallback(
    (href: string) => {
      close();
      router.push(href);
    },
    [close, router],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          close();
        } else {
          onOpenChange(true);
        }
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        close();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange, close]);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  const entries = useMemo<PaletteEntry[]>(() => {
    const q = query.trim().toLowerCase();

    const navItems: PaletteEntry[] = [
      {
        id: "nav-home",
        group: "Navigation",
        label: "Home",
        subtitle: "Overview & introduction",
        keywords: "home top overview start index",
        icon: Home,
        onSelect: () => navigate("/"),
      },
      {
        id: "nav-stack",
        group: "Navigation",
        label: "Research Stack",
        subtitle: "Embodied AI, VLA & control stack",
        keywords: "research stack skills tools vla robot",
        icon: Layers,
        onSelect: () => navigate("/#stack"),
      },
      {
        id: "nav-publications",
        group: "Navigation",
        label: "Publications",
        subtitle: "Papers & preprints",
        keywords: "publications papers research md-grasp prcv",
        icon: BookOpen,
        onSelect: () => navigate("/#publications"),
      },
      {
        id: "nav-projects",
        group: "Navigation",
        label: "Projects",
        subtitle: "Hardware & robot learning builds",
        keywords: "projects tron vln bicycle laser",
        icon: FolderKanban,
        onSelect: () => navigate("/#projects"),
      },
      {
        id: "nav-honors",
        group: "Navigation",
        label: "Honors",
        subtitle: "Awards & scholarships",
        keywords: "honors awards prizes scholarships",
        icon: Award,
        onSelect: () => navigate("/#honors"),
      },
      {
        id: "nav-blog",
        group: "Navigation",
        label: "Blog",
        subtitle: "Technical study notes",
        keywords: "blog writing notes articles",
        icon: Compass,
        onSelect: () => navigate("/blog/"),
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Contact",
        subtitle: "Reach out for collaborations & internships",
        keywords: "contact email internship connect",
        icon: Mail,
        onSelect: () => navigate("/#contact"),
      },
    ];

    const isDark = resolvedTheme === "dark";
    const actionItems: PaletteEntry[] = [
      {
        id: "act-theme",
        group: "Actions",
        label: "Toggle Light/Dark Theme",
        subtitle: isDark ? "Switch to Light mode" : "Switch to Dark mode",
        keywords: "theme dark light mode appearance toggle",
        icon: isDark ? Sun : Moon,
        onSelect: () => {
          setTheme(isDark ? "light" : "dark");
          close();
        },
      },
      {
        id: "act-email",
        group: "Actions",
        label: copiedEmail ? "Email Copied!" : "Copy Email",
        subtitle: DATA.contact.email,
        keywords: "copy email mail address contact",
        icon: copiedEmail ? Check : Copy,
        onSelect: () => {
          void navigator.clipboard?.writeText(DATA.contact.email);
          setCopiedEmail(true);
          window.setTimeout(() => {
            setCopiedEmail(false);
            close();
          }, 650);
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub",
        subtitle: "github.com/SORMaker",
        keywords: "github code repos open source",
        icon: Code2,
        external: true,
        onSelect: () => {
          window.open(DATA.contact.github, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "act-orcid",
        group: "Actions",
        label: "Open ORCID",
        subtitle: "0009-0009-1679-2392",
        keywords: "orcid academic profile scholar id",
        icon: ExternalLink,
        external: true,
        onSelect: () => {
          window.open(DATA.contact.orcid, "_blank", "noopener,noreferrer");
          close();
        },
      },
    ];

    const matchedNav = q
      ? navItems.filter(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            item.keywords.includes(q) ||
            (item.subtitle?.toLowerCase().includes(q) ?? false),
        )
      : navItems;

    const matchedActions = q
      ? actionItems.filter(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            item.keywords.includes(q) ||
            (item.subtitle?.toLowerCase().includes(q) ?? false),
        )
      : actionItems;

    const matchedNotes: PaletteEntry[] = notes
      .filter((note) => {
        if (!q) return true;
        return (
          note.title.toLowerCase().includes(q) ||
          note.slug.toLowerCase().includes(q)
        );
      })
      .slice(0, 8)
      .map((note) => ({
        id: `note-${note.slug}`,
        group: "Study Notes",
        label: note.title,
        subtitle: `/blog/${note.slug}/`,
        keywords: `${note.title} ${note.slug}`.toLowerCase(),
        icon: FileText,
        onSelect: () => navigate(`/blog/${note.slug}/`),
      }));

    return [...matchedNav, ...matchedActions, ...matchedNotes];
  }, [query, notes, resolvedTheme, setTheme, close, navigate, copiedEmail]);

  const safeActiveIndex =
    entries.length > 0 ? Math.min(activeIndex, entries.length - 1) : 0;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (entries.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % entries.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + entries.length) % entries.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      entries[safeActiveIndex]?.onSelect();
    }
  };

  const groups: Array<{ title: PaletteEntry["group"]; items: Array<{ entry: PaletteEntry; index: number }> }> =
    useMemo(() => {
      const order: PaletteEntry["group"][] = ["Navigation", "Actions", "Study Notes"];
      return order
        .map((group) => ({
          title: group,
          items: entries
            .map((entry, index) => ({ entry, index }))
            .filter(({ entry }) => entry.group === group),
        }))
        .filter((g) => g.items.length > 0);
    }, [entries]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={close}
          className="fixed inset-0 z-50 flex items-start justify-center bg-background/60 px-4 pt-[12vh] backdrop-blur-md sm:pt-[15vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-border/90 bg-card/95 shadow-2xl shadow-foreground/5 backdrop-blur-xl"
          >
            {/* Top Google-inspired subtle accent bar */}
            <div
              aria-hidden
              className="h-[2px] w-full"
              style={{
                background:
                  "linear-gradient(to right, #4285F4, #EA4335, #FBBC04, #34A853)",
              }}
            />

            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-border/80 px-4 py-3.5 sm:px-5">
              <Search className="size-4 shrink-0 text-primary" aria-hidden />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search sections, actions, or study notes..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none sm:text-[15px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveIndex(0);
                  }}
                  aria-label="Clear search"
                  className="inline-flex size-6 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-high hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={close}
                className="hidden cursor-pointer items-center rounded-md border border-border bg-surface px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
              >
                ESC
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[58vh] overflow-y-auto p-2 sm:p-2.5">
              {groups.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <p className="text-sm font-medium text-foreground">
                    No results for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Try searching for publications, projects, Rust, or linear algebra.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {groups.map((group) => (
                    <div key={group.title}>
                      <div className="px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                        {group.title}
                      </div>
                      <ul className="space-y-0.5">
                        {group.items.map(({ entry, index }) => {
                          const Icon = entry.icon;
                          const isActive = index === safeActiveIndex;
                          const TrailIcon = entry.external ? ExternalLink : ArrowRight;
                          return (
                            <li key={entry.id}>
                              <button
                                type="button"
                                onMouseEnter={() => setActiveIndex(index)}
                                onClick={entry.onSelect}
                                className={cn(
                                  "flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors",
                                  isActive
                                    ? "bg-primary-soft text-primary-soft-foreground"
                                    : "text-foreground hover:bg-surface-high",
                                )}
                              >
                                <div className="flex min-w-0 items-center gap-3">
                                  <span
                                    className={cn(
                                      "inline-flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors",
                                      isActive
                                        ? "bg-primary/15 text-primary"
                                        : "bg-surface text-muted-foreground",
                                    )}
                                  >
                                    <Icon className="size-4" />
                                  </span>
                                  <div className="min-w-0">
                                    <div className="truncate text-sm font-medium">
                                      {entry.label}
                                    </div>
                                    {entry.subtitle && (
                                      <div
                                        className={cn(
                                          "truncate text-xs",
                                          isActive
                                            ? "text-primary-soft-foreground/80"
                                            : "text-muted-foreground",
                                        )}
                                      >
                                        {entry.subtitle}
                                      </div>
                                    )}
                                  </div>
                                </div>
                                <TrailIcon
                                  aria-hidden
                                  className={cn(
                                    "size-4 shrink-0 transition-transform",
                                    isActive
                                      ? "translate-x-0 text-primary opacity-100"
                                      : "-translate-x-1 opacity-0",
                                  )}
                                />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Keyboard Hints */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/80 bg-surface/60 px-4 py-2.5 text-[11px] text-muted-foreground sm:px-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px]">
                    ↑↓
                  </kbd>
                  Navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px]">
                    ↵
                  </kbd>
                  Select
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px]">
                    Esc
                  </kbd>
                  Close
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[10px]">
                <kbd className="rounded border border-border bg-card px-1.5 py-0.5">
                  ⌘K
                </kbd>
                <span>to toggle</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
