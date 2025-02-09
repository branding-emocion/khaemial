import Image from "next/image";
import ProductCardHorizontal from "./ProductCardHorizonal";

interface Product {
    id: string;
    name: string;
    category: string;
    image: string;
    [key: string]: string | string[] | undefined;
}

interface ProductListProps {
    products: Product[];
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
                    description: "",
                }} />
            ))}
        </div>
    )
}
