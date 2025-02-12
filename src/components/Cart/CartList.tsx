import React from "react";
import { CartItem } from "./CartItem";
import { useCart } from "@/hooks/use-cart";
export default function CartList() {
  const { items, removeProduct, removeDirectProduct, addProduct } = useCart();
  return (
    <div className="flex-1 overflow-auto p-4">
      {items.map((item) => (
        <div key={item.id}>
          {" "}
          <CartItem
            product={item}
            onUpdateQuantity={addProduct}
            onDecreaseQuantity={removeProduct}
            onRemove={removeDirectProduct}
          />{" "}
        </div>
      ))}
    </div>
  );
}
