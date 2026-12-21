"use client";

import { DATA } from "@/data/resume";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import Markdown from "react-markdown";

const BIBTEX_MAP: Record<string, string> = {
  "Global Exponential Frequency Estimation for Discrete-time Multi-tone Sinusoidal Signals with an Unknown Bias": `@article{xie2026frequency,
  title={Global Exponential Frequency Estimation for Discrete-time Multi-tone Sinusoidal Signals with an Unknown Bias},
  author={Xie, Zhengyang and Liu, Tao},
  note={Under revision},
  year={2026}
}`,
  "MD-Grasp: Background-Adaptive Grasp Detection for Real-time Robotic Manipulation Using Mamba and Attention Fusion Network": `@inproceedings{liu2025mdgrasp,
  title={MD-Grasp: Background-Adaptive Grasp Detection for Real-time Robotic Manipulation Using Mamba and Attention Fusion Network},
  author={Liu, Futeng and Sun, Diankai and Xie, Zhengyang and Huang, Jiacui and Zhang, Hongtao and Zhao, Mingbo},
  booktitle={Proceedings of the 8th Chinese Conference on Pattern Recognition and Computer Vision (PRCV)},
  pages={62--76},
  year={2025}
}`,
};

export function PublicationsSection() {
  const [copiedTitle, setCopiedTitle] = useState<string | null>(null);

  async function copyBibtex(title: string) {
    const bib = BIBTEX_MAP[title];
    if (!bib) return;
    await navigator.clipboard.writeText(bib);
    setCopiedTitle(title);
    setTimeout(() => setCopiedTitle((prev) => (prev === title ? null : prev)), 2000);
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
            Publications
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Selected Papers
          </h2>
        </div>
        <a
          href={DATA.contact.orcid}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-surface-high"
        >
          ORCID Profile
          <ArrowUpRight className="size-3.5 text-primary" aria-hidden />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {DATA.publications.map((pub) => {
          const isFirstAuthor = pub.authors.trim().startsWith("**Zhengyang Xie**");
          const isCopied = copiedTitle === pub.title;

          return (
            <article
              key={pub.title}
              className="group flex flex-col justify-between gap-5 rounded-3xl border border-border bg-card p-6 transition-all duration-200 hover:border-input hover:shadow-md sm:p-7"
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {pub.year ? (
                    <span className="rounded-full bg-[#E6F4EA] px-2.5 py-0.5 font-mono text-xs font-medium text-[#137333] dark:bg-[#132A1E] dark:text-[#81C995]">
                      PRCV {pub.year}
                    </span>
                  ) : (
                    <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary-soft-foreground">
                      {pub.venue}
                    </span>
                  )}
                  {isFirstAuthor && (
                    <span className="rounded-full bg-surface-high px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                      First Author
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-foreground">
                  {pub.title}
                </h3>

                <div className="text-sm leading-relaxed text-muted-foreground [&_p]:m-0 [&_strong]:font-semibold [&_strong]:text-foreground">
                  <Markdown>{pub.authors}</Markdown>
                </div>

                {pub.year && (
                  <p className="text-xs leading-relaxed text-muted-foreground italic">{pub.venue}</p>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-border/70 pt-4">
                <span className="font-mono text-[11px] text-muted-foreground">
                  {pub.year ? "CONFERENCE PAPER" : "JOURNAL MANUSCRIPT"}
                </span>
                <button
                  type="button"
                  onClick={() => copyBibtex(pub.title)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground transition-colors hover:bg-surface-high"
                >
                  {isCopied ? (
                    <>
                      <Check className="size-3.5 text-[#34A853]" aria-hidden />
                      Copied BibTeX
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5 text-muted-foreground" aria-hidden />
                      BibTeX
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
