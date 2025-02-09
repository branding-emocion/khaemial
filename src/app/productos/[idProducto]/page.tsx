import ProductCardDetail from "@/components/product/ProductCardDetail";
import ProductCard from "@/components/product/ProductCard";
import Button from "@/components/Button/Button";
import { FaSearch } from "react-icons/fa";
import ProductHeader from "@/components/ProductHeader";
import { Product } from "@/types/product";

const fs = require('fs');
const path = require('path');

async function getDetailProduct(id: number): Promise<Product | null> {
    const filePath = path.join(process.cwd(), 'src', 'data', 'products.json');
    const data = await fs.promises.readFile(filePath, 'utf-8'); 
    const products: Product[] = JSON.parse(data); 
    
    const product = products.find(p => p.id === id);
    
    return product || null;  // Si no encuentra el producto, devuelve null
}

async function getProductsByCategories(category: string): Promise<Product []> {
    const filePath = path.join(process.cwd(), 'src', 'data', 'products.json');
    const data = await fs.promises.readFile(filePath, 'utf-8'); 
    const products: Product[] = JSON.parse(data); 
    
    // Filtra los productos por la categoría dada
    const filteredProducts = products.filter(p => p.category === category);
    
    return filteredProducts; 
}


async function DetailProduct({ params }) {
    const id = parseInt(params.idProducto, 10);
    const DetailProduct = await getDetailProduct(id);

    if (!DetailProduct) {
        return (
            <section>
                <ProductHeader 
                    title={`Resultados de búsqueda de: ${params.idProducto}`} 
                    breadcrumb={`Resultados de búsqueda de: ${params.idProducto}`} 
                    />
                <div className="flex flex-col items-center justify-center p-10">
                <FaSearch className="w-16 h-16 text-gray-400" />
                <p className="text-center text-gray-500 text-lg mt-4 pb-4">
                    No se han encontrado productos que coincidan con tu selección.
                </p>
                <Button text="Ver otros Productos" type="cotizar" />
            </div>
            </section>
            
        )
    }else{
        const productsCategory = await getProductsByCategories(DetailProduct.category);

        const relatedProducts = productsCategory
            .filter(product => product.id !== DetailProduct.id)
            .slice(0, 4);

        return (
            <section>
                <ProductHeader 
                    title={DetailProduct.name}
                    breadcrumb={DetailProduct.name}
                    />
                <div className="p-10">
                    <ProductCardDetail product={DetailProduct} />
                </div>
                <div>
                    <h1 className="text-2xl font-semibold mx-12">Productos Relacionados</h1>
                    <div className="p-10 grid grid-cols-1 md:grid-cols-4 sm:grid-cols-2 gap-6">
                        {relatedProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>
        );
    }
}


export default DetailProduct

