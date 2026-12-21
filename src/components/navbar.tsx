"use client";

import { CommandPalette, type NoteSearchItem } from "@/components/command-palette";
import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#publications", label: "Research" },
  { href: "/#projects", label: "Projects" },
  { href: "/#honors", label: "Honors" },
  { href: "/blog/", label: "Blog" },
];

export default function Navbar({ notes }: { notes: NoteSearchItem[] }) {
  const pathname = usePathname();
  const isBlog = pathname.startsWith("/blog");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled
            ? "border-b border-border/80 bg-background/85 backdrop-blur-md"
            : "border-b border-transparent bg-background/70 backdrop-blur-xs",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 sm:px-8">
          <Link
            href="/"
            className="font-display text-[15px] font-medium tracking-[-0.015em] text-foreground transition-colors duration-200 hover:text-primary"
          >
            {DATA.name}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {navLinks.map((item) => {
              const active = item.href === "/blog/" && isBlog;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "link-underline text-[14px] transition-colors duration-200",
                    active
                      ? "font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1">
            <Link
              href="/blog/"
              className={cn(
                "px-2.5 py-1.5 text-sm transition-colors md:hidden",
                isBlog ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              Blog
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Search site and notes"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors duration-200 hover:bg-surface-high hover:text-foreground"
            >
              <Search className="size-[17px]" aria-hidden />
            </button>
            <ModeToggle className="size-9 rounded-full text-muted-foreground transition-colors duration-200 hover:bg-surface-high hover:text-foreground" />
          </div>
        </div>
      </header>

      <CommandPalette open={open} onOpenChange={setOpen} notes={notes} />
    </>
  );
}
