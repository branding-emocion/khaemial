"use client";

import { useState, useEffect } from "react";
import { adapterCatalog } from "@/adapters/productAdapter";
import { ProductCatalog, ProductDetail } from "@/types/product";
import { Category, FilterGroup } from "@/types/filters";
import CategoryFilterClient from "@/app/productos/CategoryFilterClient";
import { FaSpinner } from "react-icons/fa";

export default function PageProducts() {
  const [products, setProducts] = useState<ProductCatalog[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pRes, cRes] = await Promise.all([
          fetch("/api/firebase/products"),
          fetch("/api/firebase/categories"),
        ]);
        const pData = await pRes.json();
        const cData = await cRes.json();
        const raw: ProductDetail[] = pData.data || [];
        setProducts(adapterCatalog(raw));
        const cats: Category[] = (cData.data || []).map((c: any) => ({
          name: c.name,
          image: c.image || "/products_header.jpg",
        }));
        cats.unshift({ name: "Todas", image: "/products_header.jpg" });
        setCategories(cats);
      } catch (e) {
        console.error("Error loading products:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filterGroup: FilterGroup[] = [
    {
      id: "presentacion",
      name: "Presentación",
      filters: [
        { id: "bidon", name: "Bidon" },
        { id: "Saco", name: "Saco" },
        { id: "contenedor", name: "Contenedor" },
        { id: "pastilla", name: "Pastilla" },
        { id: "Tableta", name: "Tableta" },
      ],
    },
    {
      id: "aplicacion",
      name: "Aplicaciones",
      filters: [
        { id: "nutriente", name: "Nutriente" },
        { id: "limpiador", name: "Limpiador" },
        { id: "tratamientos", name: "Tratamientos" },
      ],
    },
  ];

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <FaSpinner className="w-8 h-8 text-azul animate-spin" />
        <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest">
          Cargando productos...
        </p>
      </div>
    );
  }

  return <CategoryFilterClient products={products} categories={categories} filterGroup={filterGroup} />;
}
