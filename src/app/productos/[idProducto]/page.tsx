import { motion } from "framer-motion";
import ProductCardDetail from "@/components/product/ProductCardDetail";
import ProductCard from "@/components/product/ProductCard";
import { FaSearch, FaCheckCircle, FaArrowLeft } from "react-icons/fa";
import ProductHeader from "@/components/product/ProductHeader";
import { ProductDetail } from "@/types/product";
import ProductSelector from "@/components/product/ProductSelector";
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

  const detailProduct = await getDetailProduct(productName);

  if (!detailProduct) {
    return (
      <section className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/productos"
            className="inline-flex items-center text-azul hover:text-azul-dark transition-colors"
          >
            <FaArrowLeft className="mr-2" />
            <span>Volver a productos</span>
          </Link>
        </div>

        <div className=" backdrop-blur-sm rounded-xl shadow-md border border-gray-200 p-12 flex flex-col items-center justify-center">
          <div className="bg-gray-100 p-6 rounded-full mb-6">
            <FaSearch className="w-12 h-12 text-gray-400" />
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Producto no encontrado
          </h2>

          <p className="text-center text-gray-600 text-lg max-w-lg mb-8">
            No se han encontrado productos que coincidan con tu selección.
            Intenta buscar con otros términos o navega por nuestras categorías.
          </p>

          <Link href="/productos">
            <motion.button
              className="inline-flex items-center gap-2 px-6 py-3 bg-azul text-white rounded-lg hover:bg-azul-dark transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaCheckCircle className="w-5 h-5" />
              <span className="font-medium">Ver todos los productos</span>
            </motion.button>
          </Link>
        </div>
      </section>
    );
  }

  // Si se encontró el producto, mostrar la página de detalle
  const productsCategory = detailProduct.category
    ? await getProductsByCategories(detailProduct.category)
    : [];

  const relatedProducts = productsCategory
    .filter((product) => product.id !== detailProduct.id)
    .slice(0, 4);

  return (
    <div className=" min-h-screen pb-16">
      <section className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb y navegación */}
        <div className="mb-6">
          <div className="flex items-center text-sm text-gray-600 mb-4">
            <Link href="/" className="hover:text-azul transition-colors">
              Inicio
            </Link>
            <span className="mx-2">›</span>
            <Link
              href="/productos"
              className="hover:text-azul transition-colors"
            >
              Productos
            </Link>
            <span className="mx-2">›</span>
            <Link
              href={`/productos?category=${encodeURIComponent(
                detailProduct.category || ""
              )}`}
              className="hover:text-azul transition-colors"
            >
              {detailProduct.category}
            </Link>
            <span className="mx-2">›</span>
            <span className="text-gray-800 font-medium">
              {detailProduct.name}
            </span>
          </div>

          <Link
            href="/productos"
            className="inline-flex items-center text-azul hover:text-azul-dark transition-colors"
          >
            <FaArrowLeft className="mr-2" />
            <span>Volver a productos</span>
          </Link>
        </div>

        {/* Detalles del producto */}
        <div className="mb-12">
          <ProductCardDetail product={detailProduct} />
        </div>

        {/* Selector de producto (Tabs) */}
        <div className="mb-16 bg-white/70 backdrop-blur-sm rounded-xl shadow-md border border-gray-200 p-1">
          <ProductSelector product={detailProduct} />
        </div>

        {/* Productos relacionados */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="flex items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Productos Relacionados
              </h2>
              <div className="ml-4 h-1 w-24 bg-azul-light rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default DetailProduct;
