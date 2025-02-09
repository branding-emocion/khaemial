
export type Product = {
    id: number;
    name: string;
    category: string;
    description: string;
    image: string;
}

export interface ProductNew {
    id: string
    name: string
    category: string
    image: string
    [key: string]: string | string[] | undefined
}