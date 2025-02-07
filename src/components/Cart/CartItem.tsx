import { FaMinus, FaPlus } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import { ProductCart } from "@/types/productCart";

// import { Button } from "@/components/ui/button";

interface CartItemProps {
  // id: number;
  // name: string;
  // price: number;
  // quantity: number;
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
  return (
    <div className="flex items-center gap-4 py-4">
      <div className="flex flex-1 items-center gap-4">
        <div className="flex flex-col w-full">
          <span className="font-medium text-foreground">{product.name}</span>
          <span className="text-sm text-muted-foreground">
            ${product.price.toFixed(2)}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          // variant="outline"
          // size="icon"
          className="w-max flex items-center justify-center p-2 hover:bg-gray-200 duration-100 rounded-full"
          onClick={() => onDecreaseQuantity(product.id)}
          // disabled={product.quantity <= 1}
        >
          <FaMinus className="w-4 h-4 hover:scale-110 " />
        </button>
        <span className="w-8 text-center">{product.quantity}</span>
        <button
          // variant="outline"
          // size="icon"
          className="w-max flex items-center justify-center p-2 hover:bg-gray-200 duration-100 rounded-full"
          onClick={() => onUpdateQuantity(product)}
        >
          <FaPlus className="w-4 h-4 hover:scale-110 rounded-full " />
        </button>
      </div>
      <button
        // variant="ghost"
        // size="icon"
        className="w-max flex items-center justify-center p-2 hover:bg-red-100 duration-100 rounded-full"
        onClick={() => onRemove(product.id)}
      >
        <FaXmark className="w-6 h-6 hover:scale-110 rounded-full " />
      </button>
    </div>
  );
}
