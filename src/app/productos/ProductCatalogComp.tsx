"use client";
import SearchBar from "@/components/SearchBar/SearchBarItem";
import { useState, useEffect } from "react";
import CategoryButtons from "@/components/product/CategoryButtons";
import FilterSidebar from "@/components/product/FilterSidebar";
import { FaList } from "react-icons/fa6";
import { IoGridOutline } from "react-icons/io5";
import ProductGrid from "@/components/product/ProductGrid";
import ProductList from "@/components/product/ProductList";
import { Category, FilterGroup } from "@/types/filters";
import { type ProductCatalog } from "@/types/product";
import { useRouter,useSearchParams } from "next/navigation";

interface ProductCatalogProps {
  iProducts: ProductCatalog[];
  iCategories: Category[];
  iFilterGroup: FilterGroup[];
  iCategory: string;
}

export function ProductCatalogComp({
  iProducts,
  iCategories,
  iCategory,
  iFilterGroup,
}: ProductCatalogProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState<string>(iCategory);
  const [selectedFilters, setSelectedFilters] = useState<
    Record<string, string | null>
  >({});
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    setSelectedCategory(iCategory);
  }, [iCategory]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", encodeURIComponent(category));
    router.push(`/productos?${params.toString()}`, { scroll: false });
  };

  const handleFilterChange = (filterGroup: string, value: string) => {
    setSelectedFilters((current) => ({
      ...current,
      [filterGroup]: current[filterGroup] === value ? null : value,
    }));
  };

  const filteredProducts = iProducts.filter((product) => {
    // Primero comparamos por label, pero para encontrar la categoria usamos el id del selectedCategory
    if (selectedCategory !== "Todas" && product.category !== selectedCategory) {
      return false;
    }

    for (const [filterGroup, value] of Object.entries(selectedFilters)) {
      if (value) {
        const productValue = product[filterGroup as keyof ProductCatalog];
        if (Array.isArray(productValue)) {
          if (!productValue.includes(value)) return false;
        } else if (productValue !== value) {
          return false;
        }
      }
    }

    if (
      searchQuery &&
      !product.name.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    return true;
  });

  const activeFilters = Object.entries(selectedFilters)
    .filter(([_, value]) => value !== null)
    .map(([filterGroup, value]) => ({
      filterGroup,
      value,
    }));

  return (
    <section className="space-y-6 p-4">
      {/* Search Input */}
      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      {/* Header: Title and Category Buttons */}
      <div className="flex items-center justify-between border-b pb-2">
        <h1 className="text-2xl font-bold">Productos</h1>
        <CategoryButtons
          categories={iCategories}
          selectedCategory={selectedCategory}
          onSelectedCategory={handleCategoryChange}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6">
        {/* Filters Sidebar */}
        <FilterSidebar
          filterCategories={iFilterGroup}
          selectedFilters={selectedFilters}
          onFilterChange={handleFilterChange}
        />

        {/* Maint Content */}
        <div className="space-y-6">
          {/* Results Sumary */}
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold ">
              {filteredProducts.length} Productos encontrados
            </h2>
            <div className="flex gap-2">
              {/* GRID */}
              <button className="px-2" onClick={() => setViewMode("grid")}>
                <IoGridOutline
                  size={20}
                  className={` ${
                    viewMode === "grid" ? "text-azul-dark" : "text-gray-400"
                  }`}
                />
              </button>
              {/* LINE */}
              <button className="px-2" onClick={() => setViewMode("list")}>
                <FaList
                  size={20}
                  className={`${
                    viewMode === "list" ? "text-azul-dark" : "text-gray-400"
                  }`}
                />
              </button>
            </div>
          </div>
          {/* Filters Selected */}
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {activeFilters.map(({ filterGroup, value }) => (
                <div
                  key={`{category}-${value}`}
                  className="cursor-pointer text-xs font-semibold bg-gray-100 rounded-lg px-2 py-1 flex gap-1"
                  onClick={() =>
                    handleFilterChange(filterGroup, value as string)
                  }
                >
                  <span className="text-primary">{value}</span>
                  <span className="text-muted-foreground">×</span>
                </div>
              ))}
            </div>
          )}

          {/* Product Grid */}

          {viewMode === "grid" ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <ProductList products={filteredProducts} />
          )}
        </div>
      </div>
    </section>
  );
}
