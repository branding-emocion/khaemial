import { Product } from "@/types/productNew";
import ProductCard from "./ProductCard";
import { ProductNew } from "@/data/data";


interface ProductGridProps {
  products: ProductNew[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={{
            id: Number(product.id),
            name: product.name,
            category: product.category?? "",
            image: product.image,
          }}
        />
      ))}
    </div>
  );
}
