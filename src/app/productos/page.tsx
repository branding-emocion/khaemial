"use client";
import {Button} from "@/components/ui/button";
import SearchBar from "@/components/SearchBar/SearchBarItem";
import { useEffect, useState } from "react";
import { FaSearch as Search } from "react-icons/fa"
import { Accordion } from "@radix-ui/react-accordion";
import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ProductCard from "@/components/product/ProductCard";

interface Filter {
    id: string
    label: string
}

interface FilterCategory {
    id: string
    label: string
    filters: Filter[]
}

interface Product {
    id: string
    name: string
    category: string
    image: string
    [key: string]: string | string[] | undefined
}

const categories = [
    { id: "all", label: "Todos" },
    { id: "agroquimica", label: "Agroquímica" },
    { id: "tratamiento-agua", label: "Tratamiento de Agua" },
    { id: "quimica-fina", label: "Química Fina" },
    { id: "productos-ecologicos", label: "Productos Ecológicos" },
    { id: "aplicaciones-industriales", label: "Aplicaciones Industriales" },
];
  

const filterCategories: FilterCategory[] = [
    {
      id: "characteristics",
      label: "Características",
      filters: [
        { id: "biodegradable", label: "Biodegradable" },
        { id: "alta-pureza", label: "Alta Pureza" },
        { id: "certificado", label: "Certificado" },
        { id: "exportacion", label: "Exportación" },
      ],
    },
    {
      id: "applications",
      label: "Aplicaciones",
      filters: [
        { id: "agricultura", label: "Agricultura" },
        { id: "industria", label: "Industria" },
        { id: "laboratorio", label: "Laboratorio" },
      ],
    },
    {
      id: "packaging",
      label: "Empaque",
      filters: [
        { id: "botella", label: "Botella" },
        { id: "saco", label: "Saco" },
        { id: "contenedor", label: "Contenedor" },
      ],
    },
];

const products: Product[] = [
    {
      id: "1",
      name: "Hipoclorito de Sodio",
      category: "Química Industrial",
      image: "/imagen.jpg",
      characteristics: ["Alta Pureza", "Certificado"],
      applications: ["Industria"],
      packaging: "Botella",
    },
    {
      id: "2",
      name: "Hipoclorito de Sodio",
      category: "Química Industrial",
      image: "/imagen.jpg",
      characteristics: ["Biodegradable"],
      applications: ["Agricultura"],
      packaging: "Saco",
    },
    {
      id: "3",
      name: "Hipoclorito de Sodio",
      category: "Químicos Naturales",
      image: "/imagen.jpg",
      characteristics: ["Exportación"],
      applications: ["Laboratorio"],
      packaging: "Contenedor",
    },
    {
      id: "4",
      name: "Hipoclorito de Sodio",
      category: "Química Industrial",
      image: "/imagen.jpg",
      characteristics: ["Alta Pureza"],
      applications: ["Industria", "Laboratorio"],
      packaging: "Botella",
    },
    {
      id: "5",
      name: "Hipoclorito de Sodio",
      category: "Químicos Naturales",
      image: "/imagen.jpg",
      characteristics: ["Certificado", "Exportación"],
      applications: ["Agricultura"],
      packaging: "Saco",
    },
    {
      id: "6",
      name: "Hipoclorito de Sodio",
      category: "Química Industrial",
      image: "/imagen.jpg",
      characteristics: ["Biodegradable", "Alta Pureza"],
      applications: ["Industria"],
      packaging: "Contenedor",
    },
]

export default function PageProductos() {
    
    const [selectedCategory, setSelectedCategory] = useState<string>("all");
    const [selectedFilters, setSelectedFilters] = useState<Record<string, string | null>>({});
    const [searchQuery, setSearchQuery] = useState<string>("");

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
        <section className="space-y-6 px-4">
            {/* Search Input */}
            <div className="relative mt-10">
                <input 
                    type="text" 
                    placeholder="Buscar productos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full py-3 px-10 rounded-md border border-gray-200 focus:outline-none focus:border-azul-default focus:ring-1 focus:ring-azul-default"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20}/>
            </div>

            {/* Header: Title and Category Buttons */}
            <div className="flex items-center justify-between border-b pb-2">
                <h1 className="text-2xl font-bold">Productos</h1>
                <div>
                    {categories.map((category) => (
                        <Button
                            key={category.id}
                            variant = "ghost"
                            className={`
                                whitespace-nowrap relative
                                ${
                                    selectedCategory === category.id
                                        ? "text-primary font-medium after:absolute after:bottom-[-9px] after:left-0 after:right-0 after:h-[2px] after:bg-azul"
                                        : "text-muted-foreground"
                                }
                            `}
                            onClick={() => setSelectedCategory(category.id)}
                        >
                            {category.label}
                        </Button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6">
                {/* Filters Sidebar */}
                <aside className="space-y-6">
                    <div className="font-medium text-lg">Filtros</div>
                    <Accordion type="multiple" className="w-full">
                        {filterCategories.map((category) => (
                            <AccordionItem value={category.id} key={category.id}>
                                <AccordionTrigger>{category.label}</AccordionTrigger>
                                <AccordionContent>
                                    <div className="space-y-1">
                                        {category.filters.map((filter) => (
                                            <button
                                                key={filter.id}
                                                onClick={() => handleFilterChange(category.id, filter.label)}
                                                className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                                                    selectedFilters[category.id] === filter.label
                                                        ? "bg-azul text-primary-foreground"
                                                        : "hover:bg-muted"
                                                }`}
                                            >
                                                {filter.label}
                                            </button>
                                        ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </aside>

                {/* Maint Content */}
                <div className="space-y-6">
                    {/* Results Sumary */}
                    <h2 className="text-xl font-semibold ">{filteredProducts.length} Productos encontrados</h2>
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

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={{
                                id: Number(product.id),
                                name: product.name,
                                category: product.category,
                                image: product.image,
                                description: "",
                            }} />
                        ))}
                    </div>
                </div>

            </div>

        </section>
    )
}

function ProductButton({ name, active }: { name: string, active?: boolean }) {
    return (
        <button className={`flex gap-2 px-2 py-2 border-b border-b-transparent hover:border-azul-dark transition-colors duration-200 ${active ? "border-azul-dark" : ""}`}>
            <p className="text-wrap text-sm md:text-[15px]">{name}</p>
        </button>
    )
}