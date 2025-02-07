"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { use, useState, useEffect } from "react";
import { ProductCard } from "./ProductCardCarousel";
import { Product } from "@/types/product";
import { transition } from "three/examples/jsm/tsl/display/TransitionNode.js";

const products: Product[] = [
  {
    id: 1,
    name: "Producto 1",
    category: "Ácido Fosfórico",
    description: "Ácido Fosfórico 85% de alta pureza",
    image: "/product_image.webp",
  },
  {
    id: 2,
    name: "ACIDO FOSFORICO 85%",
    category: "Ácido Fosfórico",
    description: "Ácido Fosfórico 85% de alta pureza",
    image: "/product_image.webp",
  },
  {
    id: 3,
    name: "ACIDO FOSFORICO 85%",
    category: "Ácido Fosfórico",
    description: "Ácido Fosfórico 85% de alta pureza",
    image: "/product_image.webp",
  },
  {
    id: 4,
    name: "Producto 4",
    category: "Ácido Fosfórico",
    description: "Ácido Fosfórico 85% de alta pureza",
    image: "/product_image.webp",
  },
  {
    id: 5,
    name: "ACIDO FOSFORICO 85%",
    category: "Ácido Fosfórico",
    description: "Ácido Fosfórico 85% de alta pureza",
    image: "/product_image.webp",
  },
  {
    id: 6,
    name: "ACIDO FOSFORICO 85%",
    category: "Ácido Fosfórico",
    description: "Ácido Fosfórico 85% de alta pureza",
    image: "/product_image.webp",
  },
  {
    id: 7,
    name: "Producto 7",
    category: "Ácido Fosfórico",
    description: "Ácido Fosfórico 85% de alta pureza",
    image: "/product_image.webp",
  },
  {
    id: 8,
    name: "ACIDO FOSFORICO 85%",
    category: "Ácido Fosfórico",
    description: "Ácido Fosfórico 85% de alta pureza",
    image: "/product_image.webp",
  },
  {
    id: 9,
    name: "ACIDO FOSFORICO 85%",
    category: "Ácido Fosfórico",
    description: "Ácido Fosfórico 85% de alta pureza",
    image: "/product_image.webp",
  },
];

export default function ProductCarousel() {
  const [[page, direction], setPage] = useState([0, 0]);
  const [widthsize, setWidthsize] = useState(0);
  const itemsPerPage = widthsize > 1024 ? 3 : widthsize > 768 ? 2 : 1;
  const imageIndex = wrap(0, products.length, page * itemsPerPage);

  useEffect(() => {
    setWidthsize(window.innerWidth); // inicializar el state con el tamaño de la ventana, el evento resize no se dispara hasta modificar la ventana.
    window.addEventListener("resize", () => {
      setWidthsize(window.innerWidth);
    });
  }, []);

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  // Create a wrapped array of visible products
  const visibleProducts = [...Array(itemsPerPage)].map((_, i) => {
    const productIndex = wrap(0, products.length, imageIndex + i);
    return products[productIndex];
  });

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
                  key={product.id}
                  name={product.name}
                  formula={product.description}
                  image={product.image}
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
  // asegura que el valor v esté dentro del rango min y max
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

const swipeConfidenceThreshold = 1000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};
