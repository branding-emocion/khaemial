import { CategoriaType } from "./product";
export interface Filter {
  id: string;
  name: string;
}

export interface FilterGroup {
  id: string;
  name: string;
  filters: Filter[];
}

export interface Category {
  name: CategoriaType;
  image?: string;
}
