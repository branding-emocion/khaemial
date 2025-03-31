"use client"; // 👈 Esto hace que el archivo sea un componente cliente
import { useSearchParams } from "next/navigation";
import { ProductCatalogComp } from "./ProductCatalogComp";
import { Category, FilterGroup } from "@/types/filters";
import { type ProductCatalog } from "@/types/product";
import { CategoriaType } from "@/types/product";

interface CategoryFilterProps {
  products: ProductCatalog[];
  categories: Category[];
  filterGroup: FilterGroup[];
}

export default function CategoryFilterClient({
  products,
  categories,
  filterGroup,
}: CategoryFilterProps) {
  const searchParams = useSearchParams();
  const categoryFromUrl = decodeURIComponent(
    searchParams.get("category") || "Todas"
  );

  // Check if the category is "Todas" first
  if (categoryFromUrl.toLowerCase().trim() === "todas") {
    // If it's "Todas", return all products without filtering
    return (
      <ProductCatalogComp
        iProducts={products}
        iCategories={categories}
        iFilterGroup={filterGroup}
        iCategory={categoryFromUrl}
        heroImage=""
      />
    );
  }

  // Otherwise, find the matching category
  const normalizedCategory = categories.find(
    (cat) =>
      cat.name.toLowerCase().trim() === categoryFromUrl.toLowerCase().trim()
  );

  // If a valid category is found, filter products, otherwise show all
  const filteredProducts = normalizedCategory
    ? products.filter((product) => product.category === normalizedCategory.name)
    : products;

  return (
    <ProductCatalogComp
      iProducts={filteredProducts}
      iCategories={categories}
      iFilterGroup={filterGroup}
      iCategory={categoryFromUrl}
      heroImage={normalizedCategory ? normalizedCategory.image || "" : ""}
    />
  );
}
