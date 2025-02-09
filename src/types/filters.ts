export interface Filter {
    id: string
    label: string
}

export interface FilterCategory {
    id: string
    label: string
    filters: Filter[]
}
