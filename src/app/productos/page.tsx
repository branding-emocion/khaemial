import { adapterCatalog } from "@/adapters/productAdapter";
import { ProductCatalog, ProductDetail } from "@/types/product";
import { Category, FilterGroup } from "@/types/filters";
export const dynamic = "force-dynamic";
import CategoryFilterClient from "@/app/productos/CategoryFilterClient";

async function getProducts(): Promise<ProductCatalog[]> {
  try {
    const baseUrl = process.env.API_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/products`);
    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }
    const data = await res.json();
    const products: ProductDetail[] = data.data;
    return adapterCatalog(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return []; // Retorna un array vacío como fallback
  }
}

async function getCategories(): Promise<Category[]> {
  return [
    { name: "Todas", image: "/products_header.jpg" },
    { name: "Avicolas y Agropecuarios", image: "/agropecuaria.jpg" },
    { name: "Productos de Limpieza", image: "/limpieza.jpg" },
    { name: "Agroindustria y Agroquimico", image: "/agroindustria.jpg" },
    { name: "Fertilizantes", image: "/fertilizantes.jpg" },
  ];
}

// el id del filtro debe tener el mismo nombre que la key del objeto en el array de productos
async function getFilterGroup(): Promise<FilterGroup[]> {
  return [
    {
      id: "presentacion",
      name: "Presentación",
      filters: [
        { id: "bidon", name: "Bidon" },
        { id: "Saco", name: "Saco" },
        { id: "contenedor", name: "Contenedor" },
        { id: "pastilla", name: "Pastilla" },
        { id: "Tableta", name: "Tableta" },
      ],
    },
    {
      id: "aplicacion",
      name: "Aplicaciones",
      filters: [
        { id: "nutriente", name: "Nutriente" },
        { id: "limpiador", name: "Limpiador" },
        { id: "tratamientos", name: "Tratamientos" },
      ],
    },
  ];
}

export default async function PageProducts() {
  const p = await getProducts();
  const c = await getCategories();
  const f = await getFilterGroup();

  return <CategoryFilterClient products={p} categories={c} filterGroup={f} />;
}
