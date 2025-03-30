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

  const normalizedCategory: Category | "Todas" =
    categories.find(
      (cat) =>
        cat.name.toLowerCase().trim() === categoryFromUrl.toLowerCase().trim()
    ) || "Todas";
  // console.log(normalizedCategory);
  // Filtrar los productos según la categoría seleccionada
  const filteredProducts =
    normalizedCategory === "Todas"
      ? products
      : products.filter(
          (product) => product.category === normalizedCategory.name
        );

  // Filtrar los productos según la categoría seleccionada

  return (
    <ProductCatalogComp
      iProducts={filteredProducts}
      iCategories={categories}
      iFilterGroup={filterGroup}
      iCategory={categoryFromUrl}
      heroImage={
        typeof normalizedCategory === "string"
          ? ""
          : normalizedCategory.image || ""
      }
    />
  );
}
