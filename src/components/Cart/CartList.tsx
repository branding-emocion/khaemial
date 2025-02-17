"use client";
import React from "react";
import { CartItem } from "./CartItem";
import { useCart } from "@/hooks/use-cart";
import Link from "next/link";
interface CartListProps {
  setIsOpenCart?: (value: boolean) => void;
}

export default function CartList({ setIsOpenCart }: CartListProps) {
  const { items, removeProduct, removeDirectProduct, addProduct } = useCart();
  if (items.length === 0) {
    return (
      <div className="flex-1 overflow-auto p-4 text-center">
        <div className="grid place-items-center h-full">
          <div className=" flex flex-col gap-4">
            No hay productos en el carrito
            <Link
              href="/productos"
              className="text-azul-light px-4 py-2 rounded-full hover:bg-azul-light hover:text-blanquito transition-colors"
              onClick={() => {
                setIsOpenCart && setIsOpenCart(false);
              }}
            >
              Ver todos los productos
            </Link>
          </div>
        </div>
      </div>
    );
  }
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
