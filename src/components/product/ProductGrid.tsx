import ProductCard from "./ProductCard";

interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  [key: string]: string | string[] | undefined;
}

interface ProductGridProps {
  products: Product[];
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
            category: product.category,
            image: product.image,
            description: "",
          }}
        />
      ))}
    </div>
  );
}
