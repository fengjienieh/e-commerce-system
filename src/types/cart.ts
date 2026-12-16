export interface CartItem {
    id: number
    quantity: number
    stock: number
}

export type CartOperation = '+' | '-' | 'delete'