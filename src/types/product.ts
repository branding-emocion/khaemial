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
  // Record<number, string | string[] | undefined> es un objeto que puede tener cualquier cantidad de propiedades, pero todas las propiedades deben ser de tipo string o string[] o undefined
}

export interface ProductCart extends Product {
  price: number;
  quantity: number;
}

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
