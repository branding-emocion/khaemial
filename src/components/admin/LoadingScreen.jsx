"use client";

import { Loader2 } from "lucide-react";

export default function LoadingScreen({ message = "Cargando..." }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 via-blue-100 to-blue-200">
      <div className="bg-azul px-8 py-5 rounded-2xl shadow-lg mb-6">
        <img
          src="/khemia_logotype.webp"
          alt="Khemia Industrial"
          className="h-14 w-auto object-contain brightness-0 invert"
        />
      </div>
      <Loader2 className="h-6 w-6 animate-spin text-azul" />
      <p className="mt-3 text-sm font-medium text-azul-dark">{message}</p>
    </div>
  );
}
