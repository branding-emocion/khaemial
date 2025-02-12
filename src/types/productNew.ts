interface Info {
  titulo: string;
  descripcion: string;
}

export interface Product {
  id: number;
  name: string;
  category?: CategoriaType;
  description?: string;
  image?: string;
}

export interface ProductNew extends Product {
  presentacion?: PresentacionType;
  aplicacion?: AplicacionType;
  informacion?: Info[];
}

export interface ProductCart extends Product {
  price: number;
  quantity: number;
}

export type CategoriaType =
  | "Todas"
  | "Avícolas y Agropecuarios"
  | "Productos de Limpieza"
  | "Agroindustria y Agroquímico"
  | "Fertilizantes"
  | string;

export type PresentacionType =
  | "Bidon"
  | "Saco"
  | "Contenedor"
  | "Pastilla"
  | "Tableta"
  | string;

export type AplicacionType =
  | "Nutriente"
  | "Limpiador"
  | "Tratamientos"
  | string;
