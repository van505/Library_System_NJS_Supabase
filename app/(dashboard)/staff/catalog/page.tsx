import CatalogView from "@/components/features/CatalogView";

export const metadata = {
  title: "Catalog – Staff – LibraryMS",
  description: "Browse and search the library catalog.",
};

export default function StaffCatalogPage() {
  return <CatalogView isPublic={false} />;
}
