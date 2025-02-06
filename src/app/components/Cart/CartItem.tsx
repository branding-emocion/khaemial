import { FaMinus, FaPlus } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
// import { Button } from "@/components/ui/button";

interface CartItemProps {
  id: string;
  name: string;
  price: number;
  quantity: number;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export function CartItem({
  id,
  name,
  price,
  quantity,
  onUpdateQuantity,
  onRemove,
}: CartItemProps) {
  return (
    <div className="flex items-center gap-4 py-4">
      <div className="flex flex-1 items-center gap-4">
        <div className="flex flex-col w-full">
          <span className="font-medium text-foreground">{name}</span>
          <span className="text-sm text-muted-foreground">
            ${price.toFixed(2)}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          // variant="outline"
          // size="icon"
          className="w-max flex items-center justify-center p-2 hover:bg-gray-200 duration-100 rounded-full"
          onClick={() => onUpdateQuantity(id, quantity - 1)}
          disabled={quantity <= 1}
        >
          <FaMinus className="w-4 h-4 hover:scale-110 " />
        </button>
        <span className="w-8 text-center">{quantity}</span>
        <button
          // variant="outline"
          // size="icon"
          className="w-max flex items-center justify-center p-2 hover:bg-gray-200 duration-100 rounded-full"
          onClick={() => onUpdateQuantity(id, quantity + 1)}
        >
          <FaPlus className="w-4 h-4 hover:scale-110 rounded-full " />
        </button>
      </div>
      <button
        // variant="ghost"
        // size="icon"
        className="w-max flex items-center justify-center p-2 hover:bg-red-100 duration-100 rounded-full"
        onClick={() => onRemove(id)}
      >
        <FaXmark className="w-6 h-6 hover:scale-110 rounded-full " />
      </button>
    </div>
  );
}
