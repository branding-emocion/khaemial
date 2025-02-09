import Image from "next/image";
import { useCart } from "@/hooks/use-cart";
import { ProductCart } from "@/types/productCart";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";

interface ProductCardProps {
  product: ProductCart;
  isBigger?: boolean;
}

export function ProductCard({ product, isBigger }: ProductCardProps) {
  const { addProduct } = useCart();
  return (
    <div
      className={`w-full max-w-[300px] hover:scale-[1.10] transition-transform`}
      key={product.id}
    >
      <div className="p-6 flex flex-col items-center">
        <div className="relative w-48 h-48 mb-4">
          <Image
            src={"/product_image.webp"}
            alt={product?.name || "Product image"}
            // fill
            width={200}
            height={200}
            className="object-contain"
          />
        </div>
        <h3 className="text-lg font-semibold text-center mb-2">
          {product.name}
        </h3>
        <p className="text-gray-800 text-center mb-4">{product.id}</p>
        <div className="w-full flex justify-center gap-4">
          <button className="bg-azul-light hover:bg-azul-dark text-white py-2 px-4">
            Ver más
          </button>
          <button
            className=" bg-green-500 hover:bg-green-800 text-white py-2 px-4"
            onClick={() => addProduct(product)}
          >
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}
