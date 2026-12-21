import BlurFade from "@/components/magicui/blur-fade";
import {
  BlogExplorer,
  type BlogExplorerNote,
} from "@/components/notes/blog-explorer";
import {
  formatDate,
  getAllNotes,
  getSeries,
  getTopLevelNotes,
} from "@/lib/notes";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Study notes on Rust, linear algebra, C pointers and Linux setup.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  const allNotes = getAllNotes();
  const topLevelNotes = getTopLevelNotes();

  const serializedNotes: BlogExplorerNote[] = topLevelNotes.map((note) => ({
    slug: note.slug,
    title: note.title,
    summary: note.summary,
    updated: note.updated,
    formattedDate: formatDate(note.updated),
    childCount: getSeries(note).length - 1,
  }));

  return (
    <main className="flex flex-col gap-10">
      <header className="max-w-2xl space-y-3">
        <BlurFade delay={0.02}>
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            Writing &amp; Notes
          </p>
        </BlurFade>
        <BlurFade delay={0.04}>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Blog
          </h1>
        </BlurFade>
        <BlurFade delay={0.06}>
          <p className="text-base leading-relaxed text-muted-foreground">
            Study notes on systems programming, mathematics, and tooling — mostly
            in Chinese.
          </p>
        </BlurFade>
      </header>

      <BlurFade delay={0.08}>
        <BlogExplorer notes={serializedNotes} totalNotes={allNotes.length} />
      </BlurFade>
    </main>
  );
}
