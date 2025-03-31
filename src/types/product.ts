export interface Product {
  id: number;
  name: string;
  description: string;
}

//detalles del producto
export interface ProductCatalog extends Product {
  category: CategoriaType;
  image: string;
  presentacion?: PresentacionType;
  aplicacion?: AplicacionType;
  stock?: number;
  price?: number;
  subcategory?: string;
}

export interface ProductDetail extends ProductCatalog {
  informacion?: Info[];
}

//usos y almacenamiento / detalle producto
export interface Info {
  titulo: TitleInfo;
  descripcion: string;
}

//carrito de compras
export interface ProductCart extends Product {
  price: number;
  quantity: number;
}

//Formato de params para detalle producto
export interface Params {
  idProducto: string;
}

//filtros
export type CategoriaType =
  | "Todas"
  | "Avicolas y Agropecuarios"
  | "Productos de Limpieza"
  | "Agroindustria y Agroquimico"
  | "Fertilizantes";

export type PresentacionType =
  | "Bidon"
  | "Saco"
  | "Bolsa"
  | "Contenedor"
  | "Pastilla"
  | "Tableta";

export type AplicacionType = "Nutriente" | "Limpiador" | "Tratamientos";

export type TitleInfo = "Usos" | "Almacenamiento";
