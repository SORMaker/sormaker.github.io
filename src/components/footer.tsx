import { DATA } from "@/data/resume";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border/80 bg-surface/50">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-2">
          <span className="font-display font-medium text-foreground">{DATA.name}</span>
          <span aria-hidden className="text-border">
            /
          </span>
          <span>SUSTech · Robot Learning</span>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/blog/" className="transition-colors hover:text-foreground">
            Blog
          </Link>
          <a
            href={DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={DATA.contact.orcid}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            ORCID
          </a>
          <a href={`mailto:${DATA.contact.email}`} className="transition-colors hover:text-foreground">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
