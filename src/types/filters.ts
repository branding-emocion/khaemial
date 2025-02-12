export interface Filter {
    id: string
    name: string
}

export interface FilterCategory {
    id: string
    name: string
    filters: Filter[]
}
