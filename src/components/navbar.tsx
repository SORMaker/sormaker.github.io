"use client";

import { Icons } from "@/components/icons";
import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#publications", label: "Publications" },
  { href: "/#projects", label: "Projects" },
  { href: "/#honors", label: "Honors" },
  { href: "/blog/", label: "Blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isBlog = pathname.startsWith("/blog");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-display text-[15px] font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          <span
            aria-hidden
            className="inline-flex size-2 rounded-full bg-primary transition-transform duration-200 group-hover:scale-125"
          />
          <span>{DATA.name}</span>
        </Link>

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

        <div className="flex items-center gap-1">
          <Link
            href="/blog/"
            className={cn(
              "rounded-full px-3 py-1.5 text-sm font-medium transition-colors md:hidden",
              isBlog
                ? "bg-primary-soft text-primary-soft-foreground"
                : "text-muted-foreground hover:bg-surface-high hover:text-foreground",
            )}
          >
            Blog
          </Link>
          <a
            href={DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-high hover:text-foreground"
          >
            <Icons.github className="size-[18px]" />
          </a>
          <a
            href={`mailto:${DATA.contact.email}`}
            aria-label="Email"
            className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-high hover:text-foreground"
          >
            <Icons.email className="size-[18px]" />
          </a>
          <ModeToggle className="size-9 rounded-full text-muted-foreground hover:bg-surface-high hover:text-foreground" />
        </div>
      </div>
    </header>
  );
}
