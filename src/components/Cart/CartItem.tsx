"use client";

import { FaMinus, FaPlus } from "react-icons/fa";
import { FaTrashCan } from "react-icons/fa6";
import { ProductCart } from "@/types/product";
import { useExchangeRate } from "@/hooks/use-exchange-rate";
// import { Button } from "@/components/ui/button";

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
  const totalSol = exchangeRate ? (product.price * product.quantity) * exchangeRate : null;

  return (
    <div className="flex items-center gap-4 py-4 border-b-[1px] border-gray-200">
      <div className="flex flex-1 items-center gap-4 w-full">
        <div className="flex flex-col w-full">
          <span className="font-medium text-foreground md:text-base text-sm">
            {product.name}
          </span>
          <span className="text-sm text-muted-foreground">
            $ {product.price.toFixed(2)}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <button
          // variant="outline"
          // size="icon"
          className="w-max flex items-center justify-center p-2 hover:bg-gray-200 duration-100 rounded-full"
          onClick={() => onDecreaseQuantity(product.id)}
          // disabled={product.quantity <= 1}
        >
          <FaMinus className="md:w-4 md:h-4 w-3 hover:scale-110 " />
        </button>
        <span className="w-6 text-center">{product.quantity}</span>
        <button
          // variant="outline"
          // size="icon"
          className="w-max flex items-center justify-center p-2 hover:bg-gray-200 duration-100 rounded-full"
          onClick={() => onUpdateQuantity(product)}
        >
          <FaPlus className="md:w-4 md:h-4 w-3 hover:scale-110 rounded-full " />
        </button>
      </div>
      <div className="flex flex-col items-end space-y-1">
        <span className="font-semibold text-lg text-foreground">
          ${" "}{(product.price * product.quantity).toFixed(2)}
        </span>
        {totalSol !== null && (
          <span className="text-sm text-muted-foreground">
            S/. {totalSol.toFixed(2)}
          </span>
        )}
      </div>

      <button
        // variant="ghost"
        // size="icon"
        className="w-max flex items-center justify-center p-2 hover:bg-red-100 duration-100 rounded-full"
        onClick={() => onRemove(product.id)}
      >
        <FaTrashCan className="md:w-4 md:h-4 w-3  hover:scale-110 " />
      </button>
    </div>
  );
}
