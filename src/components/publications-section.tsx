"use client";

import { DATA } from "@/data/resume";
import { copyToClipboard } from "@/lib/utils";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useState } from "react";
import Markdown from "react-markdown";

const BIBTEX_MAP: Record<string, string> = {
  "Exponential Frequency Estimation for Discrete-time Multi-tone Sinusoidal Signals with an Unknown Bias": `@article{xie2026frequency,
  title={Exponential Frequency Estimation for Discrete-time Multi-tone Sinusoidal Signals with an Unknown Bias},
  author={Xie, Zhengyang and Li, Peng and Liu, Tao},
  note={Under revision},
  year={2026}
}`,
  "MD-Grasp: Background-Adaptive Grasp Detection for Real-time Robotic Manipulation Using Mamba and Attention Fusion Network": `@inproceedings{liu2025mdgrasp,
  title={MD-Grasp: Background-Adaptive Grasp Detection for Real-time Robotic Manipulation Using Mamba and Attention Fusion Network},
  author={Liu, Futeng and Sun, Diankai and Xie, Zhengyang and Huang, Jiacui and Zhang, Hongtao and Zhao, Mingbo},
  booktitle={Proceedings of the 8th Chinese Conference on Pattern Recognition and Computer Vision (PRCV)},
  pages={62--76},
  year={2025},
  doi={10.1007/978-981-95-5740-0_5}
}`,
};

export function PublicationsSection() {
  const [copiedTitle, setCopiedTitle] = useState<string | null>(null);

  async function copyBibtex(title: string) {
    const bib = BIBTEX_MAP[title];
    if (!bib) return;
    await copyToClipboard(bib);
    setCopiedTitle(title);
    setTimeout(() => setCopiedTitle((prev) => (prev === title ? null : prev)), 2000);
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="flex flex-col gap-3 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
        <h2 className="font-display text-2xl font-normal tracking-[-0.02em] text-foreground sm:text-[28px]">
          Research
        </h2>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
          Publications and manuscripts in robotic manipulation and signal estimation.
        </p>
        <a
          href={DATA.contact.orcid}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline group inline-flex w-fit items-center gap-1 text-sm font-medium text-primary"
        >
          View on ORCID
          <ArrowUpRight
            className="size-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden
          />
        </a>
      </div>

      <div className="divide-y divide-border border-y border-border lg:col-span-8">
        {DATA.publications.map((pub) => {
          const isCopied = copiedTitle === pub.title;
          return (
            <article
              key={pub.title}
              className="group flex flex-col gap-2.5 py-5 transition-colors duration-300 hover:bg-surface/55 sm:px-4"
            >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {pub.year ? `PRCV ${pub.year}` : pub.venue}
                  </span>
                  <div className="flex items-center gap-4">
                    {"doi" in pub && pub.doi && (
                      <a
                        href={pub.doi}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline inline-flex items-center gap-1 text-xs font-medium text-primary"
                      >
                        DOI
                        <ArrowUpRight className="size-3.5" aria-hidden />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => copyBibtex(pub.title)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground transition-colors duration-200 hover:text-foreground"
                    >
                      {isCopied ? (
                        <>
                          <Check className="size-3.5 text-primary" aria-hidden />
                          <span className="text-primary">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" aria-hidden />
                          <span>BibTeX</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <h3 className="font-display text-lg font-medium leading-snug tracking-[-0.015em] text-foreground sm:text-[19px]">
                  {"doi" in pub && pub.doi ? (
                    <a
                      href={pub.doi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-200 hover:text-primary"
                    >
                      {pub.title}
                    </a>
                  ) : (
                    pub.title
                  )}
                </h3>

                <div className="text-sm leading-relaxed text-muted-foreground [&_p]:m-0 [&_strong]:font-medium [&_strong]:text-foreground">
                  <Markdown>{pub.authors}</Markdown>
                </div>

              {pub.year && (
                <p className="text-sm text-muted-foreground/90 italic">{pub.venue}</p>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
