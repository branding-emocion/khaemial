import { ProductCart } from "@/types/product";
import { createJSONStorage, persist } from "zustand/middleware";
import { create } from "zustand";
interface CartStore {
  items: ProductCart[];
  addProduct: (productItem: ProductCart, count?: number) => void; //colocamos void para indicar que es una funcion que no retorna nada
  removeProduct: (id: number) => void;
  removeDirectProduct: (id: number) => void;
  removeAll: () => void;
}

export const useCart = create(
  persist<CartStore>(
    (set, get) => ({
      items: [],
      addProduct: (productItem: ProductCart, count?: number) => {
        //validaciones entes de agregar un producto
        const currentProducts = get().items; //obtenemos los productos actuales en un array
        const productExist = currentProducts.find(
          (product) => product.id === productItem.id
        ); //buscamos si el producto ya existe

        if (productExist) {
          //si el producto ya existe, aumentamos la quantity

          const newProducts = currentProducts.map((product) =>
            product.id === productItem.id
              ? {
                  ...product,
                  quantity: count
                    ? product.quantity + count
                    : product.quantity + 1,
                }
              : product
          );
          set({ items: newProducts });
        } else {
          //si el producto no existe, lo agregamos al array con la cantidad especificada
          productItem.quantity = count ? count : 1;
          set({ items: [...currentProducts, productItem] });
        }
      },
      removeProduct: (id: number) => {
        const productExist = get().items.find((product) => product.id === id);
        if (!productExist) return;
        if (productExist.quantity > 1) {
          set({
            items: get().items.map((product) =>
              product.id === id
                ? { ...product, quantity: product.quantity - 1 }
                : product
            ),
          });
        } else {
          set({
            items: get().items.filter((product) => product.id !== id),
          });
        }
      },
      removeDirectProduct: (id: number) => {
        set({ items: [...get().items.filter((product) => product.id != id)] }); // actualizamos el estado
      },
      removeAll: () => {
        set({ items: [] });
      },
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
