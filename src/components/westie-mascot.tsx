"use client";

/* eslint-disable @next/next/no-img-element */
import { DEEPMIND_EASE } from "@/components/reveal";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const QUIPS = [
  "Coffee Master on duty ☕",
  "woof — need an espresso?",
  "just here for treats 🦴",
];

export function WestieMascot() {
  const [quipIdx, setQuipIdx] = useState<number | null>(null);

  const handleClick = () => {
    setQuipIdx((prev) => (prev === null ? 0 : prev + 1 >= QUIPS.length ? null : prev + 1));
  };

  return (
    <div className="pointer-events-none fixed right-0 bottom-0 z-30 hidden select-none lg:block">
      <div className="relative flex flex-col items-end">
        {/* Quiet floating speech bubble when clicked */}
        <AnimatePresence mode="wait">
          {quipIdx !== null && (
            <motion.div
              key={quipIdx}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.96 }}
              transition={{ duration: 0.24, ease: DEEPMIND_EASE }}
              className="pointer-events-auto mr-5 mb-1.5 rounded-full border border-border bg-card/95 px-3 py-1 font-mono text-[11px] text-foreground shadow-sm backdrop-blur-md"
            >
              {QUIPS[quipIdx]}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Real photorealistic Westie cutout tucked deep into the edge — only a tiny ear/corner peeks out until hovered */}
        <button
          type="button"
          onClick={handleClick}
          aria-label="Westie Coffee Master peeking from the corner — hover to reveal, click to say hi"
          className="pointer-events-auto group relative cursor-pointer pt-4 pl-4 focus-visible:outline-none"
        >
          <img
            src="/westie-cutout.png"
            alt="Westie Coffee Master peeking from the corner"
            draggable={false}
            className="w-[144px] translate-x-[74%] translate-y-[22%] -rotate-12 object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.14)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[6%] group-hover:translate-y-[2%] group-hover:rotate-0 dark:drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)] xl:w-[162px]"
          />
        </button>
      </div>
    </div>
  );
}
