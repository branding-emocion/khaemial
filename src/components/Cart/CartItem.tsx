"use client";

import { FaMinus, FaPlus } from "react-icons/fa";
import { FaTrashCan } from "react-icons/fa6";
import { ProductCart } from "@/types/product";
import { useExchangeRate } from "@/hooks/use-exchange-rate";
import { motion } from "framer-motion";

interface CartItemProps {
  product: ProductCart;
  onUpdateQuantity: (product: ProductCart) => void;
  onDecreaseQuantity: (id: number) => void;
  onRemove: (id: number) => void;
}

export function CartItem({
  product,
  onUpdateQuantity,
  onDecreaseQuantity,
  onRemove,
}: CartItemProps) {
  const exchangeRate = useExchangeRate();

  const priceSol = exchangeRate ? product.price * exchangeRate : null;
  const totalSol = exchangeRate
    ? product.price * product.quantity * exchangeRate
    : null;

  return (
    <motion.div
      className="flex flex-col sm:flex-row items-start sm:items-center gap-3 py-3 px-3 mb-2 bg-white/70 backdrop-blur-sm rounded-lg border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all"
      // whileHover={{ scale: 1.01 }}
      layout
    >
      {/* Información del producto - Ahora con más espacio para el nombre */}
      <div className="flex-1 w-full">
        <div className="flex flex-col">
          <span className="font-medium text-gray-800 md:text-sm text-xs break-words pr-2">
            {product.name}
          </span>
          <span className="text-xs text-gray-400 mt-1 font-semibold">
            {priceSol !== null && (
              <span className=" text-sm text-azul-dark mr-1">
                S/. {priceSol.toFixed(2)}
              </span>
            )}
            (${product.price.toFixed(2)})
          </span>
        </div>
      </div>

      {/* Controles y precio total - Alineados en fila en móvil, en línea en desktop */}
      <div className="flex flex-row justify-between items-center w-full sm:w-auto gap-2 mt-2 sm:mt-0">
        {/* Control de cantidad */}
        <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
          <motion.button
            className="p-1.5 bg-gray-50 hover:bg-gray-100 transition-colors text-gray-700 flex items-center justify-center"
            onClick={() => onDecreaseQuantity(product.id)}
            disabled={product.quantity <= 1}
            whileTap={{ scale: 0.95 }}
          >
            <FaMinus className="w-3 h-3" />
          </motion.button>

          <span className="w-8 text-center text-sm font-medium">
            {product.quantity}
          </span>

          <motion.button
            className="p-1.5 bg-gray-50 hover:bg-gray-100 transition-colors text-gray-700 flex items-center justify-center"
            onClick={() => onUpdateQuantity(product)}
            whileTap={{ scale: 0.95 }}
          >
            <FaPlus className="w-3 h-3" />
          </motion.button>
        </div>

        {/* Precio total */}
        {/* <div className="flex flex-col items-end space-y-1 min-w-[80px]">
          <span className="font-semibold text-azul-dark">
            ${(product.price * product.quantity).toFixed(2)}
          </span>
          {totalSol !== null && (
            <span className="text-xs text-gray-500">
              S/. {totalSol.toFixed(2)}
            </span>
          )}
        </div> */}

        {/* Botón eliminar */}
        <motion.button
          className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
          onClick={() => onRemove(product.id)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaTrashCan className="w-3.5 h-3.5" />
        </motion.button>
      </div>
    </motion.div>
  );
}
