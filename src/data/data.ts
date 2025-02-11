import { FilterCategory } from "@/types/filters";
import { ProductNew } from "@/types/product";

const categories = [
    { id: "all", label: "Todos" },
    { id: "agroquimica", label: "Agroquímica" },
    { id: "tratamiento-agua", label: "Tratamiento de Agua" },
    { id: "quimica-fina", label: "Química Fina" },
    { id: "productos-ecologicos", label: "Productos Ecológicos" },
    { id: "aplicaciones-industriales", label: "Aplicaciones Industriales" },
];
  

const filterCategories: FilterCategory[] = [
    {
      id: "characteristics",
      label: "Características",
      filters: [
        { id: "biodegradable", label: "Biodegradable" },
        { id: "alta-pureza", label: "Alta Pureza" },
        { id: "certificado", label: "Certificado" },
        { id: "exportacion", label: "Exportación" },
      ],
    },
    {
      id: "applications",
      label: "Aplicaciones",
      filters: [
        { id: "agricultura", label: "Agricultura" },
        { id: "industria", label: "Industria" },
        { id: "laboratorio", label: "Laboratorio" },
      ],
    },
    {
      id: "packaging",
      label: "Empaque",
      filters: [
        { id: "botella", label: "Botella" },
        { id: "saco", label: "Saco" },
        { id: "contenedor", label: "Contenedor" },
      ],
    },
];

const products: ProductNew[] = [
    {
      id: "1",
      name: "Cloro Granulado 65%-70% (Hipoclorito de Calcio)",
      category: "Química Industrial",
      image: "/imagen.jpg",
      characteristics: ["Alta Pureza", "Certificado"],
      applications: ["Industria"],
      packaging: "Botella",
    },
    {
      id: "2",
      name: "Hipoclorito de Sodio",
      category: "Química Industrial",
      image: "/imagen.jpg",
      characteristics: ["Biodegradable"],
      applications: ["Agricultura"],
      packaging: "Saco",
    },
    {
      id: "3",
      name: "Cloro para Piscinas",
      category: "Químicos Naturales",
      image: "/imagen.jpg",
      characteristics: ["Exportación"],
      applications: ["Laboratorio"],
      packaging: "Contenedor",
    },
    {
      id: "4",
      name: "Hipoclorito de Calcio Granulado",
      category: "Química Industrial",
      image: "/imagen.jpg",
      characteristics: ["Alta Pureza"],
      applications: ["Industria", "Laboratorio"],
      packaging: "Botella",
    },
    {
      id: "5",
      name: "Pack Cloro Tabletas + Sulfato de Aluminio + Sulfato de Cobre",
      category: "Químicos Naturales",
      image: "/imagen.jpg",
      characteristics: ["Certificado", "Exportación"],
      applications: ["Agricultura"],
      packaging: "Saco",
    },
    {
      id: "6",
      name: "Hipoclorito de Sodio",
      category: "Química Industrial",
      image: "/imagen.jpg",
      characteristics: ["Biodegradable", "Alta Pureza"],
      applications: ["Industria"],
      packaging: "Contenedor",
    },
]

export { categories, filterCategories, products };