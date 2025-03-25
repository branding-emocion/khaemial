"use client";
import React from "react";
import { CartItem } from "./CartItem";
import { useCart } from "@/hooks/use-cart";
import Link from "next/link";
import { FaShoppingBag, FaBoxOpen } from "react-icons/fa";
interface CartListProps {
  setIsOpenCart?: (value: boolean) => void;
}

export default function CartList({ setIsOpenCart }: CartListProps) {
  const { items, removeProduct, removeDirectProduct, addProduct } = useCart();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  if (items.length === 0) {
    return (
      <div className="flex-1 overflow-auto p-6 text-center">
        <div className="grid place-items-center h-full">
          <div className="flex flex-col items-center gap-5">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-2">
              <FaBoxOpen className="h-10 w-10 text-gray-400" />
            </div>

            <h3 className="text-lg font-semibold text-gray-800">
              Tu carrito está vacío
            </h3>

            <p className="text-gray-500 mb-2 max-w-xs">
              Agrega productos a tu carrito para solicitar una cotización.
            </p>

            <Link href="/productos">
              <button
                className="flex items-center gap-2 px-6 py-2.5 bg-azul text-white rounded-lg hover:bg-azul-dark transition-colors text-sm font-medium"
                onClick={() => setIsOpenCart && setIsOpenCart(false)}
              >
                <FaShoppingBag />
                <span>Ver productos</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto p-5">
      <div className="space-y-1">
        {items.map((item) => (
          <div key={item.id}>
            <CartItem
              product={item}
              onUpdateQuantity={addProduct}
              onDecreaseQuantity={removeProduct}
              onRemove={removeDirectProduct}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
