import ProductCardDetail from "@/components/product/ProductCardDetail";
import ProductCard from "@/components/product/ProductCard";
import { FaSearch } from "react-icons/fa";
import ProductHeader from "@/components/product/ProductHeader";
import { ProductDetail} from "@/types/product";
import { Params} from "@/types/product";
import ProductSelector from "@/components/product/ProductSelector";
import {FaCheckCircle     } from "react-icons/fa";
import Link from "next/link"

const fs = require('fs');
const path = require('path');

async function getDetailProduct(productName: string): Promise<ProductDetail | null> {
    const filePath = path.join(process.cwd(), 'src', 'data', 'products.json');
    const data = await fs.promises.readFile(filePath, 'utf-8'); 
    const products: ProductDetail[] = JSON.parse(data); 

    console.log("Buscando producto con nombre:", productName);
    console.log("Productos disponibles:", products.map(p => p.name));

    const product = products.find(p => 
        p.name.replace(/\s/g, "").toLowerCase() === productName
    );

    console.log("Producto encontrado:", product);
    
    return product || null;  
}


async function getProductsByCategories(category: string): Promise<ProductDetail []> {
    const filePath = path.join(process.cwd(), 'src', 'data', 'products.json');
    const data = await fs.promises.readFile(filePath, 'utf-8'); 
    const products: ProductDetail[] = JSON.parse(data); 
    
    // Filtra los productos por la categoría dada
    const filteredProducts = products.filter(p => p.category === category);
    
    return filteredProducts; 
}


async function DetailProduct({ params }: { params: Params }) {
    const productName = params.idProducto.replace(/-/g, "").toLowerCase();

    console.log(productName);

    const DetailProduct = await getDetailProduct(productName);

    if (!DetailProduct) {
        return (
            <section>
                <ProductHeader 
                    title={`Resultados de búsqueda de: ${params.idProducto}`} 
                    name={`Resultados de búsqueda de: ${params.idProducto}`} 
                    />
                <div className="flex flex-col items-center justify-center p-10">
                <FaSearch className="w-16 h-16 text-gray-400" />
                <p className="text-center text-gray-500 text-lg mt-4 pb-4">
                    No se han encontrado productos que coincidan con tu selección.
                </p>
                <Link href="/productos">
                    <button className="inline-flex items-center gap-2 px-6 py-3 bg-azul-light text-white rounded-lg hover:bg-[#0080DB] transition-transform hover:scale-105 ">
                        <FaCheckCircle className="w-5 h-5" />
                        <span className="font-medium">Ver otros Productos</span>
                    </button>
                    </Link>
            </div>
            </section>
            
        )
    }else{
        const productsCategory = DetailProduct.category
                ? await getProductsByCategories(DetailProduct.category)
                : [];

        const relatedProducts = productsCategory
            .filter(product => product.id !== DetailProduct.id)
            .slice(0, 4);

        return (
            <section>
                <ProductHeader 
                    title={DetailProduct.name}
                    name={DetailProduct.name}
                    />
                <div className="p-10">
                    <ProductCardDetail product={DetailProduct} />
                </div>
                <div className="flex justify-center items-center py-10">
                    <ProductSelector product={DetailProduct}/>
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

