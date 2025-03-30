import Image from "next/image";
import { useCart } from "@/hooks/use-cart";
import { ProductCart } from "@/types/product";
import { useRouter } from "next/navigation";
import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaFlask, FaShieldAlt, FaCertificate, FaStar } from "react-icons/fa";

interface ProductCardProps {
  product: ProductCart;
  isBigger?: boolean;
}

export function ProductCardCarousel({
  product,
  isBigger,
}: {
  product: ProductCart;
  isBigger?: boolean;
}) {
  const router = useRouter();
  const { addProduct } = useCart();

  const handleSeeMoreButton = () => {
    router.push(
      `/productos/${encodeURIComponent(
        product.name.toLowerCase().replace(/ /g, "-")
      )}`
    );
  };

  // Use a deterministic approach based on product properties instead of random
  const getPurityByProductId = (id: string | number) => {
    const options = ["99.5%", "98%", "99.9%", "99%"];
    // Use the product ID or a hash of the product name to select a purity option
    const index =
      typeof id === "number"
        ? id % options.length
        : String(id).charCodeAt(0) % options.length;
    return options[index];
  };

  const getRatingByProductId = (id: string | number) => {
    // Generate a rating between 4.0 and 5.0 based on product ID
    const baseValue = typeof id === "number" ? id : String(id).charCodeAt(0);
    // Create a value between 0 and 10, then divide by 10 to get 0-1.0, then add 4
    const decimal = (baseValue % 11) / 10;
    return (4 + decimal).toFixed(1);
  };

  // Use these deterministic functions
  const purity = useMemo(() => getPurityByProductId(product.id), [product.id]);
  const rating = useMemo(() => getRatingByProductId(product.id), [product.id]);

  return (
    <motion.div
      className={`w-full md:max-w-[320px] max-w-[270px] bg-white rounded-lg shadow-lg overflow-hidden 
      ${isBigger ? "scale-105" : "scale-100"} transition-all duration-300`}
      whileHover={{
        scale: isBigger ? 1.08 : 1.05,
        y: -5,
        boxShadow:
          "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      }}
      key={product.id}
    >
      {/* Banner superior con pureza */}
      <div className="bg-azul-light text-white text-xs font-medium py-1 px-3 flex justify-between items-center">
        <div className="flex items-center gap-1">
          <FaFlask className="w-3 h-3" />
          <span>Pureza: {purity}</span>
        </div>
        <div className="flex items-center gap-1">
          <FaShieldAlt className="w-3 h-3" />
          <span>Certificado</span>
        </div>
      </div>

      <div className="p-5 flex flex-col items-center">
        {/* Imagen del producto */}
        <div className="relative w-48 h-48 mb-4 group">
          <div className="absolute inset-0 bg-blue-50 rounded-full opacity-0 group-hover:opacity-30 transition-opacity"></div>
          <Image
            src={"/product_image.webp"}
            alt={product?.name || "Product image"}
            width={200}
            height={200}
            className="object-contain drop-shadow-md transition-transform group-hover:scale-110 duration-300"
          />
          {/* Etiqueta de clasificación */}
          <div className="absolute top-0 right-0 bg-yellow-400 text-xs text-blue-900 font-bold px-2 py-1 rounded-full flex items-center gap-1">
            <FaStar className="w-3 h-3" />
            {rating}
          </div>
        </div>

        {/* Detalles del producto */}
        <h3 className="text-xl font-bold text-azul-masDark text-center mb-2">
          {product.name}
        </h3>

        <div className="flex items-center justify-center gap-2 mb-3">
          <FaCertificate className="text-azul-light w-4 h-4" />
          <p className="text-azul-light text-sm font-medium">
            Grado Industrial
          </p>
        </div>

        {/* <p className="text-gray-700 font-bold text-center mb-5 text-xl">
          ${product.price.toFixed(2)}
        </p> */}

        {/* Botones de acción */}
        <div className="w-full flex justify-center gap-3">
          <motion.button
            className="bg-white border-2 border-blue-600 text-blue-600 py-2 px-4 rounded-md font-medium"
            onClick={handleSeeMoreButton}
            whileHover={{ scale: 1.05, backgroundColor: "#EBF5FF" }}
            whileTap={{ scale: 0.95 }}
          >
            Ver más
          </motion.button>
          <motion.button
            className="bg-azul-light text-white py-2 px-4 rounded-md font-medium shadow-md"
            onClick={() => addProduct(product)}
            whileHover={{ scale: 1.05, backgroundColor: "#005994" }}
            whileTap={{ scale: 0.95 }}
          >
            Comprar
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
