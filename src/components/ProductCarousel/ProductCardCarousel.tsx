import Image from "next/image";
import { useCart } from "@/hooks/use-cart";
import { ProductCart } from "@/types/product";
import { useRouter } from "next/navigation";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";

interface ProductCardProps {
  product: ProductCart;
  isBigger?: boolean;
}

export function ProductCardCarousel({ product, isBigger }: ProductCardProps) {
  const router = useRouter();
  const { addProduct } = useCart();
  const handleSeeMoreButton = () => {
    // href={`/productos/${product.name.replace(/\s+/g, "-").toLowerCase()}`}
    // href={`/productos/${encodeURIComponent(product.name.toLowerCase().replace(/ /g, "-"))}`}
    router.push(
      `/productos/${encodeURIComponent(
        product.name.toLowerCase().replace(/ /g, "-")
      )}`
    );
  };
  return (
    <div
      className={`w-full md:max-w-[300px] max-w-[230px] md:hover:scale-[1.10] hover:scale-105  transition-transform`}
      key={product.id}
    >
      <div className="md:p-6 p-4 flex flex-col items-center">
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
        <p className="text-gray-800 text-center mb-4">
          {product.price.toFixed(2)}
        </p>
        <div className="w-full flex justify-center gap-4 md:text-base text-sm">
          <button
            className="bg-azul-light hover:bg-azul-dark text-white py-2 px-4 rounded-md"
            onClick={handleSeeMoreButton}
          >
            Ver más
          </button>
          <button
            className=" bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-md"
            onClick={() => addProduct(product)}
          >
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}
