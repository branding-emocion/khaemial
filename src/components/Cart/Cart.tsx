"use client";

import { FaShoppingCart } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { CartItem } from "./CartItem";
import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import Link from "next/link";
import { Product } from "@/types/product";
import { phoneNumber } from "@/utils/consts";
export default function Cart() {
  const { items, removeAll, removeProduct, removeDirectProduct, addProduct } =
    useCart();

  // const [items, setItems] = useState<Product[]>([
  //   { id: "1", name: "Hipoclorito de Sodio", price: 29.99, cantidad: 1 },
  //   { id: "2", name: "Potassium Nitrate", price: 19.99, cantidad: 1 },
  // ]);
  const [isOpen, setIsOpen] = useState(false);
  const total = items.reduce(
    (sum, item) => sum + item.price * item.cantidad,
    0
  );
  const totalProducts = items.reduce((sum, item) => sum + item.cantidad, 0);

  // Generar el texto del mensaje
  const message = `¡Hola KhemiaBot! %0A%0A  Aquí está mi pedido  :%0A%0A${items
    .map(
      (item) =>
        `- ${item.name} - (x${item.cantidad}) : $${item.price * item.cantidad}`
    )
    .join(
      "%0A"
    )}%0A%0ACantidad de productos: ${totalProducts}%0A%0ATotal del Pedido: $${total}`;
  const encodedMessage = encodeURIComponent(message);
  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="relative p-2 hover:shadow-lg rounded-full"
      >
        <FaShoppingCart className="h-6 w-6 text-azul" />
        {items.length > 0 && (
          <span className="absolute -right-1 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-azul-contrast text-xs text-white">
            {totalProducts.toFixed(0)}
          </span>
        )}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full xl:w-[25%] lg:w-[30%] md:w-[40%] sm:w-[50%] w-[60%] bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Carrito de Compras</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <IoIosCloseCircleOutline className="h-10 w-10 text-azul-contrast" />
              </button>
            </div>
          </div>

          {/* Cart Items */}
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

          {/* Footer */}
          <div className="border-t p-4 space-y-4">
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <br />
            <div className="flex gap-4">
              <button
                className="w-full py-2 px-4 bg-red-500 hover:bg-red-800 text-white rounded-md"
                onClick={removeAll}
              >
                Limpiar Todo
              </button>
              <Link
                href={`https://wa.me/${phoneNumber}?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-4 bg-azul-light hover:bg-azul-contrast text-white rounded-md"
              >
                Cotizar Compra
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
