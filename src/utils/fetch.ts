import { ProductDetail } from "@/types/product";

export async function getAllProducts(): Promise<ProductDetail[]> {
  try {
    const response = await fetch("/api/products", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();
    console.log("Productos entregados: ", data);
    return data;
  } catch (error) {
    console.error("Error obteniendo productos:", error);
    throw error;
  }
}

// export async function getDetailProducts(
//   nombre: string
// ): Promise<ProductDetail> {
//   try {
//     const response = await fetch("/api/products", {
//       method: "GET",
//     });

//     if (!response.ok) {
//       throw new Error(`Error al obtener el producto: ${response.statusText}`);
//     }

//     const data = await response.json();
//     console.log("Producto obtenido: ", data);
//     return data;
//   } catch (error) {
//     console.error("Error obteniendo producto acá:", error);
//     throw error;
//   }
// }
export async function getDetailProducts(nombre: string) {
  try {
    const response = await fetch(
       `/api/products?name=${encodeURIComponent(nombre)}`,
      //`/api/products`,
      {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
          },
      }
    );

    if (!response.ok) {
      throw new Error(`Error al obtener el producto: ${response.statusText}`);
    }

    const data = await response.json();
    console.log("Producto obtenido: ", data);
    return data;
  } catch (error) {
    console.error("Error obteniendo producto:", error);
    throw error;
  }
}
