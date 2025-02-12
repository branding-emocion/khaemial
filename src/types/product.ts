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
}

export interface ProductDetail extends ProductCatalog, ProductCart {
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
type CategoriaType =
  | "Avicolas y Agropecuarios"
  | "Productos de Limpieza"
  | "Agroindustria y agroquimico"
  | "Fertilizantes";

type PresentacionType =
  | "Bidon"
  | "Saco"
  | "Contenedor"
  | "Pastilla"
  | "Tableta";

type AplicacionType = "Nutriente" | "Limpiador" | "Tratamientos";

type TitleInfo = "Usos" | "Almacenamiento" ;
