"use client";
import SearchBar from "@/components/SearchBar/SearchBarItem";
import { useState } from "react";
import CategoryButtons from "@/components/product/CategoryButtons";
import FilterSidebar from "@/components/product/FilterSidebar";
import { FaList } from "react-icons/fa6";
import { IoGridOutline } from "react-icons/io5";
import ProductGrid from "@/components/product/ProductGrid";
import ProductList from "@/components/product/ProductList";
import { categories, filterCategories, products } from "@/data/data";

export default function PageProductos() {
    
    const [selectedCategory, setSelectedCategory] = useState<string>("all");
    const [selectedFilters, setSelectedFilters] = useState<Record<string, string | null>>({});
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

    const handleFilterChange = (category: string, value: string) => {
        setSelectedFilters((current) => ({
            ...current,
            [category]: current[category] === value ? null : value,
        }))
    }

    const filteredProducts = products.filter((product) => {
        if (
            selectedCategory !== "all" &&
            !product.category
                .toLowerCase()
                .includes(categories.find((c) => c.id === selectedCategory)?.label.toLowerCase() || "")
        ) {
            return false;
        }

        for (const [category, value] of Object.entries(selectedFilters)) {
            if (value) {
                const productValue = product[category]
                if (Array.isArray(productValue)) {
                    if (!productValue.includes(value)) return false;
                } else if (productValue !== value) {
                    return false;
                }
            }
        }

        if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
            return false;
        }

        return true;

    });

    const activeFilters = Object.entries(selectedFilters)
        .filter(([_, value]) => value !== null)
        .map(([category, value]) => ({
            category,
            value,
        }))

    
    return (
        <section className="space-y-6 p-4">
            {/* Search Input */}
            <SearchBar value={searchQuery} onChange={setSearchQuery} />

            {/* Header: Title and Category Buttons */}
            <div className="flex items-center justify-between border-b pb-2">
                <h1 className="text-2xl font-bold">Productos</h1>
                <CategoryButtons 
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onSelectedCategory={setSelectedCategory}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6">
                {/* Filters Sidebar */}
                <FilterSidebar 
                    filterCategories={filterCategories}
                    selectedFilters={selectedFilters}
                    onFilterChange={handleFilterChange}
                />

                {/* Maint Content */}
                <div className="space-y-6">
                    {/* Results Sumary */}
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-semibold ">{filteredProducts.length} Productos encontrados</h2>
                        <div className="flex gap-2">
                            {/* GRID */}
                            <button className="px-2"
                                onClick={() => setViewMode("grid")}
                            >
                                <IoGridOutline
                                    size={20}
                                    className={`text-gray-400 ${
                                        viewMode === "grid" ? "text-azul-dark" : ""
                                    }`}
                                />
                            </button>
                            {/* LINE */}
                            <button className="px-2"
                                onClick={() => setViewMode("list")}
                            >
                                <FaList 
                                    size={20} 
                                    className={`text-gray-400 ${
                                        viewMode === "list" ? "text-azul-dark" : ""
                                    }`}
                                />
                            </button>
                        </div>
                    </div>
                    {/* Filters Selected */}
                    {activeFilters.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {activeFilters.map(({ category, value}) => (
                                <div
                                    key={`{category}-${value}`}
                                    className="cursor-pointer text-xs font-semibold bg-gray-100 rounded-lg px-2 py-1 flex gap-1"
                                    onClick={() => handleFilterChange(category, value as string)}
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
    )
}
