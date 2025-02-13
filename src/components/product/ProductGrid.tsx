// import { Product } from "@/types/productNew";
import ProductCard from "./ProductCard";
// import { ProductNew } from "@/data/data";
import { ProductCatalog } from "@/types/product";

interface ProductGridProps {
  products: ProductCatalog[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={{
            id: Number(product.id),
            description: product.description,
            name: product.name,
            category: product.category ?? "",
            image: product.image,
          }}
        />
      ))}
    </div>
  );
}
