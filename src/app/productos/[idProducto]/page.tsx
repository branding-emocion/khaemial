
import ProductCardDetail from "@/components/product/ProductCardDetail";
import ProductCard from "@/components/product/ProductCard";
import { section } from "framer-motion/client";

const sampleProduct = {
    id: 1,
    name: "Laptop Gamer",
    category: "Electronics",
    description: "High-performance laptop for gaming and work.",
    image: "/imagen.jpg", // Asegúrate de tener una imagen en public/images/
};

const fs = require('fs');
const path = require('path');

interface Product {
    id: number;
    name: string;
    category: string;
    description: string;
    image: string;
}

async function getDetailProduct(id:number): Promise<Product | null> {
    try {
        const filePath = path.join(process.cwd(), 'src', 'data', 'products.json');
        const data = await fs.promises.readFile(filePath, 'utf-8'); 
        const products: Product[] = JSON.parse(data); 
        
        const product = products.find(p => p.id === id);
        
        return product || null;

    } catch (error) {
        console.error("Error al leer el archivo JSON:", error);
        return null;
    }
}

async function DetailProduct({params}) {

    const id = parseInt(params.idProducto, 10); // Convertimos el ID a número
    const DetailProduct = await getDetailProduct(id);


    return (
        <section>
            <div className="p-10">
                <ProductCardDetail product={DetailProduct} />
            </div>
            <div>
                <h1 className="text-2xl font-semibold mx-12">Productos Relacionados</h1>
                <div className="p-10 grid grid-cols-1 md:grid-cols-4 sm:grid-cols-2 gap-6">
                    <ProductCard product={sampleProduct} />
                    <ProductCard product={sampleProduct} />
                    <ProductCard product={sampleProduct} />
                    <ProductCard product={sampleProduct} />
                </div>
            </div>
        </section>
      );
}

export default DetailProduct

