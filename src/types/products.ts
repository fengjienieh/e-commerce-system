export interface Product{
    id: number
    title: string
    description: string
    price: number
    stock: number
    category: string
    thumbnail: string
    images: string[]
}

export interface Category{
    slug: string
    name: string
    url: string
}

export interface ProductsResponse {
    products: Product[]
    total: number
    skip: number
    limit: number
}

export type SortType = 'none' | 'lowToHigh' | 'highToLow'