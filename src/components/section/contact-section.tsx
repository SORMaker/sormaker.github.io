"use client";

import { Icons } from "@/components/icons";
import { DATA } from "@/data/resume";
import { ArrowUpRight, Check, Clock, Copy, Mail } from "lucide-react";
import { useEffect, useState } from "react";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [shenzhenTime, setShenzhenTime] = useState<string>("");

  useEffect(() => {
    const update = () => {
      setShenzhenTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Shanghai",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  async function copyEmail() {
    await navigator.clipboard.writeText(DATA.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="gemini-aura relative overflow-hidden rounded-[2rem] border border-border p-8 sm:p-12 lg:p-14">
      <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
        <div className="flex max-w-2xl flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3 py-1 font-mono text-xs text-foreground backdrop-blur-md">
              <span className="size-2 rounded-full bg-[#34A853]" aria-hidden />
              Available for Embodied AI &amp; VLA Internships
            </span>
            {shenzhenTime && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/70 px-3 py-1 font-mono text-xs text-muted-foreground tabular-nums backdrop-blur-md">
                <Clock className="size-3.5" aria-hidden />
                Shenzhen · {shenzhenTime} UTC+8
              </span>
            )}
          </div>

          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Let&apos;s build robots that work in the real world.
          </h2>

          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Working on robotic manipulation, VLA policies, or sim-to-real deployment? Reach out directly by email or
            explore my open-source repositories.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
          <a
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-xs transition-opacity hover:opacity-90"
          >
            <Mail className="size-4" aria-hidden />
            Email me
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-background/85 px-4 py-3 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:bg-surface-high"
          >
            {copied ? (
              <>
                <Check className="size-4 text-[#34A853]" aria-hidden />
                Copied!
              </>
            ) : (
              <>
                <Copy className="size-4 text-muted-foreground" aria-hidden />
                {DATA.contact.email}
              </>
            )}
          </button>
          <a
            href={DATA.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/85 px-4 py-3 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:bg-surface-high"
          >
            <Icons.github className="size-4" aria-hidden />
            GitHub
          </a>
          <a
            href={DATA.contact.orcid}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-border bg-background/85 px-4 py-3 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:bg-surface-high"
          >
            ORCID
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}
