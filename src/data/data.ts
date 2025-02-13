import { FilterCategory } from "@/types/filters";
import { CategoriaType } from "@/types/product";

export interface ProductNew {
  id: string;
  name: string;
  category: string;
  image: string;
  characteristics: string[] | string;
  applications: string[] | string;
  presentation: string;
  descipcion?: string;
}

const categories: { name: CategoriaType }[] = [
  { name: "Todas" },
  { name: "Avicolas y Agropecuarios" },
  { name: "Productos de Limpieza" },
  { name: "Agroindustria y Agroquimico" },
  { name: "Fertilizantes" },
];

// el id del filtro debe tener el mismo nombre que la key del objeto en el array de productos
const filterCategories: FilterCategory[] = [
  {
    id: "presentation",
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
    id: "applications",
    name: "Aplicaciones",
    filters: [
      { id: "nutriente", name: "Nutriente" },
      { id: "limpiador", name: "Limpiador" },
      { id: "tratamientos", name: "Tratamientos" },
    ],
  },
];

export { categories, filterCategories };
