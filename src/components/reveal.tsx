"use client";

import { cn } from "@/lib/utils";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

export const DEEPMIND_EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 8,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, delay, ease: DEEPMIND_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Continuous scroll-linked micro-depth wrapper: gently glides opacity and vertical
 * offset in sync with scroll position for a seamless, frictionless feel.
 */
export function ScrollStage({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.65"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.45, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [14, 0]);

  return (
    <motion.div ref={ref} style={{ opacity, y }} className={className}>
      {children}
    </motion.div>
  );
}

export function Hairline({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.7, ease: DEEPMIND_EASE }}
      style={{ transformOrigin: "left center" }}
      className={cn("h-px w-full bg-border", className)}
    />
  );
}
