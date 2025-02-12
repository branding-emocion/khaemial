import { FilterCategory } from "@/types/filters";
import { CategoriaType } from "@/types/productNew";

export interface ProductNew {
  id: string
  name: string
  category: string
  image: string
  characteristics: string[] | string
  applications: string[] | string
  presentation: string
  descipcion?: string
}

const categories: {name: CategoriaType}[] = [
    { name: "Todas" },
    { name: "Avícolas y Agropecuarios" },
    { name: "Productos de Limpieza" },
    { name: "Agroindustria y Agroquímico" },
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

const products: ProductNew[] = [
  {
    id: "1",
    name: "Fertilizante Orgánico Compostado",
    category: "Productos de Limpieza",
    image: "/imagen.jpg",
    characteristics: ["100% Natural", "Mejora la fertilidad del suelo"],
    applications: ["Nutriente"],
    presentation: "Saco",
  },
  {
    id: "2",
    name: "Cloro en Tabletas para Piscinas",
    category: "Tratamiento Agua",
    image: "/imagen.jpg",
    characteristics: ["Desinfectante", "Alto rendimiento"],
    applications: ["Industria", "Piscinas"],
    presentation: "Tableta",
  },
  {
    id: "3",
    name: "Insecticida Biológico para Cultivos",
    category: "Agroindustria y Agroquímico",
    image: "/imagen.jpg",
    characteristics: ["Biodegradable", "No tóxico"],
    applications: ["Agricultura"],
    presentation: "Botella",
  },
  {
    id: "4",
    name: "Desinfectante Industrial Multiuso",
    category: "Productos de Limpieza",
    image: "/imagen.jpg",
    characteristics: ["Elimina bacterias", "Uso en hospitales"],
    applications: ["Industria", "Laboratorio"],
    presentation: "Bidon",
  },
  {
    id: "5",
    name: "Alimento Balanceado para Aves",
    category: "Avícolas y Agropecuarios",
    image: "/imagen.jpg",
    characteristics: ["Alto contenido proteico", "Fortificado con vitaminas"],
    applications: ["Nutrición Animal"],
    presentation: "Saco",
  },
  {
    id: "6",
    name: "Fertilizante NPK 15-15-15",
    category: "Fertilizantes",
    image: "/imagen.jpg",
    characteristics: ["Liberación controlada", "Mejora la productividad"],
    applications: ["Agricultura"],
    presentation: "Saco",
  },
  {
    id: "7",
    name: "Hipoclorito de Sodio para Agua Potable",
    category: "Tratamiento Agua",
    image: "/imagen.jpg",
    characteristics: ["Desinfección eficaz", "Uso industrial"],
    applications: ["Industria"],
    presentation: "Bidon",
  },
  {
    id: "8",
    name: "Herbicida Selectivo para Malezas",
    category: "Agroindustria y Agroquímico",
    image: "/imagen.jpg",
    characteristics: ["Eficaz contra malezas", "Bajo impacto ambiental"],
    applications: ["Agricultura"],
    presentation: "Botella",
  },
  {
    id: "9",
    name: "Detergente Industrial para Equipos de Producción",
    category: "Productos de Limpieza",
    image: "/imagen.jpg",
    characteristics: ["Remueve grasas y aceites", "No corrosivo"],
    applications: ["Industria"],
    presentation: "Bidon",
  },
  {
    id: "10",
    name: "Suplemento Mineral para Ganado",
    category: "Avícolas y Agropecuarios",
    image: "/imagen.jpg",
    characteristics: ["Refuerza la salud ósea", "Mejora la producción de leche"],
    applications: ["Nutrición Animal"],
    presentation: "Pastilla",
  },
];


export { categories, filterCategories, products };