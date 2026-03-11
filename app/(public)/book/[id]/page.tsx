import BookDetailView from "@/components/features/BookDetailView";
import type { Metadata } from "next";
import { BOOKS } from "@/lib/mock-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const book = BOOKS.find((b) => b.id === Number(id));
  return {
    title: book ? `${book.title} – LibraryMS` : "Book Not Found – LibraryMS",
    description: book?.description,
  };
}

export default async function PublicBookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <BookDetailView bookId={id} isPublic={true} />;
}
