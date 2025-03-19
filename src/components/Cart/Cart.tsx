"use client";

import { FaShoppingCart } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { useCart } from "@/hooks/use-cart";
import { phoneNumber } from "@/utils/consts";
import { useEffect, useState } from "react";
import { useExchangeRate } from "@/hooks/use-exchange-rate";

import { type fromValues } from "@/types/quoteFrom";

import CartList from "./CartList";
import FromModal from "./FormModal";
export default function Cart() {
  const { items, removeAll } = useCart();
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const exchangeRate = useExchangeRate();

  // const total = items.reduce(
  //   (sum, item) => sum + item.price * item.quantity,
  //   0
  // );
  // const totalProducts = items.reduce((sum, item) => sum + item.quantity, 0);

  const totalUSD = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalPEN = exchangeRate ? totalUSD * exchangeRate : null;
  const totalProducts = items.reduce((sum, item) => sum + item.quantity, 0);

  const message = `¡Hola KhemiaBot! %0A%0A Aquí está mi pedido:%0A%0A${items
    .map((item) => `- ${item.name} - (x${item.quantity}) : $${(item.price * item.quantity).toFixed(2)}`)
    .join("%0A")}%0A%0A` + 
    `Cantidad de productos: ${totalProducts}%0A` + 
    `Total en USD: $ ${totalUSD.toFixed(2)}%0A` +
    `Total en Soles: S/. ${totalPEN ? totalPEN.toFixed(2) : "Cargando..."}`;
  
  const handleQuoteSubmit = (data: fromValues) => {
    const fullMessage = `${message}%0A%0ADatos del comprador:%0A%0ANombre: ${data.fullName}%0ADNI/RUC: ${data.documentNumber}%0AEmail: ${data.email}%0ATeléfono: ${data.phone}%0ADetalles: ${data.details}`;
    window.open(`https://wa.me/${phoneNumber}?text=${fullMessage}`, "_blank");
    setShowQuoteModal(false);
    setIsOpen(false);
  };

  useEffect(() => {
    if (totalProducts === 0) {
      setShowQuoteModal(false);
    }
  }, [totalProducts]);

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
        className={`fixed top-0 right-0 h-full xl:w-[28%] lg:w-[30%] md:w-[40%] sm:w-[50%] w-[60%] bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Carrito de Productos</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <IoIosCloseCircleOutline className="h-10 w-10 text-azul-contrast" />
              </button>
            </div>
          </div>

          {/* Cart Items */}
          {/* <div className="flex-1 overflow-auto p-4">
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
          </div> */}
          <CartList />

          {/* Footer */}
          <div className="border-t p-4 space-y-4">
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total en USD</span>
              <span>$ {totalUSD.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total en Soles</span>
              <span>{totalPEN !== null ? `S/. ${totalPEN.toFixed(2)}` : "Cargando..."}</span>
            </div>
            {totalProducts > 0 && (
              <div className="flex gap-4">
                <button
                  className="w-full py-2 px-4 bg-red-500 hover:bg-red-800 text-white rounded-md"
                  onClick={removeAll}
                >
                  Limpiar Todo
                </button>
                {/* <Link
                  href={`https://wa.me/${phoneNumber}?text=${message}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-4 bg-azul-light hover:bg-azul-contrast text-white rounded-md"
                >
                  Cotizar Compra
                </Link> */}
                <button
                  onClick={() => {
                    setShowQuoteModal(true);
                  }}
                  className="w-full py-2 px-4 bg-azul-light hover:bg-azul-contrast text-white rounded-md"
                >
                  Cotizar Compra
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <FromModal
        isOpen={showQuoteModal}
        onClose={() => setShowQuoteModal(false)}
        onSubmit={handleQuoteSubmit}
        message={message}
        total={totalUSD}
      />
    </>
  );
}
