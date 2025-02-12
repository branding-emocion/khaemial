import { ProductNew } from "@/data/data";
import ProductCardHorizontal from "./ProductCardHorizonal";


interface ProductListProps {
    products: ProductNew[];
}

export default function ProductList({ products }: ProductListProps) {
    return (
        <div className="space-y-4">
            {products.map((product) => (
                <ProductCardHorizontal key={product.id} product={{
                    id: Number(product.id),
                    category: product.category,
                    name: product.name,
                    image: product.image,
                }} />
            ))}
        </div>
    )
}
