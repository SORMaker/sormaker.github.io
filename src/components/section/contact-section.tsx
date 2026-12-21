"use client";

import { Reveal } from "@/components/reveal";
import { DATA } from "@/data/resume";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(DATA.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      <Reveal className="lg:col-span-4">
        <h2 className="font-display text-2xl font-normal tracking-[-0.02em] text-foreground sm:text-3xl">
          Contact
        </h2>
      </Reveal>

      <Reveal delay={0.06} className="flex flex-col gap-7 lg:col-span-8">
        <p className="max-w-2xl font-display text-2xl font-normal leading-snug tracking-[-0.02em] text-foreground sm:text-3xl">
          Looking for internships in embodied AI and VLA. If you&apos;re working on robot learning, I&apos;d love to
          hear from you.
        </p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity duration-200 hover:opacity-90"
          >
            Send an email
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
          >
            {copied ? (
              <>
                <Check className="size-4 text-primary" aria-hidden />
                <span className="text-primary">Copied {DATA.contact.email}</span>
              </>
            ) : (
              <>
                <Copy className="size-4" aria-hidden />
                <span>{DATA.contact.email}</span>
              </>
            )}
          </button>
          <a
            href={DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            GitHub
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
          <a
            href={DATA.contact.orcid}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            ORCID
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden
            />
          </a>
        </div>
      </Reveal>
    </div>
  );
}
