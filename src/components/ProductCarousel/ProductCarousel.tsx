"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowLeft,
  FaArrowRight,
  FaFlask,
  FaShieldAlt,
  FaCertificate,
  FaStar,
} from "react-icons/fa";
import { useState, useEffect, useMemo } from "react";
import { ProductCardCarousel } from "./ProductCardCarousel";
import { ProductCart } from "@/types/product";
import Link from "next/link";

export default function ProductCarousel() {
  const [products, setProducts] = useState<ProductCart[]>([]);
  const [[page, direction], setPage] = useState([0, 0]);
  const [widthsize, setWidthsize] = useState(0);
  const itemsPerPage = widthsize > 1024 ? 3 : widthsize > 768 ? 2 : 1;
  const imageIndex = wrap(0, products.length, page * itemsPerPage);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/firebase/products");
        const { data } = await response.json();
        setProducts(data || []);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setIsLoading(false);
      }
    };

    const handleResize = () => setWidthsize(window.innerWidth);

    fetchData();
    setWidthsize(window.innerWidth);
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  const visibleProducts = useMemo(() => {
    if (!products.length) return [];
    return Array.from({ length: itemsPerPage }).map((_, i) => {
      const productIndex = wrap(0, products.length, imageIndex + i);
      return products[productIndex];
    });
  }, [products, itemsPerPage, imageIndex]);

  const pageCount = Math.ceil(products.length / itemsPerPage);

  const SkeletonCard = () => (
    <div className="animate-pulse flex flex-col items-center">
      <div className="w-full aspect-square rounded-2xl bg-slate-200 mb-4" />
      <div className="h-5 w-3/4 bg-slate-200 rounded-full mb-2" />
      <div className="h-4 w-1/2 bg-slate-200 rounded-full" />
    </div>
  );

  return (
    <div className="relative w-full max-w-7xl mx-auto px-16 py-12">
      <div className="text-center mb-10">
        <motion.h2
          className="md:text-5xl sm:text-4xl text-3xl font-bold text-azul text-center mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Productos Destacados
        </motion.h2>
        <motion.div
          className="h-1 w-24 bg-blue-600 mx-auto mb-4"
          initial={{ width: 0 }}
          whileInView={{ width: 96 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
        <motion.p
          className="text-gray-600 text-center md:text-lg text-base mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Descubra nuestra selección de productos químicos premium con pureza
          garantizada
        </motion.p>
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/productos"
              className="text-azul-light px-4 py-2 rounded-full hover:bg-azul-light hover:text-blanquito transition-colors inline-block"
            >
              Ver todos los productos
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-100 rounded-full opacity-30 blur-xl"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-100 rounded-full opacity-20 blur-xl"></div>
      </div>

      {isLoading ? (
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8 max-w-[90%] mx-auto h-[520px] place-items-center">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : (
      <div className="relative h-[520px] w-full overflow-hidden z-10 ">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={page}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);

              if (swipe < -swipeConfidenceThreshold) {
                paginate(1);
              } else if (swipe > swipeConfidenceThreshold) {
                paginate(-1);
              }
            }}
            className="max-w-[90%] mx-auto h-full "
          >
            <div className="grid lg:grid-cols-3 grid-cols-1 md:grid-cols-2 md:gap-8 h-full place-items-center ">
              {visibleProducts.map((product, i) => (
                <ProductCardCarousel
                  key={product?.id || i}
                  product={product}
                  isBigger={widthsize > 1024 ? i === 1 : true}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
        <motion.button
          className="absolute top-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-50 transition-colors z-20 border border-blue-100"
          onClick={() => paginate(-1)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaArrowLeft className="w-5 h-5 text-blue-600" />
        </motion.button>
        <motion.button
          className="absolute top-1/2 right-0 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-50 transition-colors z-20 border border-blue-100"
          onClick={() => paginate(1)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaArrowRight className="w-5 h-5 text-blue-600" />
        </motion.button>
      </div>
      )}

      {/* Indicadores de página */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 md:flex gap-2 bg-white py-2 px-4 rounded-full shadow-md border border-blue-50 hidden">
        {Array.from({ length: pageCount }).map((_, index) => (
          <motion.button
            key={index}
            onClick={() => {
              const newPage = index;
              setPage([newPage, newPage > page ? 1 : -1]);
            }}
            className={`w-3 h-3 rounded-full transition-colors ${
              page === index ? "bg-blue-600" : "bg-gray-300"
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}
            animate={page === index ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5 }}
          />
        ))}
      </div>
    </div>
  );
}

// Agrega las importaciones necesarias
import { useRouter } from "next/navigation";
import { useCart } from "@/hooks/use-cart";
import Image from "next/image";

// Variants for animations
const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
    transition: { duration: 0.5 },
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    transition: { duration: 0.75 },
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
    transition: { duration: 0.5 },
  }),
};

// Utility functions
const wrap = (min: number, max: number, v: number) => {
  if (max <= min) return min; // Evitar división por cero
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

const swipeConfidenceThreshold = 1000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};
