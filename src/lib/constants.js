export const COLLECTIONS = {
  PRODUCTS: "khemia-productos",
  CATEGORIES: "khemia-categorias",
  QUOTES: "khemia-cotizaciones",
  FAQS: "khemia-faqs",
  USERS: "khemia-usuarios",
  SETTINGS: "khemia-config",
};

export const CATEGORIA_TYPE = {
  AVICOLAS: "Avicolas y Agropecuarios",
  LIMPIEZA: "Productos de Limpieza",
  AGROINDUSTRIA: "Agroindustria y Agroquimico",
  FERTILIZANTES: "Fertilizantes",
};

export const CATEGORIAS = [
  { name: "Avicolas y Agropecuarios", slug: "avicolas-y-agropecuarios", image: "/agropecuaria.jpg" },
  { name: "Productos de Limpieza", slug: "productos-de-limpieza", image: "/limpieza.jpg" },
  { name: "Agroindustria y Agroquimico", slug: "agroindustria-y-agroquimico", image: "/agroindustria.jpg" },
  { name: "Fertilizantes", slug: "fertilizantes", image: "/fertilizantes.jpg" },
];

export const PRESENTACIONES = ["Bidon", "Saco", "Bolsa", "Contenedor", "Pastilla", "Tableta"];

export const APLICACIONES = ["Nutriente", "Limpiador", "Tratamientos"];

export const QUOTE_STATUS = {
  NEW: "nuevo",
  CONTACTED: "contactado",
  QUOTED: "cotizado",
  CLOSED: "cerrado",
};
