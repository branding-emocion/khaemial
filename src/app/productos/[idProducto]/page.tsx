"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ProductCardDetail from "@/components/product/ProductCardDetail";
import ProductCard from "@/components/product/ProductCard";
import { FaSearch, FaCheckCircle, FaArrowLeft, FaSpinner } from "react-icons/fa";
import ProductHeader from "@/components/product/ProductHeader";
import { ProductDetail } from "@/types/product";
import ProductSelector from "@/components/product/ProductSelector";
import Link from "next/link";
import { use } from "react";

function DetailProduct({
  params,
}: {
  params: Promise<{ idProducto: string }>;
}) {
  const { idProducto } = use(params);
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [related, setRelated] = useState<ProductDetail[]>([]);
  const [loading, setLoading] = useState(true);

  const productName = decodeURIComponent(idProducto).replace(/-/g, " ");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/firebase/products");
        const { data } = await res.json();
        const products: ProductDetail[] = data || [];
        const found = products.find(
          (p) => p.name?.toLowerCase() === productName.toLowerCase()
        );
        setProduct(found || null);
        if (found?.category) {
          setRelated(
            products.filter(
              (p) => p.category === found.category && p.id !== found.id
            ).slice(0, 4)
          );
        }
      } catch (e) {
        console.error("Error loading product:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [productName]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <FaSpinner className="w-8 h-8 text-azul animate-spin" />
        <p className="text-sm font-semibold text-slate-400 uppercase tracking-widest">
          Cargando producto...
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/productos"
            className="inline-flex items-center text-azul hover:text-azul-dark transition-colors"
          >
            <FaArrowLeft className="mr-2" />
            <span>Volver a productos</span>
          </Link>
        </div>
        <div className="backdrop-blur-sm rounded-xl shadow-md border border-gray-200 p-12 flex flex-col items-center justify-center">
          <div className="bg-gray-100 p-6 rounded-full mb-6">
            <FaSearch className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Producto no encontrado
          </h2>
          <p className="text-center text-gray-600 text-lg max-w-lg mb-8">
            No se han encontrado productos que coincidan con tu selección.
            Intenta buscar con otros términos o navega por nuestras categorías.
          </p>
          <Link href="/productos">
            <motion.button
              className="inline-flex items-center gap-2 px-6 py-3 bg-azul text-white rounded-lg hover:bg-azul-dark transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaCheckCircle className="w-5 h-5" />
              <span className="font-medium">Ver todos los productos</span>
            </motion.button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen pb-16">
      <section className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <div className="flex items-center text-sm text-gray-600 mb-4">
            <Link href="/" className="hover:text-azul transition-colors">
              Inicio
            </Link>
            <span className="mx-2">›</span>
            <Link href="/productos" className="hover:text-azul transition-colors">
              Productos
            </Link>
            <span className="mx-2">›</span>
            <Link
              href={`/productos?category=${encodeURIComponent(product.category || "")}`}
              className="hover:text-azul transition-colors"
            >
              {product.category}
            </Link>
            <span className="mx-2">›</span>
            <span className="text-gray-800 font-medium">{product.name}</span>
          </div>
          <Link
            href="/productos"
            className="inline-flex items-center text-azul hover:text-azul-dark transition-colors"
          >
            <FaArrowLeft className="mr-2" />
            <span>Volver a productos</span>
          </Link>
        </div>

        <div className="mb-12">
          <ProductCardDetail product={product} />
        </div>

        <div className="mb-16 bg-white/70 backdrop-blur-sm rounded-xl shadow-md border border-gray-200 p-1">
          <ProductSelector product={product} />
        </div>

        {related.length > 0 && (
          <div>
            <div className="flex items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Productos Relacionados
              </h2>
              <div className="ml-4 h-1 w-24 bg-azul-light rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default DetailProduct;
