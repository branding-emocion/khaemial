"use client";
import SearchBar from "@/components/SearchBar/SearchBarItem";
import { useState, useEffect } from "react";
import CategoryButtons from "@/components/product/CategoryButtons";
import FilterSidebar from "@/components/product/FilterSidebar";
import { FaList, FaFilter } from "react-icons/fa6";
import {
  IoGridOutline,
  IoSearchOutline,
  IoOptionsOutline,
  IoClose,
} from "react-icons/io5";
import ProductGrid from "@/components/product/ProductGrid";
import ProductList from "@/components/product/ProductList";
import { Category, FilterGroup } from "@/types/filters";
import { type ProductCatalog } from "@/types/product";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";

interface ProductCatalogProps {
  iProducts: ProductCatalog[];
  iCategories: Category[];
  iFilterGroup: FilterGroup[];
  iCategory: string;
  heroImage?: string; // Imagen para el banner hero
}

export function ProductCatalogComp({
  iProducts,
  iCategories,
  iCategory,
  iFilterGroup,
  heroImage = "/products_header.jpg", // Imagen por defecto (deberás tener esta imagen en tu carpeta public)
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

  const clearAllFilters = () => {
    setSelectedFilters({});
    setSearchQuery("");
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-12 px-4 sm:px-8 max-w-8xl mx-auto">
      {/* Hero Banner with Image and Gradient Overlay */}
      <motion.div
        className="rounded-2xl mb-6 overflow-hidden relative flex items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ height: "300px" }}
      >
        {/* Imagen de fondo */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src={heroImage}
            alt="Productos químicos Khemia Industrial"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Overlay con gradiente para asegurar la legibilidad del texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-azul/85 to-azul-dark/85"></div>

        {/* Elementos decorativos */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full mix-blend-overlay -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full mix-blend-overlay translate-y-1/4 -translate-x-1/4"></div>

        {/* Patrón decorativo */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'url(\'data:image/svg+xml,%3Csvg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%23FFFFFF" fill-opacity="1" fill-rule="evenodd"%3E%3Ccircle cx="10" cy="10" r="1"%3E%3C/circle%3E%3C/g%3E%3C/svg%3E\')',
            backgroundSize: "24px 24px",
          }}
        ></div>

        <div className="relative z-10 max-h-[300px] flex flex-col justify-center p-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            Nuestros Productos
          </h1>
          <p className="text-white/90 max-w-2xl mb-8 text-base sm:text-lg">
            Descubre nuestra amplia gama de productos químicos de alta calidad
            para satisfacer tus necesidades industriales y agrícolas.
          </p>

          {/* Barra de búsqueda mejorada */}
          <div className="relative max-w-xl">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Categorías */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-gray-200 pb-4 mb-8"
          variants={itemVariants}
        >
          <div className="flex items-center mb-4 sm:mb-0 w-full">
            <h2 className="text-xl font-bold text-gray-800 mr-4">Categorías</h2>
            <motion.div
              className="h-6 w-1 bg-azul-light rounded-full mr-4 hidden sm:block"
              initial={{ height: 0 }}
              animate={{ height: 24 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            ></motion.div>
            <div className="flex-grow lg:overflow-x-hidden overflow-x-auto overflow-y-hidden pb-2 sm:pb-0 scrollbar-hide">
              <CategoryButtons
                categories={iCategories}
                selectedCategory={selectedCategory}
                onSelectedCategory={handleCategoryChange}
              />
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar de filtros */}
          <motion.div className="lg:block" variants={itemVariants}>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                  <FaFilter className="mr-2 text-azul-light" />
                  Filtros
                </h3>
                {Object.keys(selectedFilters).some(
                  (key) => selectedFilters[key] !== null
                ) && (
                  <button
                    className="text-sm text-azul hover:text-azul-dark transition-colors hover:underline focus:outline-none focus:ring-2 focus:ring-azul-light rounded-md px-2"
                    onClick={clearAllFilters}
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>

              <FilterSidebar
                filterCategories={iFilterGroup}
                selectedFilters={selectedFilters}
                onFilterChange={handleFilterChange}
              />
            </div>
          </motion.div>

          {/* Contenido principal */}
          <motion.div className="space-y-6" variants={itemVariants}>
            {/* Resumen de resultados y toggle de vista */}
            <div className="flex flex-wrap justify-between items-center bg-white/60 backdrop-blur-sm p-4 rounded-lg shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800">
                <span className="text-azul-dark font-bold">
                  {filteredProducts.length}
                </span>{" "}
                Productos encontrados
              </h2>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">Vista:</span>
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === "grid"
                        ? "bg-white/80 text-azul-dark shadow-sm"
                        : "text-gray-500 hover:text-gray-700 hover:bg-white/40"
                    }`}
                    onClick={() => setViewMode("grid")}
                    aria-label="Vista en cuadrícula"
                  >
                    <IoGridOutline size={18} />
                  </button>
                  <button
                    className={`p-2 rounded-md transition-colors ${
                      viewMode === "list"
                        ? "bg-white/80 text-azul-dark shadow-sm"
                        : "text-gray-500 hover:text-gray-700 hover:bg-white/40"
                    }`}
                    onClick={() => setViewMode("list")}
                    aria-label="Vista en lista"
                  >
                    <FaList size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Filtros activos */}
            {activeFilters.length > 0 && (
              <div className="flex flex-wrap gap-2 bg-white/60 backdrop-blur-sm p-4 rounded-lg border border-gray-100">
                <span className="text-sm font-medium text-gray-700 mr-2">
                  Filtros aplicados:
                </span>
                {activeFilters.map(({ filterGroup, value }) => (
                  <motion.div
                    key={`${filterGroup}-${value}`}
                    className="cursor-pointer text-sm bg-white/70 rounded-full px-3 py-1 flex items-center gap-1 shadow-sm border border-gray-100 hover:bg-white hover:shadow-md transition-all"
                    onClick={() =>
                      handleFilterChange(filterGroup, value as string)
                    }
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-azul-dark">{value}</span>
                    <IoClose className="text-gray-500 hover:text-gray-700" />
                  </motion.div>
                ))}
                <button
                  className="text-xs text-azul hover:text-azul-dark hover:underline ml-auto focus:outline-none focus:ring-2 focus:ring-azul-light rounded-md px-2"
                  onClick={clearAllFilters}
                >
                  Borrar todos
                </button>
              </div>
            )}

            {/* Vista de productos (Grid o Lista) */}
            <div className="min-h-[400px]">
              {viewMode === "grid" ? (
                <ProductGrid products={filteredProducts} />
              ) : (
                <ProductList products={filteredProducts} />
              )}

              {filteredProducts.length === 0 && (
                <div className="flex flex-col items-center justify-center bg-white/60 backdrop-blur-sm rounded-lg p-12 text-center border border-gray-100">
                  <IoSearchOutline className="text-gray-300 text-6xl mb-4" />
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    No hay productos que coincidan
                  </h3>
                  <p className="text-gray-500 max-w-md">
                    Intenta con otros términos de búsqueda o ajusta los filtros
                    para encontrar lo que buscas.
                  </p>
                  {(searchQuery ||
                    Object.keys(selectedFilters).some(
                      (key) => selectedFilters[key] !== null
                    )) && (
                    <button
                      className="mt-6 bg-azul text-white px-4 py-2 rounded-md hover:bg-azul-dark transition-colors"
                      onClick={clearAllFilters}
                    >
                      Limpiar todos los filtros
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
