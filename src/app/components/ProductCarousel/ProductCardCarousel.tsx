import Image from "next/image";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";

interface ProductCardProps {
  name: string;
  formula: string;
  image: string;
  isBigger?: boolean;
}

export function ProductCard({
  name,
  formula,
  image,
  isBigger,
}: ProductCardProps) {
  return (
    <div className={`w-full max-w-[300px] ${isBigger ? "scale-[1.20]" : ""}`}>
      <div className="p-6 flex flex-col items-center">
        <div className="relative w-48 h-48 mb-4">
          <Image
            src={image || "/placeholder.svg"}
            alt={name}
            fill
            className="object-contain"
          />
        </div>
        <h3 className="text-lg font-semibold text-center mb-2">{name}</h3>
        <p className="dark:text-gray-300 text-gray-700 text-center mb-4">
          {formula}
        </p>
        <button className="w-full bg-azul-light hover:bg-azul-dark text-white py-2">
          Ver más
        </button>
      </div>
    </div>
  );
}
