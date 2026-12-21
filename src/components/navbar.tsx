"use client";

import { CommandPalette, type NoteSearchItem } from "@/components/command-palette";
import { ModeToggle } from "@/components/mode-toggle";
import { DEEPMIND_EASE } from "@/components/reveal";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/#about", id: "about", label: "About" },
  { href: "/#publications", id: "publications", label: "Research" },
  { href: "/#projects", id: "projects", label: "Projects" },
  { href: "/#honors", id: "honors", label: "Honors" },
  { href: "/blog/", id: "blog", label: "Blog" },
];

export default function Navbar({ notes }: { notes: NoteSearchItem[] }) {
  const pathname = usePathname();
  const isBlog = pathname.startsWith("/blog");
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const ids = ["about", "publications", "projects", "honors", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled
            ? "border-b border-border/70 bg-background/85 backdrop-blur-md"
            : "border-b border-transparent bg-background/75 backdrop-blur-xs",
        )}
      >
        <div className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-6 px-6 sm:px-8">
          <Link
            href="/"
            className="font-display text-[15px] font-medium tracking-[-0.015em] text-foreground transition-colors duration-200 hover:text-primary"
          >
            {DATA.name}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {navLinks.map((item) => {
              const active =
                (item.id === "blog" && isBlog) ||
                (isHome && activeSection === item.id);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1 text-[14px] transition-colors duration-200",
                    active
                      ? "font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ duration: 0.35, ease: DEEPMIND_EASE }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-primary"
                    />
                  )}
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

        {/* Whisper-thin continuous scroll progress hairline */}
        <motion.div
          aria-hidden
          style={{ scaleX, transformOrigin: "left center" }}
          className="h-[1.5px] w-full bg-primary/70"
        />
      </header>

      {/* Subtle top-edge mist so content dissolves gently under the sticky navbar */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-15 z-30 h-6 bg-linear-to-b from-background/80 to-transparent"
      />

      <CommandPalette open={open} onOpenChange={setOpen} notes={notes} />
    </>
  );
}
