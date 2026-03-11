import type { Metadata } from "next";
import CatalogView from "@/components/features/CatalogView";

export const metadata: Metadata = {
  title: "Book Catalog – LibraryMS",
  description: "Browse and search thousands of books. Filter by genre, check availability, and find shelf locations.",
};

export default function PublicCatalogPage() {
  return <CatalogView isPublic={true} />;
}
