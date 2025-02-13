import { adapterCatalog } from "@/adapters/productAdapter";
import { ProductCatalog, ProductDetail } from "@/types/product";
import { Category, FilterGroup } from "@/types/filters";
import { ProductCatalogComp } from "./ProductCatalogComp";
export const dynamic = "force-dynamic";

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
    { name: "Todas" },
    { name: "Avicolas y Agropecuarios" },
    { name: "Productos de Limpieza" },
    { name: "Agroindustria y Agroquimico" },
    { name: "Fertilizantes" },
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
  const categoryDefault = "Todas";

  return (
    <ProductCatalogComp
      iProducts={p}
      iCategories={c}
      iFilterGroup={f}
      iCategory={categoryDefault}
    />
  );
}
