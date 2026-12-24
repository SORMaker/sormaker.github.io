import { DATA } from "@/data/resume";
import { ArrowUp } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:px-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-display font-medium text-foreground">{DATA.name}</span>
          <span aria-hidden className="text-border">
            ·
          </span>
          <span>SUSTech · Robot Learning</span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={DATA.contact.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-foreground"
          >
            CV
          </a>
          <Link href="/blog/" className="link-underline transition-colors hover:text-foreground">
            Blog
          </Link>
          <a
            href={DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={DATA.contact.orcid}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline transition-colors hover:text-foreground"
          >
            ORCID
          </a>
          <a
            href={`mailto:${DATA.contact.email}`}
            className="link-underline transition-colors hover:text-foreground"
          >
            Email
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            Top
            <ArrowUp className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
