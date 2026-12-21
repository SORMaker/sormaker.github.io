import { BlogExplorer, type BlogNoteItem } from "@/components/notes/blog-explorer";
import { formatDate, getAllNotes, getSeries, getTopLevelNotes } from "@/lib/notes";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Study notes on Rust, linear algebra, C pointers and Linux setup.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  const allNotes = getAllNotes();
  const topLevelNotes = getTopLevelNotes();

  const serializedNotes: BlogNoteItem[] = topLevelNotes.map((note) => ({
    slug: note.slug,
    title: note.title,
    summary: note.summary,
    updated: note.updated,
    formattedDate: formatDate(note.updated),
    childCount: getSeries(note).length - 1,
  }));

  return <BlogExplorer notes={serializedNotes} totalNotes={allNotes.length} />;
}
