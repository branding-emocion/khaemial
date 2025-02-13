import ProductCardHorizontal from "./ProductCardHorizonal";
import { ProductCatalog } from "@/types/product";

interface ProductListProps {
  products: ProductCatalog[];
}

export default function ProductList({ products }: ProductListProps) {
  return (
    <div className="space-y-4">
      {products.map((product) => (
        <ProductCardHorizontal
          key={product.id}
          product={{
            id: Number(product.id),
            description: product.description,
            category: product.category,
            name: product.name,
            image: product.image,
          }}
        />
      ))}
    </div>
  );
}
