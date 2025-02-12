import type { Metadata } from "next";
import { products } from "@/data/data";


export async function generateMetaData({ params }: { params: { productName: string } }): Promise<Metadata> {
    const decodedProductName = decodeURIComponent(params.productName).replace(/-/g, " ");

    const product = products.find((p) => p.name.toLowerCase() === decodedProductName.toLowerCase());

    return {}
}

export default function PageProductoDetail({params}: {params: {productName: string}}) {
    const decodedProductName = decodeURIComponent(params.productName).replace(/-/g, " ")
    console.log(decodedProductName)
    return (
    <div>
        <h1>Producto</h1>
    </div>
    )
}