import NavBar from "@/components/nav/NavBar";
import ProductCard, { Product } from "@/components/product/ProductCard";

export default function PageKevin() {

    const products: Product[] = [
        {
            id: 1,
            name: "Oxido de Magnesio",
            description: "Description",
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
        <section>
            <NavBar />
            <div className="mt-20 grid grid-cols-2 lg:grid-cols-3 gap-4 p-8">
                {products.map((product, index) => (
                    <ProductCard key={index} product={product} />
                ))}
            </div>
        </section>
    )
}