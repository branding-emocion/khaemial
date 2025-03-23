import ProductCardDetail from "@/components/product/ProductCardDetail";
import ProductCard from "@/components/product/ProductCard";
import { FaSearch } from "react-icons/fa";
import ProductHeader from "@/components/product/ProductHeader";
import { ProductDetail } from "@/types/product";
import ProductSelector from "@/components/product/ProductSelector";
import { FaCheckCircle } from "react-icons/fa";
import Link from "next/link";

async function getProducts(): Promise<ProductDetail[]> {
  const baseUrl = process.env.API_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/products`);
  const data = await res.json();
  return data.data;
}

async function getDetailProduct(
  productName: string
): Promise<ProductDetail | null> {
  const products: ProductDetail[] = await getProducts();
  const product = products.find((p) => p.name.toLowerCase() === productName);
  return product || null;
}

async function getProductsByCategories(
  category: string
): Promise<ProductDetail[]> {
  const products: ProductDetail[] = await getProducts();
  const filteredProducts = products.filter((p) => p.category === category);
  return filteredProducts;
}

async function DetailProduct({
  params,
}: {
  params: Promise<{ idProducto: string }>;
}) {
  const idProducto = (await params).idProducto;
  const productName = decodeURIComponent(idProducto).replace(/-/g, " ");

  const DetailProduct = await getDetailProduct(productName);

  if (!DetailProduct) {
    return (
      <section>
        {/* <ProductHeader
          title={`Resultados de búsqueda de: ${idProducto}`}
          name={`Resultados de búsqueda de: ${idProducto}`}
        /> */}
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
    );
  } else {
    const productsCategory = DetailProduct.category
      ? await getProductsByCategories(DetailProduct.category)
      : [];

    const relatedProducts = productsCategory
      .filter((product) => product.id !== DetailProduct.id)
      .slice(0, 4);

    return (
      <section>
        {/* <ProductHeader title={DetailProduct.name} name={DetailProduct.name} /> */}
        <div className="p-10">
          <ProductCardDetail product={DetailProduct} />
        </div>
        <div className="flex justify-center items-center py-10">
          <ProductSelector product={DetailProduct} />
        </div>
        <div>
          <h1 className="text-2xl font-semibold mx-12">
            Productos Relacionados
          </h1>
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

export default DetailProduct;
