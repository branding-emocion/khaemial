export interface Info {
    titulo: string;
    descripcion: string;
  }

export  interface Params {
    idProducto: string;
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