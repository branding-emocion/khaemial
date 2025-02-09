import Image from "next/image";
import { useCart } from "@/hooks/use-cart";
import { ProductCart } from "@/types/productCart";

export default function ProductCard({ product }: { product: ProductCart }) {
  const { name, category, description, image } = product;
  const { addProduct, items } = useCart();
  console.log(items);
  return (
    <article
      className="w-full rounded-md border-2 border-black/10 shadow-sm group hover:cursor-pointer overflow-hidden hover:border-azul-light transition-colors duration-300"
      onClick={() => addProduct(product)}
    >
      {/* Image */}
      <div className="relative w-full h-[30vh] group-hover:scale-110  transition-transform duration-300">
        {/* <Image
          src={image}
          alt={name}
          layout="fill"
          objectFit="cover"
          className="rounded-t-md"
        /> */}
      </div>
      {/* Content */}
      <div className="px-4 py-6 flex flex-col items-start gap-1">
        <h2 className="text-base md:text-xl font-semibold hover:text-azul-light transition-colors duration-300">
          {name}
        </h2>
        <p className="text-gray-700 text-sm md:text-base">{category}</p>
        <button className="py-3 font-semibold text-sm md:text-base">
          Ver Detalles →
        </button>
      </div>
    </article>
  );
}
