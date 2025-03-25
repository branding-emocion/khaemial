import { ProductCatalog } from "@/types/product";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { IoChevronForward, IoStar } from "react-icons/io5";

export default function ProductCardHorizontal({
  product,
}: {
  product: ProductCatalog;
}) {
  return (
    <motion.div
      className="w-full rounded-lg border border-gray-200 shadow-sm group hover:cursor-pointer overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row bg-white/70 backdrop-blur-sm"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Imagen con overlay */}
      <div className="relative w-full sm:w-[200px] h-[180px] sm:h-[240px] overflow-hidden flex-shrink-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>

        <Image
          src={product.image || "/placeholder.png"}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, 200px"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Categoría Badge */}
        <div className="absolute top-3 left-3 z-20 bg-azul/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
          {product.category}
        </div>

        {/* Opcional: Badge de estado o promoción */}
        {product.stock && product.stock < 10 && (
          <div className="absolute top-3 right-3 z-20 bg-red-500/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
            ¡Últimas unidades!
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className="flex flex-col justify-between p-5 w-full">
        <div>
          {/* Nombre y categoría */}
          <div className="mb-3">
            <h2 className="text-lg font-semibold group-hover:text-azul-light transition-colors duration-300 line-clamp-2">
              {product.name}
            </h2>
            <p className="text-gray-500 text-sm mt-1 flex items-center">
              <span className="inline-block w-2 h-2 bg-azul-light rounded-full mr-2"></span>
              {product.subcategory || "Producto químico"}
            </p>
          </div>

          {/* Descripción */}
          <p className="text-gray-600 text-sm line-clamp-2 mb-4">
            {product.description ||
              "Producto químico de alta calidad para uso industrial o agrícola."}
          </p>

          {/* Características destacadas */}
          <div className="hidden sm:flex flex-wrap gap-2 mb-4">
            {["Calidad Premium", "Entrega Rápida", "Certificado"].map(
              (feature, index) => (
                <span
                  key={index}
                  className="inline-flex items-center text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
                >
                  <IoStar className="mr-1 text-azul-light text-xs" />
                  {feature}
                </span>
              )
            )}
          </div>
        </div>

        {/* Precio y acción */}
        <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
          <div>
            {product.price ? (
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-azul-dark">
                  S/ {product.price}
                </span>
                {/* {product.oldPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    S/ {product.oldPrice}
                  </span>
                )} */}
              </div>
            ) : (
              <span className="text-sm font-medium text-gray-600">
                Consultar precio
              </span>
            )}
          </div>

          <Link href={`/productos/${product.id}`}>
            <motion.button
              className="px-4 py-2 bg-azul text-white rounded-md font-medium text-sm flex items-center gap-1 transition-colors hover:bg-azul-dark"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Ver Detalles
              <IoChevronForward />
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
