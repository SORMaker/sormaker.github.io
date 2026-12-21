import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <div className="flex max-w-md flex-col items-center">
        <span className="inline-flex items-center rounded-full bg-primary-soft px-3.5 py-1 font-mono text-xs font-medium text-primary-soft-foreground">
          404
        </span>
        <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-pretty text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <ArrowLeft aria-hidden className="size-4" />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
