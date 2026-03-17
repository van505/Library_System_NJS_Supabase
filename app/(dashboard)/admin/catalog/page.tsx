import CatalogView from "@/components/features/CatalogView";

export const metadata = {
  title: "Catalog – Admin – LibraryMS",
  description: "Browse and search the library catalog.",
};

export default function AdminCatalogPage() {
  return <CatalogView isPublic={false} />;
}
