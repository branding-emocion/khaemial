"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { use, useState, useEffect, useMemo } from "react";
import { ProductCard } from "./ProductCardCarousel";
import { ProductCart } from "@/types/productCart";
export default function ProductCarousel() {
  const [products, setProducts] = useState<ProductCart[]>([]);
  const [[page, direction], setPage] = useState([0, 0]);
  const [widthsize, setWidthsize] = useState(0);
  const itemsPerPage = widthsize > 1024 ? 3 : widthsize > 768 ? 2 : 1;
  const imageIndex = wrap(0, products.length, page * itemsPerPage);
  const [isLoading, setIsLoading] = useState(true); // Nuevo estado para carga

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/products.json");
        const data = await response.json();
        setProducts(data);
        console.log("Products fetched:", data);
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

    return () => window.removeEventListener("resize", handleResize); // Limpieza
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
  }, [products, itemsPerPage, imageIndex]); // Memoizar para mejor rendimiento

  return (
    <div className="relative w-full max-w-6xl mx-auto px-12 py-12">
      <div className="relative h-[500px] w-full overflow-hidden">
        {/* Fade effect overlays */}
        {/* <div className="absolute top-0 left-0 w-12 h-full bg-gradient-to-r from-white dark:from-black to-transparent z-10 "></div>
        <div className="absolute top-0 right-0 w-12 h-full bg-gradient-to-l from-white dark:from-black to-transparent z-10 "></div> */}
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
            className="absolute w-full h-full"
          >
            <div className="grid lg:grid-cols-3 grid-cols-1 md:grid-cols-2 gap-6 h-full  place-items-center">
              {visibleProducts.map((product, i) => (
                <ProductCard
                  key={product?.id || i} // Usar ID único o índice como fallback
                  product={product}
                  isBigger={widthsize > 1024 ? i === 1 : true}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <button
        className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
        onClick={() => paginate(-1)}
      >
        <FaArrowLeft className="w-6 h-6 text-azul-light" />
      </button>

      <button
        className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
        onClick={() => paginate(1)}
      >
        <FaArrowRight className="w-6 h-6 text-azul-light" />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {Array.from({ length: Math.ceil(products.length / itemsPerPage) }).map(
          (_, index) => (
            <button
              key={index}
              onClick={() => {
                const newPage = index;
                setPage([newPage, newPage > page ? 1 : -1]);
              }}
              className={`w-2 h-2 rounded-full transition-colors ${
                page === index ? "bg-blue-500" : "bg-gray-300"
              }`}
            />
          )
        )}
      </div>
    </div>
  );
}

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
