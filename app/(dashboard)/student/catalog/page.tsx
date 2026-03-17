import CatalogView from "@/components/features/CatalogView";

export const metadata = {
  title: "Catalog – Student – LibraryMS",
  description: "Browse and search the library catalog.",
};

export default function StudentCatalogPage() {
  return <CatalogView isPublic={false} />;
}
