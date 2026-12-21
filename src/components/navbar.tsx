"use client";

import { CommandPalette, type NoteSearchItem } from "@/components/command-palette";
import { Icons } from "@/components/icons";
import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/#stack", label: "Stack" },
  { href: "/#publications", label: "Publications" },
  { href: "/#projects", label: "Projects" },
  { href: "/#honors", label: "Honors" },
  { href: "/blog/", label: "Blog" },
];

export default function Navbar({ notes }: { notes: NoteSearchItem[] }) {
  const pathname = usePathname();
  const isBlog = pathname.startsWith("/blog");
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-3 z-40 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex h-14 items-center justify-between gap-3 rounded-full border border-border/80 bg-background/80 px-3.5 shadow-sm backdrop-blur-xl sm:px-4">
          {/* Left: Brand with 4-dot Google-inspired micro-emblem */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 pl-1 font-display text-[15px] font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
          >
            <span
              aria-hidden
              className="grid grid-cols-2 gap-[3px] transition-transform duration-300 group-hover:rotate-90"
            >
              <span className="size-1 rounded-full bg-[#4285F4]" />
              <span className="size-1 rounded-full bg-[#EA4335]" />
              <span className="size-1 rounded-full bg-[#FBBC04]" />
              <span className="size-1 rounded-full bg-[#34A853]" />
            </span>
            <span>{DATA.name}</span>
          </Link>

          {/* Center: Desktop pill links */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => {
              const active = item.href === "/blog/" && isBlog;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary-soft text-primary-soft-foreground"
                      : "text-muted-foreground hover:bg-surface-high hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search pill / icon, GitHub, ModeToggle */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open search command palette"
              className="hidden cursor-pointer items-center gap-2 rounded-full border border-border/80 bg-surface/80 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:bg-surface-high hover:text-foreground sm:inline-flex"
            >
              <Search className="size-3.5" aria-hidden />
              <span>Search</span>
              <kbd className="rounded bg-card px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Search"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-high hover:text-foreground sm:hidden"
            >
              <Search className="size-[18px]" aria-hidden />
            </button>

            <a
              href={DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-high hover:text-foreground"
            >
              <Icons.github className="size-[18px]" />
            </a>

            <ModeToggle className="size-9 rounded-full text-muted-foreground hover:bg-surface-high hover:text-foreground" />
          </div>
        </div>
      </header>

      <CommandPalette open={open} onOpenChange={setOpen} notes={notes} />
    </>
  );
}
