import { ProductCart, ProductDetail, ProductCatalog } from "@/types/product";
export function productAdapter(product: ProductDetail): ProductCart {
  return {
    id: product.id,
    name: product.name,
    description: product.description,
    price: product.price ?? 0,
    quantity: 0,
  };
}

export function adapterCatalog(psBase: ProductDetail[]): ProductCatalog[] {
  return psBase.map(item => ({
    id: item.id,
    name: item.name,
    description: item.description,
    category: item.category,
    image: item.image,
    presentacion: item.presentacion,
    aplicacion: item.aplicacion,
  }))
}