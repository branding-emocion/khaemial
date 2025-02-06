import NavBar from "@/components/nav/NavBar";
import ProductCard from "@/components/product/ProductCard";
import ProductCardDetail from "@/components/product/ProductCardDetail";
import { Product } from "@/types/product";


export default function PageKevin() {

    const products: Product[] = [
        {
            id: 1,
            name: "Oxido de Magnesio",
            description: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Expedita id tempora dolorum ipsa tempore, magnam, inventore, molestias quaerat placeat nisi ab praesentium ullam natus optio aliquam distinctio beatae recusandae rem.",
            category: "Avicolas y Agropecuarios",
            image: "/imagen.jpg"
        },
        {
            id: 2,
            name: "Borax",
            description: "Es una forma más concentrada del bórax, resultando en ahorro en el transporte, Manejo y Almacenamiento",
            category: "Fertilizantes",
            image: "/imagen.jpg"
        },
        {
            id: 3,
            name: "Cloruro de Potasio Estandar Blanco",
            description: "Description",
            category: "Fertilizantes",
            image: "/imagen.jpg"
        },
    ]

    return (
        <>
            <NavBar />
            <section className="px-8">
                <div className="mt-20 grid grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.map((product, index) => (
                        <ProductCard key={index} product={product} />
                    ))}
                </div>
                <div className="py-52">
                    <ProductCardDetail product={products[0]} />
                </div>
            </section>
        </>
        
    )
}